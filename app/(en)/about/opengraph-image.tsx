import { ogAlt, ogSize, renderOg } from "@/lib/og";

export const alt = ogAlt("about", "en");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg("about", "en");
}
