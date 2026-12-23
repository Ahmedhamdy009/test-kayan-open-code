// Featured/header images for archived articles that appeared above the post content on the
// original WordPress site but are not embedded in the post body HTML.
export interface PostFeaturedImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const POST_FEATURED_IMAGES: Record<string, PostFeaturedImage> = {
  "best-web-design-company-2026": {
    src: "/images/wp/modern-equipped-computer-lab_23-2149-1e9ecf74.webp",
    width: 740,
    height: 493,
    alt: "حصرياً أفضل شركة تصميم مواقع وتطبيقات 2026 | كيان ميديا",
  },
};
