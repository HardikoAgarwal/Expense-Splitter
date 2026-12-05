import { ImageResponse } from "next/og"

import { SITE_NAME, SITE_TAGLINE } from "@/lib/site"

export const alt = `${SITE_NAME}: ${SITE_TAGLINE.toLowerCase()}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(155deg, #2F7A58 0%, #1E4D3B 60%, #163B2D 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="10" fill="#F7F4EE" />
            <path d="M8 16.5h16" stroke="#1F6B4A" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="12.5" cy="16.5" r="4.2" fill="none" stroke="#1F6B4A" strokeWidth="1.8" />
            <circle cx="19.5" cy="16.5" r="4.2" fill="none" stroke="#1F6B4A" strokeWidth="1.8" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>{SITE_NAME}</div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
            <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 700, letterSpacing: -2 }}>
              Split rent, groceries and everything in between.
            </div>
            <div style={{ marginTop: 28, fontSize: 30, color: "#BFDCCB" }}>
              One shared ledger for your flat.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 300,
              padding: "26px 28px",
              borderRadius: 28,
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.22)",
            }}
          >
            <div style={{ fontSize: 22, color: "#CFE6D8" }}>You are owed</div>
            <div style={{ marginTop: 8, fontSize: 56, fontWeight: 700, letterSpacing: -1 }}>₹4,250</div>
            <div style={{ marginTop: 10, fontSize: 20, color: "#CFE6D8" }}>Meera pays you</div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
