import Translate, { translate } from "@docusaurus/Translate";
import { RotateCcw } from "lucide-react";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { DynamicForm, FormThemeProvider, type FormTheme } from "react-forminate";
import CodeEditor, { Code } from "./CodeEditor";
import { evaluateSchema, INITIAL_CODE } from "./schema";
import styles from "./styles.module.css";

const theme: FormTheme = {
  unstyled: true,
  classNames: {
    form: styles.form,
    fields: styles.fields,
    container: styles.field,
    label: styles.label,
    required: styles.required,
    input: styles.input,
    inputError: styles.inputError,
    description: styles.description,
    error: styles.error,
    errorPlaceholder: styles.errorPlaceholder,
    options: styles.options,
    option: styles.option,
    optionInput: styles.optionInput,
    submit: styles.submit,
    button: styles.submit,
    group: styles.group,
    legend: styles.label,
    tag: styles.tag,
    tagRemove: styles.iconButton,
    clearAll: styles.iconButton,
    placeholder: styles.placeholder,
    dropdown: styles.dropdown,
    searchInput: styles.input,
    dropdownOption: styles.dropdownOption,
    grid: styles.options,
    gridItem: styles.option,
    pagination: styles.pagination,
  },
};

const USAGE = "<DynamicForm formData={formData} onSubmit={save} />";

/** Keeps a schema that can't be rendered yet from taking the page down. */
class RenderGuard extends Component<
  { schema: unknown; onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  componentDidUpdate(previous: { schema: unknown }) {
    if (this.state.failed && previous.schema !== this.props.schema)
      this.setState({ failed: false });
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function LiveEditor() {
  const [code, setCode] = useState(INITIAL_CODE);
  const [schema, setSchema] = useState(() => evaluateSchema(INITIAL_CODE).schema!);
  const [error, setError] = useState<string>();
  const [submitted, setSubmitted] = useState<Record<string, unknown>>();
  const [run, setRun] = useState(0);
  const isFirst = useRef(true);
  const preview = useRef<HTMLDivElement>(null);

  // The values come below the form: scroll the pane, never the page.
  useEffect(() => {
    if (submitted) preview.current?.scrollTo({ top: preview.current.scrollHeight });
  }, [submitted]);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    // A half-typed line is not a mistake yet; the last working form stays.
    const timer = setTimeout(() => {
      const result = evaluateSchema(code);
      setError(result.error);
      if (result.schema) setSchema(result.schema);
    }, 350);
    return () => clearTimeout(timer);
  }, [code]);

  const reset = () => {
    setCode(INITIAL_CODE);
    setSchema(evaluateSchema(INITIAL_CODE).schema!);
    setError(undefined);
    setSubmitted(undefined);
    setRun((n) => n + 1);
  };

  return (
    // Code reads left to right, and so does the English form made from it.
    <div className={styles.window} dir="ltr">
      <section className={styles.editorPane}>
        <header className={styles.bar}>
          <span className={styles.file}>SignupForm.tsx</span>
          <span className={styles.hint}>
            <Translate id="home.editor.hint">Edit me</Translate>
          </span>
          <button
            type="button"
            className={styles.reset}
            onClick={reset}
            disabled={code === INITIAL_CODE && !submitted}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <Translate id="home.editor.reset">Reset</Translate>
          </button>
        </header>
        <CodeEditor
          value={code}
          onChange={setCode}
          invalid={!!error}
          label={translate({
            id: "home.editor.label",
            message: "Form schema, editable",
          })}
        />
        <Code code={USAGE} className={styles.usage} />
      </section>

      <section className={styles.previewPane}>
        <header className={styles.bar}>
          <span className={styles.live} aria-hidden="true" />
          <span className={styles.file}>
            <Translate id="home.editor.preview">Live preview</Translate>
          </span>
        </header>
        <div ref={preview} className={styles.preview}>
          <RenderGuard
            schema={schema}
            onError={() =>
              setError(
                translate({
                  id: "home.editor.cannotRender",
                  message:
                    "This schema can't be shown as a form. Check the last value you changed.",
                })
              )
            }
          >
            <FormThemeProvider theme={theme}>
              <DynamicForm
                key={`${schema.formId}-${run}`}
                formData={schema}
                onSubmit={(values, isValid) =>
                  setSubmitted(isValid ? values : undefined)
                }
              />
            </FormThemeProvider>
          </RenderGuard>
          <div role="status">
            {submitted && (
              <div className={styles.result}>
                <p>
                  <Translate id="home.editor.submitted">
                    onSubmit received:
                  </Translate>
                </p>
                <pre>{JSON.stringify(submitted, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>
        {error && (
          <p className={styles.problem} role="status">
            {error}
          </p>
        )}
      </section>
    </div>
  );
}
