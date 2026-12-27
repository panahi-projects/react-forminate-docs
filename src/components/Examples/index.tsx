import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import useBaseUrl from "@docusaurus/useBaseUrl";
import { examples, groups, overview, type Example } from "@site/src/examples/catalog";
import Layout from "@theme/Layout";
import clsx from "clsx";
import copy from "copy-to-clipboard";
import { ArrowLeft, ArrowRight, Check, Copy, RotateCcw } from "lucide-react";
import { useEffect, useState, type ComponentType } from "react";
import {
  FormRegistryProvider,
  useFormErrors,
  useFormValues,
  type OnSubmitType,
} from "react-forminate";
import { Code } from "../LiveEditor/CodeEditor";
import editor from "../LiveEditor/styles.module.css";
import styles from "./styles.module.css";

type Props = {
  id: string;
  example: {
    default: ComponentType<{ baseUrl: string; onSubmit: OnSubmitType }>;
    /** Added by plugins/exampleLoader.js. */
    source?: string;
  };
};

const pathOf = ({ id }: Example) =>
  id === overview.id ? "/examples" : `/examples/${id}`;

// JSON has no files, and a photo as base64 would fill the page.
const readable = (_key: string, value: unknown) => {
  if (value instanceof File) return `File: ${value.name}, ${value.size} bytes`;
  if (typeof value === "string" && value.length > 300)
    return `${value.slice(0, 60)}… (${value.length} characters)`;
  return value;
};

const Json = ({ value }: { value: unknown }) => (
  <pre dir="ltr">{JSON.stringify(value, readable, 2)}</pre>
);

const LiveValues = ({ formId }: { formId: string }) => {
  const values = useFormValues(formId);
  const errors = Object.entries(useFormErrors(formId)).filter(([, error]) => error);
  return (
    <div className={editor.result}>
      <p>
        <Translate id="examples.values">Values while you type:</Translate>
      </p>
      <Json value={values} />
      {errors.length > 0 && (
        <>
          <p>
            <Translate id="examples.errors">Errors:</Translate>
          </p>
          <Json value={Object.fromEntries(errors)} />
        </>
      )}
    </div>
  );
};

const CopyCode = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <>
      <button
        type="button"
        className={editor.reset}
        onClick={() => {
          copy(code);
          setCopied(true);
        }}
      >
        {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        {copied ? (
          <Translate id="examples.copied">Copied</Translate>
        ) : (
          <Translate id="examples.copy">Copy code</Translate>
        )}
      </button>
      <span role="status" className={styles.srOnly}>
        {copied && <Translate id="examples.copied">Copied</Translate>}
      </span>
    </>
  );
};

