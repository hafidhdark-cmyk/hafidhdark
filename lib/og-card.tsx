import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const profileBuffer = await readFile(join(process.cwd(), "public/profile.jpg"));
const profileSrc = `data:image/jpeg;base64,${profileBuffer.toString("base64")}`;

export function createPortfolioOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1E242C",
          color: "#F1F5F9",
          padding: "56px 64px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Accent Strip */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            display: "flex",
            background: "linear-gradient(90deg, #00B8C0 0%, #00CBD4 55%, #FFC83B 100%)",
          }}
        />

        {/* Top Row: Brand & Domain Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "9999px",
                border: "2.5px solid #00B8C0",
                backgroundColor: "#181D23",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 900,
                color: "#00B8C0",
              }}
            >
              d<span style={{ color: "#FFC83B" }}>.</span>
            </div>
            <span
              style={{
                fontSize: "26px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#F1F5F9",
              }}
            >
              dark<span style={{ color: "#00B8C0" }}>.</span>
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "4px",
              border: "1px solid rgba(0, 184, 192, 0.35)",
              backgroundColor: "#29313D",
              fontSize: "18px",
              fontWeight: 600,
              color: "#00B8C0",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                backgroundColor: "#10B981",
              }}
            />
            <span>hafidhdark.xyz</span>
          </div>
        </div>

        {/* Center Hero Content */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "48px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              gap: "14px",
            }}
          >
            <span
              style={{
                fontSize: "18px",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#FFC83B",
              }}
            >
              Abdul-Muhmeen Adeyeri
            </span>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "52px",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#F1F5F9",
              }}
            >
              <span>Full-Stack Architect</span>
              <span style={{ color: "#00B8C0" }}>&amp; Software Engineer</span>
            </div>

            <p
              style={{
                fontSize: "21px",
                lineHeight: 1.45,
                color: "#94A3B8",
                margin: "6px 0 0 0",
                maxWidth: "700px",
              }}
            >
              Resilient Next.js platforms, PostgreSQL/Supabase APIs, sub-80ms Sharp media
              pipelines, and Gemini AI systems.
            </p>
          </div>

          {/* Profile Portrait Card */}
          <div
            style={{
              display: "flex",
              padding: "8px",
              borderRadius: "6px",
              border: "2px solid #00B8C0",
              backgroundColor: "#29313D",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profileSrc}
              alt="Abdul-Muhmeen Adeyeri"
              width={210}
              height={250}
              style={{
                objectFit: "cover",
                objectPosition: "top",
                borderRadius: "4px",
              }}
            />
          </div>
        </div>

        {/* Bottom Stack Tags */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "20px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "12px" }}>
            {["Next.js", "TypeScript", "PostgreSQL", "Supabase RLS", "Gemini AI"].map(
              (tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "7px 14px",
                    borderRadius: "4px",
                    backgroundColor: "#29313D",
                    border: "1px solid rgba(255, 255, 255, 0.09)",
                    fontSize: "16px",
                    color: "#F1F5F9",
                  }}
                >
                  {tag}
                </span>
              )
            )}
          </div>

          <span style={{ fontSize: "16px", color: "#94A3B8" }}>
            Abeokuta, NG · Remote Worldwide
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
