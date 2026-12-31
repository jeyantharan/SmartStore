import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOGO, logoSvg } from "@/lib/logo";

export const alt = "Smart Store Jaffna: Expect more. Pay less.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = `data:image/svg+xml;base64,${Buffer.from(logoSvg()).toString("base64")}`;

export default async function OpengraphImage() {
  const lora = await readFile(join(process.cwd(), "src/assets/fonts/Lora-Bold.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: "0 80px",
          background: "radial-gradient(circle at 20% 50%, #3a0100 0%, #0a0a0a 60%)",
          fontFamily: "sans-serif",
        }}
      >
        <img src={mark} width={300} height={316} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 108, fontFamily: "Lora", color: LOGO.gold, lineHeight: 1 }}>Smart Store</div>
          <div style={{ fontSize: 28, fontFamily: "Lora", color: LOGO.gold, letterSpacing: 8, marginTop: 22 }}>
            EXPECT MORE. PAY LESS.
          </div>
          <div style={{ fontSize: 30, color: "#d4d4d4", marginTop: 40 }}>
            Fashion & lifestyle · Jaffna · Enquire on WhatsApp
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Lora", data: lora, style: "normal", weight: 700 }] },
  );
}
