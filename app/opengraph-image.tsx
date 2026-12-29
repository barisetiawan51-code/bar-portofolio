import { ImageResponse } from "next/og";
import { CV_DATA, SITE_URL } from "@/lib/constant";

export const alt = `${CV_DATA.name} — ${CV_DATA.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          background:
            "linear-gradient(135deg, #090d16 0%, #0f172a 55%, #1a1033 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#d4af37",
            }}
          >
            BAR. PORTOFOLIO
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#94a3b8",
            }}
          >
            {SITE_URL.replace(/^https?:\/\//, "")}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.1,
              color: "#ffffff",
            }}
          >
            {CV_DATA.name}
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: "#60a5fa",
            }}
          >
            {CV_DATA.title}
          </div>
          <div
            style={{
              fontSize: 22,
              lineHeight: 1.5,
              color: "#cbd5e1",
              maxWidth: "920px",
            }}
          >
            Machine Learning • Generative AI (RAG) • Next.js • TypeScript • Python
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: 18,
            color: "#94a3b8",
          }}
        >
          <div>{CV_DATA.contact.location}</div>
          <div>{CV_DATA.contact.email}</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
