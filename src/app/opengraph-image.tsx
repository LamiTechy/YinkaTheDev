import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "YinkaTheDev — Soyemi Mujeeb, Full-Stack & Mobile App Developer";

async function loadGoogleFont(
  family: string,
  spec: string,
): Promise<ArrayBuffer | undefined> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}:${spec}&display=swap`;
    const css = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
      },
    }).then((response) => response.text());

    const match = css.match(/url\((https:\/\/[^)]+)\)/);
    if (!match) return undefined;

    return await fetch(match[1]).then((response) => response.arrayBuffer());
  } catch {
    return undefined;
  }
}

export default async function OpengraphImage() {
  const [grotesk, serif] = await Promise.all([
    loadGoogleFont("Bricolage+Grotesque", "opsz,wght@12..96,800"),
    loadGoogleFont("Instrument+Serif", "ital@1"),
  ]);

  const fonts = [
    ...(grotesk
      ? [
          {
            name: "Grotesk",
            data: grotesk,
            weight: 800 as const,
            style: "normal" as const,
          },
        ]
      : []),
    ...(serif
      ? [
          {
            name: "Serif",
            data: serif,
            weight: 400 as const,
            style: "italic" as const,
          },
        ]
      : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050505",
          color: "#F2F2F0",
          padding: "64px 72px",
          backgroundImage:
            "radial-gradient(circle at 20% 25%, rgba(198,255,0,0.14), transparent 45%), radial-gradient(rgba(255,255,255,0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "100% 100%, 36px 36px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "Grotesk, sans-serif",
            fontSize: 22,
            letterSpacing: 1,
            color: "#8A8A90",
          }}
        >
          <span>SOYEMI MUJEEB</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                backgroundColor: "#C6FF00",
              }}
            />
            LAGOS, NIGERIA
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontFamily: "Grotesk, sans-serif",
              fontSize: 148,
              fontWeight: 800,
              letterSpacing: -6,
              lineHeight: 1,
            }}
          >
            <span>Yinka</span>
            <span
              style={{
                fontFamily: "Serif, serif",
                fontStyle: "italic",
                fontWeight: 400,
                color: "#C6FF00",
                marginLeft: 8,
                marginRight: 4,
              }}
            >
              The
            </span>
            <span>Dev</span>
            <span
              style={{
                fontSize: 34,
                color: "#8A8A90",
                marginLeft: 14,
                fontFamily: "Grotesk, sans-serif",
              }}
            >
              ®
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 24,
              marginTop: 28,
            }}
          >
            <span
              style={{
                fontFamily: "Grotesk, sans-serif",
                fontSize: 54,
                fontWeight: 800,
                letterSpacing: -2,
                color: "#F2F2F0",
              }}
            >
              Soyemi Mujeeb
            </span>
            <span
              style={{
                fontFamily: "Grotesk, sans-serif",
                fontSize: 30,
                color: "#8A8A90",
              }}
            >
              Full-Stack &amp; Mobile App Developer
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              height: 6,
              width: "100%",
              backgroundColor: "#C6FF00",
            }}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "Grotesk, sans-serif",
              fontSize: 22,
              color: "#8A8A90",
            }}
          >
            <span>Web apps · iOS &amp; Android apps</span>
            <span>yinkathedev.dev</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
