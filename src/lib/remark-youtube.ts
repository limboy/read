const VIDEO_URL =
  /^https?:\/\/(?:(?:www\.|m\.)?youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})(?![\w-])/;

/**
 * Remark plugin that shows YouTube videos in the page.
 *
 * A video is a link or an image that has a paragraph to itself. Links within a
 * sentence stay links. The text of the link becomes the caption:
 *
 *     [Fry & Laurie, “Your name, sir?”](https://www.youtube.com/watch?v=hNoS2BU6bbQ)
 *
 *     ![](https://www.youtube.com/watch?v=hNoS2BU6bbQ)
 *
 * <lite-youtube> only shows a picture until it is clicked. MarkdownContent.tsx
 * loads the script behind it.
 */
export function remarkYouTube() {
  return (tree: any) => {
    tree.children = tree.children.map((node: any) => createVideo(node) ?? node);
  };
}

function createVideo(paragraph: any) {
  if (paragraph.type !== "paragraph" || paragraph.children.length !== 1) return undefined;
  const [source] = paragraph.children;
  if (source.type !== "link" && source.type !== "image") return undefined;
  const id = source.url.match(VIDEO_URL)?.[1];
  if (!id) return undefined;

  const text = (source.type === "image" ? source.alt : plainText(source))?.trim() ?? "";
  const title = text === source.url ? "" : text;
  const start = getStart(source.url);
  const caption =
    source.type === "link" ? source.children : [{ type: "text", value: title }];

  return element("figure", { className: ["video"] }, [
    element(
      "lite-youtube",
      {
        videoid: id,
        ...(title && { videotitle: title }),
        ...(start && { videostartat: String(start) }),
        params: "playsinline=1&rel=0",
        nocookie: "",
        disablenoscript: "",
      },
      [
        // The element looks for a WebP picture, which many older videos lack.
        element("img", {
          slot: "image",
          src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          alt: title,
        }),
      ],
    ),
    ...(title
      ? [element("figcaption", {}, [element("a", { href: source.url }, caption)])]
      : []),
  ]);
}

/** Seconds from "t=90", "t=90s", "t=1m30s" or "start=90". */
function getStart(url: string): number {
  const value = url.match(/[?&#](?:t|start)=(\w+)/)?.[1] ?? "";
  const [, hours, minutes, seconds] = value.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/) ?? [];
  return Number(hours ?? 0) * 3600 + Number(minutes ?? 0) * 60 + Number(seconds ?? 0);
}

function plainText(node: any): string {
  return node.value ?? node.alt ?? (node.children ?? []).map(plainText).join("");
}

function element(hName: string, hProperties: object, children: any[] = []) {
  return { type: "youtube", data: { hName, hProperties }, children };
}
