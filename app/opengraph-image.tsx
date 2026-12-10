import { createPortfolioOgImage } from "@/lib/og-card";

export const alt =
  "Abdul-Muhmeen Adeyeri (dark.) — Full-Stack Architect & Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return createPortfolioOgImage();
}
