import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { createSlugger } from "@/lib/posts";
import styles from "./ArticleBody.module.css";

// Plain text of a hast node, the same text getHeadings() derives from the markdown.
function hastText(node) {
  if (!node) return "";
  if (node.type === "text") return node.value;
  return (node.children || []).map(hastText).join("");
}

/**
 * Markdown body, rendered on the server. h2 and h3 get ids from one slugger in document
 * order (matching getHeadings), plus a hover anchor so a section can be linked.
 */
export default function ArticleBody({ content }) {
  const slug = createSlugger();

  function heading(Tag) {
    return function Heading({ node, children }) {
      const id = slug(hastText(node).trim());
      return (
        <Tag id={id} className={styles.heading}>
          {children}
          <a href={`#${id}`} className={styles.anchor} aria-hidden="true" tabIndex={-1}>#</a>
        </Tag>
      );
    };
  }

  const components = {
    h1: ({ node, ...props }) => <h2 {...props} />, // only the page title is an h1
    h2: heading("h2"),
    h3: heading("h3"),
    table: ({ node, ...props }) => (
      <div className={styles.tableWrap} role="region" aria-label="Table" tabIndex={0}>
        <table {...props} />
      </div>
    ),
    a: ({ node, href = "", ...props }) => {
      const external = /^https?:\/\//.test(href);
      return external
        ? <a href={href} target="_blank" rel="noopener noreferrer" {...props} />
        : <a href={href} {...props} />;
    },
  };

  return (
    <div className={styles.prose}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
