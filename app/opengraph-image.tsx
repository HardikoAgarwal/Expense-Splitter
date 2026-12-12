import { readFile } from "node:fs/promises"
import path from "node:path"

import { ImageResponse } from "next/og"

import { SITE_NAME } from "@/lib/site"

export const alt = `${SITE_NAME}: free expense splitter for flatmates and friends, settle up over UPI`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

async function shot(name: string) {
  const bytes = await readFile(path.join(process.cwd(), "public", "landing", `${name}.jpg`))
  return `data:image/jpeg;base64,${bytes.toString("base64")}`
}

function Phone({ src, width, style }: { src: string; width: number; style?: React.CSSProperties }) {
  const height = Math.round((width * 1688) / 780) + 22
  return (
    <div
      style={{
        display: "flex",
        width,
        height,
        padding: 9,
        borderRadius: 46,
        background: "#0f1a14",
        boxShadow: "0 40px 70px -20px rgba(20,50,35,0.55)",
        ...style,
      }}
    >
      <img src={src} width={width - 18} height={height - 18} alt="" style={{ borderRadius: 38, objectFit: "cover" }} />
    </div>
  )
}

export default async function Image() {
  const [balances, group] = await Promise.all([shot("balances"), shot("group")])
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(135deg, #f7f4ee 0%, #eef5ee 60%, #dcebe0 100%)",
          color: "#14201a",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: -140, left: -120, width: 460, height: 460, borderRadius: 460, background: "rgba(123,224,174,0.25)" }} />
        <div style={{ position: "absolute", bottom: -180, right: 260, width: 420, height: 420, borderRadius: 420, background: "rgba(243,227,189,0.55)" }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 0 56px 72px", width: 740, boxSizing: "border-box" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="64" height="64" viewBox="0 0 32 32">
              <rect width="32" height="32" rx="10" fill="#1F6B4A" />
              <path d="M8 16.5h16" stroke="#F7F4EE" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="12.5" cy="16.5" r="4.2" fill="none" stroke="#F7F4EE" strokeWidth="1.8" />
              <circle cx="19.5" cy="16.5" r="4.2" fill="none" stroke="#F7F4EE" strokeWidth="1.8" />
            </svg>
            <div style={{ fontSize: 42, fontWeight: 700, letterSpacing: -1 }}>{SITE_NAME}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 72, lineHeight: 1, fontWeight: 800, letterSpacing: -3 }}>Split the bill.</div>
            <div style={{ display: "flex", fontSize: 72, lineHeight: 1.05, fontWeight: 800, letterSpacing: -3, color: "#1F6B4A" }}>Keep the peace.</div>
            <div style={{ display: "flex", marginTop: 26, fontSize: 28, lineHeight: 1.35, color: "#55665c", maxWidth: 560 }}>
              Free expense splitter for flatmates, trips and friend groups.
            </div>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            {["Free to use", "Settle up over UPI", "Works offline"].map((label) => (
              <div
                key={label}
                style={{ display: "flex", padding: "12px 22px", borderRadius: 999, background: "#ffffff", fontSize: 22, fontWeight: 600, color: "#1F6B4A", boxShadow: "0 0 0 1.5px rgba(31,107,74,0.18)" }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "absolute", right: 250, top: 120, display: "flex" }}>
          <Phone src={group} width={230} style={{ transform: "rotate(-8deg)" }} />
        </div>
        <div style={{ position: "absolute", right: 48, top: 44, display: "flex" }}>
          <Phone src={balances} width={270} style={{ transform: "rotate(5deg)" }} />
        </div>
      </div>
    ),
    { ...size },
  )
}

