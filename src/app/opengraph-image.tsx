import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Growers Ground: find a shared yard near you, or share your unused yard";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/images/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: 64,
          background: "#FCFAF6",
          color: "#2F4A3A",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 420,
            height: 420,
            borderRadius: 48,
            background: "#FFFFFF",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 12px 40px rgba(47, 74, 58, 0.10)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={380} height={380} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 64, flex: 1 }}>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.08 }}>
            Find a yard to grow in, near you.
          </div>
          <div style={{ fontSize: 32, marginTop: 28, color: "#5B6B60", lineHeight: 1.3 }}>
            Shared yards, free seeds and community gardens on one map · US &amp; Canada
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 36,
              padding: "12px 24px",
              borderRadius: 999,
              background: "#E3F1E4",
              color: "#2F4A3A",
              fontSize: 26,
              alignSelf: "flex-start",
            }}
          >
            Android on Google Play · iPhone coming soon
          </div>
        </div>
      </div>
    ),
    size,
  );
}
