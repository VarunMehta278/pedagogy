import { ImageResponse } from "next/og";

/*
 * The preview image shown when a Pedagogy link is shared on WhatsApp,
 * LinkedIn, X, Slack, etc. Rendered once at build time.
 */
export const alt =
  "Pedagogy — every campus event, from registration to certificate";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#1b1538",
          backgroundImage:
            "radial-gradient(900px 500px at 100% 0%, rgba(110, 90, 255, 0.45), transparent 60%), radial-gradient(700px 420px at 0% 100%, rgba(150, 80, 220, 0.30), transparent 60%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              backgroundColor: "#5146ee",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="44"
              height="44"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
              <path d="M22 10v6" />
              <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
            </svg>
          </div>
          <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: -1 }}>
            Pedagogy
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
              maxWidth: 940,
            }}
          >
            Every campus event, from registration to certificate.
          </div>
          <div
            style={{
              fontSize: 30,
              color: "rgba(255, 255, 255, 0.75)",
              maxWidth: 900,
            }}
          >
            QR check-in, live judging and certificates anyone can verify.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {["Registration", "QR attendance", "Judging", "Certificates"].map(
            (label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  padding: "10px 20px",
                  borderRadius: 999,
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                  fontSize: 24,
                  color: "rgba(255, 255, 255, 0.9)",
                }}
              >
                {label}
              </div>
            )
          )}
        </div>
      </div>
    ),
    size
  );
}
