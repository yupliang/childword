"""按 utils/data.js 的词表，用同一条声音生成全部单词音频，放进各自的分包。

用法：./.venv/bin/python gen_all.py [--force]
- 分包里的词 -> miniprogram_wechat/<packageRoot>/audio/<id>.m4a
- 颜色词（packageRoot 为 null）-> miniprogram_wechat/audio/<id>.m4a
已存在的文件默认跳过，--force 重新生成。
"""
import asyncio
import json
import os
import struct
import subprocess
import sys
import tempfile
import wave

import edge_tts

HERE = os.path.dirname(os.path.abspath(__file__))
MP = os.path.join(HERE, "..", "miniprogram_wechat")
VOICE = "en-US-JennyNeural"
FORCE = "--force" in sys.argv


def load_words():
    js = (
        "const d=require(process.argv[1]);"
        "console.log(JSON.stringify(d.categories.map(c=>({root:c.packageRoot,words:c.words.map(w=>({id:w.id,en:w.en}))}))))"
    )
    out = subprocess.check_output(["node", "-e", js, os.path.join(MP, "utils", "data.js")])
    items = []
    for cat in json.loads(out):
        for w in cat["words"]:
            items.append((cat["root"], w["id"], w["en"]))
    return items


RATE = 24000
LEAD_KEEP = 0.04  # 起音前保留
TAIL_KEEP = 0.18  # 收音后保留，让词自然落下
FADE_OUT = 0.06
THRESH = 250


def trim_wav(src, dst):
    """去掉合成服务补在头尾的静音（尾部常有 1 秒以上），末尾做短淡出避免爆音。"""
    b = open(src, "rb").read()
    i = b.find(b"data")
    size = struct.unpack("<I", b[i + 4 : i + 8])[0]
    pcm = b[i + 8 : i + 8 + size]
    n = len(pcm) // 2
    d = list(struct.unpack("<%dh" % n, pcm[: n * 2]))
    idx = [k for k, v in enumerate(d) if abs(v) > THRESH]
    if not idx:
        raise RuntimeError("silent clip")
    start = max(0, idx[0] - int(LEAD_KEEP * RATE))
    end = min(n, idx[-1] + int(TAIL_KEEP * RATE))
    d = d[start:end]
    f = min(int(FADE_OUT * RATE), len(d))
    for k in range(f):
        d[len(d) - f + k] = int(d[len(d) - f + k] * (1 - (k + 1) / f))
    with wave.open(dst, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(struct.pack("<%dh" % len(d), *d))


def target_path(root, wid):
    d = os.path.join(MP, root, "audio") if root else os.path.join(MP, "audio")
    os.makedirs(d, exist_ok=True)
    return os.path.join(d, f"{wid}.m4a")


async def gen_one(sem, root, wid, text):
    dst = target_path(root, wid)
    if os.path.exists(dst) and not FORCE:
        return dst, "skip"
    async with sem:
        for attempt in range(4):
            try:
                with tempfile.TemporaryDirectory() as tmp:
                    mp3 = os.path.join(tmp, "a.mp3")
                    wav = os.path.join(tmp, "a.wav")
                    trimmed = os.path.join(tmp, "t.wav")
                    # 句号让语调自然落下，与试听样词一致
                    await edge_tts.Communicate(text + ".", VOICE).save(mp3)
                    subprocess.run(
                        ["afconvert", "-f", "WAVE", "-d", "LEI16@24000", "-c", "1", mp3, wav],
                        check=True,
                    )
                    trim_wav(wav, trimmed)
                    subprocess.run(
                        ["afconvert", "-f", "m4af", "-d", "aac", "-b", "48000", "-c", "1", trimmed, dst],
                        check=True,
                    )
                return dst, "ok"
            except Exception as e:  # noqa: BLE001
                if attempt == 3:
                    return dst, f"FAIL {e}"
                await asyncio.sleep(1.5 * (attempt + 1))


async def main():
    items = load_words()
    print("words", len(items))
    sem = asyncio.Semaphore(4)
    results = await asyncio.gather(*(gen_one(sem, r, i, t) for r, i, t in items))
    bad = [r for r in results if r[1].startswith("FAIL")]
    total = sum(os.path.getsize(p) for p, s in results if os.path.exists(p))
    print("ok", sum(1 for r in results if r[1] == "ok"), "skip", sum(1 for r in results if r[1] == "skip"), "fail", len(bad))
    print("total bytes", total)
    for p, s in bad:
        print(p, s)


asyncio.run(main())
