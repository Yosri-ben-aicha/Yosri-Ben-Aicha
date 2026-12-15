import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const mono = readFileSync(join(process.cwd(), "assets", "fonts", "GeistMono-Medium.ttf"));

/** Home-screen icon: `[YB]` in Geist Mono on ink. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1a1c13",
        color: "#faf6ee",
        fontFamily: "Geist Mono",
        fontSize: 54,
        letterSpacing: "0.04em",
      }}
    >
      [{site.monogram}]
    </div>,
    {
      ...size,
      fonts: [{ name: "Geist Mono", data: mono, weight: 500, style: "normal" }],
    },
  );
}
