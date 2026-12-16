import type { ImageFocus } from "../sanity/pages";

/** object-position for each "Keep visible" choice in Sanity. */
export const IMAGE_FOCUS: Record<ImageFocus, string> = {
  center: "50% 50%",
  top: "50% 0%",
  bottom: "50% 100%",
  left: "0% 50%",
  right: "100% 50%",
};
