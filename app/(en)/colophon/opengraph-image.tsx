import { ogAlt, ogSize, renderOg } from "@/lib/og";

export const alt = ogAlt("colophon", "en");
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg("colophon", "en");
}
