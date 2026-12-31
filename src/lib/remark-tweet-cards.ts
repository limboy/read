const TWEET_URL = /^https?:\/\/(?:\w+\.)?(?:twitter|x)\.com\/\w+\/status\/\d+/;
const AVATAR_URL = /avatars|profile_images/;
const AUTHOR = /^(.+?)\s*@(\w+)$/;

const X_LOGO =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';

interface Tweet {
  name: string;
  handle: string;
  text: any[];
  photos: any[];
}

/**
 * Remark plugin that shows the tweets embedded in Substack articles as cards.
 *
 * Substack wraps a link around the whole tweet. Markdown links cannot hold
 * several paragraphs, so the import leaves the brackets behind as text:
 *
 *     [
 *
 *     ![avatar](https://...)
 *
 *     Name@handle
 *
 *     Text, photos, and maybe a quoted tweet that starts with an avatar again
 *
 *     5:03 PM · Jul 23, 2017
 *
 *     ---
 *
 *     61.1K Reposts · 152K Likes
 *
 *     ](https://twitter.com/handle/status/123)
 */
export function remarkTweetCards() {
  return (tree: any) => {
    const nodes: any[] = tree.children;

    for (let start = 0; start < nodes.length; start += 1) {
      if (!isOpening(nodes[start])) continue;

      const length = nodes
        .slice(start + 1)
        .findIndex((node) => isOpening(node) || getClosingUrl(node));
      const end = start + 1 + length;
      const url = length > 0 && getClosingUrl(nodes[end]);
      const card = url && createCard(nodes.slice(start + 1, end), url);
      if (card) nodes.splice(start, end - start + 1, card);
    }
  };
}

function isOpening(node: any): boolean {
  return node.type === "paragraph" && plainText(node) === "[";
}

function getClosingUrl(node: any): string | undefined {
  if (node.type !== "paragraph") return undefined;
  const [bracket, link] = node.children;
  return bracket?.value === "](" && link?.type === "link" && TWEET_URL.test(link.url)
    ? link.url
    : undefined;
}

/** Returns undefined for a layout it does not know, which then stays as it is. */
function createCard(blocks: any[], url: string) {
  const rule = blocks.findLastIndex((node) => node.type === "thematicBreak");
  if (rule < 1) return undefined;

  const tweets: Tweet[] = [];
  for (const block of blocks.slice(0, rule - 1)) {
    const image = getImage(block);
    if (image && AVATAR_URL.test(image.url)) {
      tweets.push({ name: "", handle: "", text: [], photos: [] });
      continue;
    }

    const tweet = tweets[tweets.length - 1];
    if (!tweet) return undefined;

    if (!tweet.name) {
      const author = plainText(block).match(AUTHOR);
      if (!author) return undefined;
      [, tweet.name, tweet.handle] = author;
    } else if (image) {
      tweet.photos.push(image);
    } else {
      tweet.text.push(block);
    }
  }

  const [tweet, quoted, ...others] = tweets;
  if (!tweet?.name || quoted?.name === "" || others.length) return undefined;

  return element("figure", "tweet", [
    ...renderTweet(tweet),
    ...(quoted ? [element("div", "tweet-quoted", renderTweet(quoted))] : []),
    element("figcaption", "tweet-footer", [
      element("a", "tweet-date", blocks[rule - 1].children, { href: url }),
      element("span", "tweet-counts", blocks.slice(rule + 1).flatMap((node) => node.children)),
    ]),
    element("a", "tweet-logo", [{ type: "html", value: X_LOGO }], {
      href: url,
      ariaLabel: "X",
    }),
  ]);
}

function renderTweet({ name, handle, text, photos }: Tweet) {
  return [
    element("div", "tweet-author", [
      element("span", "tweet-avatar", [textNode([...name][0])], { ariaHidden: "true" }),
      element("span", "tweet-name", [textNode(name)]),
      element("span", "tweet-handle", [textNode(`@${handle}`)]),
    ]),
    ...text,
    ...(photos.length ? [element("div", "tweet-photos", photos)] : []),
  ];
}

function getImage(node: any) {
  return node.type === "paragraph" &&
    node.children.length === 1 &&
    node.children[0].type === "image"
    ? node.children[0]
    : undefined;
}

function plainText(node: any): string {
  return node.value ?? (node.children ?? []).map(plainText).join("");
}

function textNode(value: string) {
  return { type: "text", value };
}

function element(hName: string, className: string, children: any[], properties = {}) {
  return {
    type: "tweetCard",
    data: { hName, hProperties: { className: [className], ...properties } },
    children,
  };
}
