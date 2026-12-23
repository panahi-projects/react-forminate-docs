import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import copy from "copy-to-clipboard";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import FormParticles from "../../FormParticles";
import LiveEditor from "../../LiveEditor";
import styles from "./Header.module.css";

const INSTALL = "npm install react-forminate";

const InstallCommand = () => {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <button
      type="button"
      dir="ltr"
      className={styles.install}
      onClick={() => {
        copy(INSTALL);
        setCopied(true);
      }}
      aria-label={
        copied
          ? translate({ id: "home.copied", message: "Copied" })
          : translate({
              id: "home.copyCommand",
              message: "Copy the install command",
            })
      }
    >
      <code>{INSTALL}</code>
      {copied ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
};

const Header = () => (
  <section className={styles.hero}>
    <div className={styles.glow} aria-hidden="true" />
    <FormParticles />
    <div className={styles.container}>
      <h1 className={styles.title}>
        <Translate
          id="home.title"
          values={{
            highlight: (
              <span className={styles.highlight}>
                <Translate id="home.title.highlight">Boilerplate</Translate>
              </span>
            ),
          }}
        >
          {"Build Forms Faster — Without the {highlight}."}
        </Translate>
      </h1>
      <p className={styles.subtitle}>
        <Translate
          id="home.subtitle"
          values={{ name: <strong>React-Forminate</strong> }}
        >
          {
            "{name} turns JSON schemas into dynamic forms with built-in validation, conditional logic, and API-powered fields."
          }
        </Translate>
      </p>

      <div className={styles.actions}>
        <Link className={styles.primary} to="/docs/getting-started/installation">
          <Translate id="home.getStarted">Get Started</Translate>
          <ArrowRight size={18} className={styles.arrow} aria-hidden="true" />
        </Link>
        <Link className={styles.secondary} to="/docs/intro">
          <Translate id="home.intro">Intro</Translate>
        </Link>
        <InstallCommand />
      </div>

      <h2 className={styles.demoTitle}>
        <Translate id="home.editor.title">
          Change the code, watch the form
        </Translate>
      </h2>
      <LiveEditor />

      <div className={styles.useCases}>
        <h2>
          <Translate id="home.useCases">Ideal Use Cases:</Translate>
        </h2>
        <ul>
          <li>
            <Translate id="home.useCase.dashboards">Admin Dashboards</Translate>
          </li>
          <li>
            <Translate id="home.useCase.multiStep">Multi-Step Flows</Translate>
          </li>
          <li>
            <Translate id="home.useCase.surveys">Dynamic Surveys</Translate>
          </li>
          <li>
            <Translate id="home.useCase.configurable">Configurable UIs</Translate>
          </li>
        </ul>
      </div>

      <p className={styles.author}>
        <Translate id="home.developedBy">Developed by</Translate>{" "}
        <a
          href="https://github.com/panahi-projects"
          target="_blank"
          rel="noopener noreferrer"
        >
          @Saeed Panahi
        </a>
      </p>
    </div>
  </section>
);

export default Header;
