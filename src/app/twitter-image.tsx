import {
  createSocialImage,
  twitterImageSize,
} from "@/lib/social-image";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;

export const size =
  twitterImageSize;

export const contentType =
  "image/png";

export default function TwitterImage() {
  return createSocialImage("twitter");
}
