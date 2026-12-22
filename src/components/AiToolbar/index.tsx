import React, { useState } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import source from "!!raw-loader!@site/src/pages/ai.md";
import { toPlainMarkdown } from "@site/src/ai/toPlainMarkdown";
import styles from "./styles.module.css";

const text = toPlainMarkdown(source);

export default function AiToolbar() {
  const [copied, setCopied] = useState(false);
  const fullUrl = useBaseUrl("/llms-full.txt");
  const indexUrl = useBaseUrl("/llms.txt");

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.toolbar}>
      <button type="button" className="button button--primary" onClick={copy}>
        {copied ? "Copied" : "Copy page as Markdown"}
      </button>
      <a className="button button--outline button--primary" href={fullUrl} target="_blank" rel="noopener">
        llms-full.txt
      </a>
      <a className="button button--outline button--primary" href={indexUrl} target="_blank" rel="noopener">
        llms.txt
      </a>
      <span className={styles.status} role="status">
        {copied ? "The cheat sheet is in your clipboard." : ""}
      </span>
    </div>
  );
}
