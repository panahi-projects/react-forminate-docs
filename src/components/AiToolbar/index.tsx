import React, { useState } from "react";
import Translate from "@docusaurus/Translate";
import source from "!!raw-loader!@site/src/pages/ai.md";
import { toPlainMarkdown } from "@site/src/ai/toPlainMarkdown";
import styles from "./styles.module.css";

const text = toPlainMarkdown(source);

export default function AiToolbar() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.toolbar}>
      <button type="button" className="button button--primary" onClick={copy}>
        {copied ? (
          <Translate id="ai.copied">Copied</Translate>
        ) : (
          <Translate id="ai.copy">Copy page as Markdown</Translate>
        )}
      </button>
      <a className="button button--outline button--primary" href="/llms-full.txt" target="_blank" rel="noopener">
        llms-full.txt
      </a>
      <a className="button button--outline button--primary" href="/llms.txt" target="_blank" rel="noopener">
        llms.txt
      </a>
      <span className={styles.status} role="status">
        {copied && (
          <Translate id="ai.copiedStatus">
            The cheat sheet is in your clipboard.
          </Translate>
        )}
      </span>
    </div>
  );
}
