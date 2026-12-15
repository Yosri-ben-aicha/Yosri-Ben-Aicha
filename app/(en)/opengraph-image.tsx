import { ogAlt, ogSize, renderOg } from "@/lib/og";

export const alt = ogAlt("home", "en");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg("home", "en");
}
