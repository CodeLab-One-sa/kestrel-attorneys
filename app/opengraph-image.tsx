import { ImageResponse } from "next/og";
import { SITE_URL } from "@/lib/content";

export const runtime = "edge";
export const alt = "Kestrel Attorneys Inc., commercial attorneys in Sandton";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Every div with more than one child sets display: flex (Satori requirement).
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", backgroundColor: "#17120C", position: "relative" }}>
        <div style={{ position: "absolute", top: 40, left: 40, right: 40, bottom: 40, border: "1px solid #2C2418", display: "flex" }} />
        {/* Outlined logo file, so the wordmark renders in its real letterforms */}
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`${SITE_URL}/kestrel-logo-stacked-reversed.svg`} width={600} height={378} />
        <div style={{ display: "flex", marginTop: 30, width: 10, height: 10, backgroundColor: "#B59257", transform: "rotate(45deg)" }} />
        <div style={{ display: "flex", marginTop: 26, color: "#A8A091", fontSize: 24 }}>Commercial attorneys in Sandton, Johannesburg</div>
      </div>
    ),
    { ...size }
  );
}
