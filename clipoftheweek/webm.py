import ffmpeg
import os
import sys

def convert(src, output):
    (
        ffmpeg
            .input(src)
            .output(
                output,
                vcodec="libvpx-vp9",
                acodec="libopus",

                crf=40,
                video_bitrate="0",
                audio_bitrate="64k",

                vf="scale=-2:720,fps=24",
                pix_fmt="yuv420p",

                deadline="good",
                **{
                    "cpu-used": 2,
                    "row-mt": 1, # row multithreading
                    # "tile-columns": 2, # more multithreading, can make compression worse?
                    # "frame-parallel": 1, # more multithreading, can make compression worse?
                }
            )
            .overwrite_output()
            .run()
    )

if not os.path.exists("./videos/webm"):
    os.mkdir("./videos/webm")

print(sys.argv)

if len(sys.argv) > 1 and sys.argv[1] == "-single":
    file = input("which file to re-encode: ")
    if not file.endswith(".mp4"):
        file = file + ".mp4"

    vidname = file.split(".").pop(0)

    convert(f"./videos/original/{vidname}.mp4", f"./videos/webm/{vidname}.webm")
else:
    for video in os.listdir("./videos/original"):
        if not video.endswith(".mp4"):
            print(f"skipping {video} as it is not an mp4")
            continue

        vidname = video.split(".").pop(0)

        input =  f"./videos/original/{vidname}.mp4"
        output = f"./videos/webm/{vidname}.webm"
        
        convert(input, output)

        print(f"re-encoded {video}")

print("done")