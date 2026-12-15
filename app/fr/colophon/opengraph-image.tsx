import { ogAlt, ogSize, renderOg } from "@/lib/og";

export const alt = ogAlt("colophon", "fr");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg("colophon", "fr");
}
