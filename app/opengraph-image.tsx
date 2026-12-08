import { ImageResponse } from "next/og";
import { RabteloSocialCard } from "@/components/social-card";

export const alt = "Rabtelo · GSM calling and customer context for ecommerce teams";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<RabteloSocialCard />, size);
}