const Demo = ({ current, example }: { current: Example; example: Props["example"] }) => {
  const [run, setRun] = useState(0);
  const [submitted, setSubmitted] = useState<{ values: unknown; isValid: boolean }>();
  const baseUrl = useBaseUrl("/");
  const Form = example.default;
  const source = example.source ?? "";

  return (
    <div className={clsx(editor.window, styles.window)}>
      <section
        className={styles.formPane}
        aria-label={translate({ id: "examples.form", message: "Live form" })}
      >
        <header className={editor.bar}>
          <span className={editor.live} aria-hidden="true" />
          <span>
            <Translate id="examples.form">Live form</Translate>
          </span>
          <button
            type="button"
            className={editor.reset}
            onClick={() => {
              setRun((n) => n + 1);
              setSubmitted(undefined);
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <Translate id="examples.reset">Reset</Translate>
          </button>
        </header>
        <FormRegistryProvider>
          <div className={styles.form}>
            <Form
              key={run}
              baseUrl={baseUrl}
              onSubmit={(values, isValid) => setSubmitted({ values, isValid })}
            />
          </div>
          <div className={styles.state}>
            <div role="status">
              {submitted && (
                <div className={editor.result}>
                  <p>
                    <Translate id="examples.submitted">onSubmit received:</Translate>
                  </p>
                  <Json value={submitted} />
                </div>
              )}
            </div>
            {current.forms.map((formId) => (
              <LiveValues key={formId} formId={formId} />
            ))}
          </div>
        </FormRegistryProvider>
      </section>

      <section
        className={styles.codePane}
        aria-label={translate({ id: "examples.code", message: "Code of this form" })}
      >
        <header className={editor.bar}>
          <span className={editor.file} dir="ltr">
            {current.file}
          </span>
          <CopyCode code={source} />
        </header>
        <div
          className={clsx(editor.scroller, styles.scroller)}
          dir="ltr"
          role="region"
          tabIndex={0}
          aria-label={current.file}
        >
          <div className={editor.code}>
            <Code code={source.trimEnd()} className={editor.highlight} readable />
          </div>
        </div>
      </section>
    </div>
  );
};

const List = ({ current }: { current: Example }) => {
  const item = (example: Example, label = example.title) => (
    <li key={example.id}>
      <Link
        to={pathOf(example)}
        aria-current={example.id === current.id ? "page" : undefined}
      >
        {label}
      </Link>
    </li>
  );
  return (
    <>
      <ul>
        {item(overview, translate({ id: "examples.overview", message: "Overview" }))}
      </ul>
      {groups.map(({ title, examples: list }) => (
        <div key={title}>
          <p>{title}</p>
          <ul>{list.map((example) => item(example))}</ul>
        </div>
      ))}
    </>
  );
};

const Cards = () => (
  <>
    {groups.map(({ title, examples: list }) => (
      <section key={title} className={styles.group}>
        <h2>{title}</h2>
        <ul className={styles.cards}>
          {list.map((example) => (
            <li key={example.id}>
              <h3>
                <Link to={pathOf(example)}>{example.title}</Link>
              </h3>
              <p>{example.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </>
);

const Pager = ({ current }: { current: Example }) => {
  const all = [overview, ...examples];
  const index = all.findIndex(({ id }) => id === current.id);
  const previous = all[index - 1];
  const next = all[index + 1];
  return (
    <nav
      className={styles.pager}
      aria-label={translate({
        id: "examples.pager",
        message: "Previous and next example",
      })}
    >
      {previous && (
        <Link to={pathOf(previous)} rel="prev">
          <ArrowLeft size={18} aria-hidden="true" />
          {previous.title}
        </Link>
      )}
      {next && (
        <Link to={pathOf(next)} rel="next" className={styles.next}>
          {next.title}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
};

/** A page of /examples: one live form, its code and the way to the others. */
export default function ExamplePage({ id, example }: Props) {
  const current = examples.find((item) => item.id === id) ?? overview;
  const navLabel = translate({ id: "examples.all", message: "All examples" });

  return (
    // The colors of the home page, and none of the site's own form styles.
    <div className="page-home">
      <Layout title={current.title} description={current.summary}>
        <main className={styles.page}>
          <div className={styles.shell}>
            <nav className={styles.sidebar} aria-label={navLabel}>
              <List current={current} />
            </nav>
            <div className={styles.main}>
              <details className={styles.menu}>
                <summary>{navLabel}</summary>
                <nav aria-label={navLabel}>
                  <List current={current} />
                </nav>
              </details>

              <h1 className={styles.title}>{current.title}</h1>
              <p className={styles.summary}>{current.summary}</p>
              <ul className={styles.docs}>
                <li>
                  <Translate id="examples.docs">In the docs:</Translate>
                </li>
                {current.docs.map(({ label, to }) => (
                  <li key={to}>
                    <Link to={to}>{label}</Link>
                  </li>
                ))}
              </ul>

              <Demo current={current} example={example} />

              {current === overview ? <Cards /> : <Pager current={current} />}
            </div>
          </div>
        </main>
      </Layout>
    </div>
  );
}
