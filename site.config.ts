/**
 * Everything that legitimately differs between the editions of the blog
 * (`blog`, `blog-zh-tw` and `blog-ja`). Every other file under bin/, model/,
 * util/ and scripts/ is byte-identical across the repositories — keep it that
 * way and add new per-language values here instead.
 */
export const siteConfig = {
  /**
   * The other editions, linked from each post and from the hreflang tags, in
   * the order they are listed. `noteTableColumn` is the 0-based column of this
   * edition's sheet that holds the same note in that edition.
   */
  otherLanguages: [
    {
      lang: "en",
      text: "English Version",
      baseUrl: "https://andy23512.github.io/blog/",
      noteTableColumn: 4,
    },
    {
      lang: "ja",
      text: "日本語版",
      baseUrl: "https://andy23512.github.io/blog-ja/",
      noteTableColumn: 5,
    },
  ],
  /** HackMD image URLs are rewritten to this path when a note is imported. */
  imageBasePath: "/blog-zh-tw/images/",
  /** Category values used by this edition's sheet of the note table. */
  noteCategories: ["筆記", "文章"],
  /** Label for a spoiler block that carries no title of its own. */
  spoilerFallbackTitle: "詳細",
  /**
   * Site-wide Open Graph image. The JPG is rendered by `yarn og` and committed;
   * `url` is what the meta tags point at. See bin/generate-og-image.ts.
   */
  ogImage: {
    url: "https://andy23512.github.io/blog-zh-tw/images/og-image.jpg",
    fontFamily: "Inter, 'Helvetica Neue', 'PingFang TC', 'Noto Sans CJK TC', sans-serif",
    kicker: "TANGENT CHANG · 🐰📐",
    title: "Tangent 的部落格",
    titleSize: 78,
    subtitle: ["有關 CharaChorder 的非官方筆記和文章"],
    footer: "andy23512.github.io/blog-zh-tw",
  },
};
