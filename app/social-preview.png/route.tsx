import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "../../content/profile";

export const dynamic = "force-static";

export async function GET() {
  const portrait = await readFile(join(process.cwd(), "public/mascots/kamran-still.png"));

  return new ImageResponse(
    (
      <div style={{
        width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 42,
        padding: 80, backgroundColor: "#ffffff", color: "#34384c", border: "12px solid #f2f6fc",
      }}>
        {/* This image is embedded in the generated PNG, rather than served in HTML. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${portrait.toString("base64")}`} width={180} height={180} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 62, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ fontSize: 32, color: "#0954d5" }}>{profile.currentRole.title}</div>
          <div style={{ fontSize: 26, color: "#555e78" }}>AI agents, backend systems, and integrations</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
