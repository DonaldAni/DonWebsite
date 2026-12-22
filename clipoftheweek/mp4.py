import ffmpeg
import os
import sys

def reencode(src, output):
    (
        ffmpeg
            .input(src)
            .output(
                output,
                vcodec="libx264",
                acodec="aac",

                preset="veryslow",
                
                crf=26,
                audio_bitrate="96k",

                movflags="+faststart",

                vf="scale=-2:720,fps=24",
                pix_fmt="yuv420p"
            )
            .overwrite_output()
            .run()
    )

if not os.path.exists("./videos/mp4"):
    os.mkdir("./videos/mp4")

print(sys.argv)

if len(sys.argv) > 1 and sys.argv[1] == "-single":
    file = input("which file to re-encode: ")
    if not file.endswith(".mp4"):
        file = file + ".mp4"
    reencode(f"./videos/original/{file}", f"./videos/mp4/{file}")
else:
    for video in os.listdir("./videos/original"):
        if not video.endswith(".mp4"):
            print(f"skipping {video} as it is not an mp4")
            continue

        input =  f"./videos/original/{video}"
        output = f"./videos/mp4/{video}"
        
        reencode(input, output)

        print(f"re-encoded {video}")

print("done")