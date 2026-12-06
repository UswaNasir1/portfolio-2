import { ImageResponse } from "next/og";

export const alt = "Uswa Nasir — Full Stack Software Engineer in Turku, Finland";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#F6F5F1",
          color: "#1C1B1A",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#5E5B55",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: "#E85D3F",
            }}
          />
          <div style={{ display: "flex" }}>Turku, Finland · Remote</div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: "-0.05em",
              lineHeight: 0.95,
            }}
          >
            Uswa Nasir
            <span style={{ color: "#E85D3F" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              maxWidth: 900,
              lineHeight: 1.25,
            }}
          >
            Full Stack Software Engineer — TypeScript, React, Node.js, NestJS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#5E5B55",
            width: "100%",
          }}
        >
          <div style={{ display: "flex" }}>uswanasir.com</div>
          <div
            style={{
              display: "flex",
              backgroundColor: "#FFE45E",
              color: "#1C1B1A",
              padding: "10px 18px",
              borderRadius: 999,
              fontWeight: 600,
              fontSize: 18,
            }}
          >
            Open to roles
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
