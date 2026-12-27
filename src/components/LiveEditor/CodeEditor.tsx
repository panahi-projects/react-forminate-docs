import { Highlight, type PrismTheme, type Token } from "prism-react-renderer";
import type { KeyboardEvent } from "react";
import styles from "./styles.module.css";

const editorTheme: PrismTheme = {
  plain: { color: "#d7e1f0", backgroundColor: "transparent" },
  styles: [
    { types: ["comment"], style: { color: "#7286a5", fontStyle: "italic" } },
    { types: ["punctuation", "operator"], style: { color: "#8fa3c0" } },
    { types: ["keyword"], style: { color: "#c4a5ff" } },
    { types: ["string", "attr-value"], style: { color: "#a6e65b" } },
    { types: ["number", "boolean"], style: { color: "#ffb86b" } },
    { types: ["property", "attr-name"], style: { color: "#67d4f1" } },
    { types: ["function", "class-name", "tag"], style: { color: "#5eead4" } },
  ],
};

// Prism leaves the keys of an object plain.
const isKey = (token: Token, next?: Token) =>
  token.types[0] === "plain" &&
  /^\s*[\w$]+$/.test(token.content) &&
  next?.content === ":";

export const Code = ({
  code,
  className,
  readable = false,
}: {
  code: string;
  className: string;
  /** Not under a textarea with the same text: screen readers get it too. */
  readable?: boolean;
}) => (
  <Highlight code={code} language="tsx" theme={editorTheme}>
    {({ tokens, getLineProps, getTokenProps }) => (
      <pre className={className} aria-hidden={!readable}>
        {tokens.map((line, i) => (
          <div key={i} {...getLineProps({ line })} className={styles.line}>
            {line.map((token, key) => (
              <span
                key={key}
                {...getTokenProps({
                  token: isKey(token, line[key + 1])
                    ? { ...token, types: ["property"] }
                    : token,
                })}
              />
            ))}
          </div>
        ))}
      </pre>
    )}
  </Highlight>
);

interface Props {
  value: string;
  onChange: (value: string) => void;
  label: string;
  invalid: boolean;
}

/**
 * A transparent textarea on top of the highlighted code: selection, undo and
 * the keyboard stay the browser's own. Tab moves on, as in any form.
 */
export default function CodeEditor({ value, onChange, label, invalid }: Props) {
  const keepIndent = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
    const { selectionStart } = event.currentTarget;
    const before = value.slice(value.lastIndexOf("\n", selectionStart - 1) + 1, selectionStart);
    const indent = /^ */.exec(before)![0] + (/[[{(]\s*$/.test(before) ? "  " : "");
    if (!indent) return;
    event.preventDefault();
    // The only way to insert text that the browser can undo.
    document.execCommand("insertText", false, `\n${indent}`);
  };

  return (
    <div className={styles.scroller}>
      <div className={styles.code}>
        <Code code={value} className={styles.highlight} />
        <textarea
          className={styles.textarea}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={keepIndent}
          aria-label={label}
          aria-invalid={invalid}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          wrap="off"
          rows={1}
        />
      </div>
    </div>
  );
}
