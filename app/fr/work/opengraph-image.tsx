import { ogAlt, ogSize, renderOg } from "@/lib/og";

export const alt = ogAlt("work", "fr");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg("work", "fr");
}
