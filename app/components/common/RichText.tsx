import Link from "next/link";
import parse, {
  attributesToProps,
  domToReact,
  type DOMNode,
  type HTMLReactParserOptions,
} from "html-react-parser";

const INLINE_TAGS = ["b", "strong", "i", "em", "u", "br", "span", "sub", "sup", "small"];

const options: HTMLReactParserOptions = {
  replace(node) {
    if (node.type === "script" || node.type === "style") return <></>;
    if (node.type !== "tag" || !("attribs" in node)) return;

    const children = domToReact(node.children as DOMNode[], options);
    if (node.name === "a") {
      const href = node.attribs.href?.trim();
      // A link without an address would only reload the page, so show its text.
      if (!href) return <>{children}</>;
      const props = attributesToProps(node.attribs);
      return /^\/(?!\/)/.test(href) ? (
        <Link {...props} href={href}>{children}</Link>
      ) : (
        <a {...props} href={href}>{children}</a>
      );
    }
    // Block tags are not valid inside headings and paragraphs; keep only their text.
    if (!INLINE_TAGS.includes(node.name)) return <>{children}</>;
  },
};

/** CMS text that may contain inline HTML, such as `<a href="/blogs" class="text-primary">`. */
export default function RichText({ text }: { text?: string | null }) {
  return text ? <>{parse(text, options)}</> : null;
}

/** The same text without its tags, for metadata, attributes and text already inside a link. */
export const plainText = (text?: string | null) =>
  (text || "").replace(/<\/?[a-z][^>]*>/gi, "");
