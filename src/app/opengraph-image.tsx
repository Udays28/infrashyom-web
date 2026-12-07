import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Infrashyom — Engineering Technology. Empowering Businesses.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          color: "white",
          padding: 72,
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logoSrc} width={88} height={81} alt="" />
          <div style={{ fontSize: 40, fontWeight: 600, letterSpacing: -1.5, display: "flex" }}>
            infra<span style={{ color: "#c6ff00" }}>shyom</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -3, lineHeight: 1.02 }}>Engineering technology.</div>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -3, lineHeight: 1.02, display: "flex" }}>
            <span style={{ color: "rgba(255,255,255,0.45)" }}>Empowering&nbsp;</span>
            <span style={{ color: "#c6ff00" }}>businesses.</span>
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "rgba(255,255,255,0.6)" }}>
            Custom software · Web applications · E-commerce · ishyom.com
          </div>
        </div>
      </div>
    ),
    size,
  );
}
