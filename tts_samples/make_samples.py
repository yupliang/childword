import asyncio
import os
import subprocess
import edge_tts

HERE = os.path.dirname(os.path.abspath(__file__))

WORDS = [
    ("cat", "cat"),
    ("bird", "bird"),
    ("water", "water"),
    ("fridge", "fridge"),
    ("yellow", "yellow"),
    ("strawberry", "strawberry"),
    ("shoes", "shoes"),
    ("banana", "banana"),
    ("air_conditioner", "air conditioner"),
    ("tv", "TV"),
]

VOICES = {
    "ava": "en-US-AvaNeural",
    "emma": "en-US-EmmaNeural",
    "jenny": "en-US-JennyNeural",
}


async def one(voice_key, voice, wid, text):
    out_dir = os.path.join(HERE, "out", voice_key)
    os.makedirs(out_dir, exist_ok=True)
    mp3 = os.path.join(out_dir, f"{wid}.mp3")
    m4a = os.path.join(out_dir, f"{wid}.m4a")
    # 句号让语调自然落下，像「说完一个词」
    await edge_tts.Communicate(text + ".", voice).save(mp3)
    subprocess.run(
        ["afconvert", "-f", "m4af", "-d", "aac", "-b", "48000", "-c", "1", mp3, m4a],
        check=True,
    )
    os.remove(mp3)
    return m4a


async def main():
    for key, voice in VOICES.items():
        for wid, text in WORDS:
            p = await one(key, voice, wid, text)
            print(os.path.getsize(p), p)


asyncio.run(main())
