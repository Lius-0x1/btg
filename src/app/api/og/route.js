
import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const title = searchParams.get("title") || "Before They Graduate";
  const description =
    searchParams.get("description") ||
    "Stories, projects and journeys of Nigerian undergraduates.";
  const category = searchParams.get("category") || "THE BTG ARCHIVE";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          background: "#111111",
          color: "#ffffff",
          fontFamily: "Arial",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-100px",
            top: "-180px",
            width: "550px",
            height: "550px",
            borderRadius: "50%",
            background: "#dc5a23",
            opacity: 0.15,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ fontSize: 30, fontWeight: 800 }}>
            BTG<span style={{ color: "#f0783e" }}>.</span>
          </div>
          <div style={{ fontSize: 18, color: "#f0783e", letterSpacing: 4 }}>
            {category.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              width: 75,
              height: 6,
              background: "#f0783e",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: title.length > 65 ? 48 : 66,
              fontWeight: 800,
              lineHeight: 1.12,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 25,
              color: "#c4c4c4",
              lineHeight: 1.4,
              maxWidth: 900,
            }}
          >
            {description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #444444",
            paddingTop: 22,
            fontSize: 18,
            color: "#aaaaaa",
          }}
        >
          <span>BEFORE THEY GRADUATE</span>
          <span>beforetheygraduate.app</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
