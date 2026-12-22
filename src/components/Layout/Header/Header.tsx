import { BadgeCheck, CircleCheckBig, Lightbulb } from "lucide-react";
import styles from "./Header.module.css";
import Button from "../../ui/Button/Button";
import { useHistory } from "@docusaurus/router";
import Translate from "@docusaurus/Translate";
import useBaseUrl from "@docusaurus/useBaseUrl";

const Header = () => {
  const history = useHistory();
  const installationUrl = useBaseUrl("/docs/getting-started/installation");
  const introUrl = useBaseUrl("/docs/intro");
  const onGetStarted = () => history.push(installationUrl);
  const onRedirectIntro = () => history.push(introUrl);
  return (
    <section className={styles.hero}>
      <div className={styles.backdrop}></div>
      <div className={styles.container}>
        <h1 className={styles.title}>
          <Translate
            id="home.title"
            values={{
              highlight: (
                <span className="text-primary">
                  <Translate id="home.title.highlight">Boilerplate</Translate>
                </span>
              ),
            }}
          >
            {"Build Forms Faster — Without the {highlight}."}
          </Translate>
        </h1>
        <p className={styles.subtitle}>
          <span>
            <Translate
              id="home.subtitle"
              values={{ name: <strong>React-Forminate</strong> }}
            >
              {
                "{name} turns JSON schemas into dynamic forms with built-in validation, conditional logic, and API-powered fields."
              }
            </Translate>
          </span>
          <br />
          <span>
            <Translate id="home.tagline">
              Spend less time wiring forms, more time building features.
            </Translate>
          </span>
        </p>

        <div className={styles.ctaContainer}>
          <Button variant="default" color="primary" onClick={onGetStarted}>
            <Translate id="home.getStarted">Get Started</Translate>
          </Button>
          <Button variant="outline" color="primary" onClick={onRedirectIntro}>
            <Translate id="home.intro">Intro</Translate>
          </Button>
        </div>
        {/* <div>
          <span className={styles.availabilityBadge}>
            <span className={styles.badgeCircle}></span> v1.1.0 Just Released
          </span>
        </div> */}

        <div className={styles.clientsSection}>
          <p className={styles.clientsTitle}>
            <Lightbulb /> <span>
              <Translate id="home.useCases">Ideal Use Cases:</Translate>
            </span>
          </p>
          <div className={styles.useCases}>
            <div className={styles.useCase}>
              <BadgeCheck className={styles.icon} />
              <span>
                <Translate id="home.useCase.dashboards">Admin Dashboards</Translate>
              </span>
            </div>
            <div className={styles.useCase}>
              <BadgeCheck className={styles.icon} />
              <span>
                <Translate id="home.useCase.multiStep">Multi-Step Flows</Translate>
              </span>
            </div>
            <div className={styles.useCase}>
              <BadgeCheck className={styles.icon} />
              <span>
                <Translate id="home.useCase.surveys">Dynamic Surveys</Translate>
              </span>
            </div>
            <div className={styles.useCase}>
              <BadgeCheck className={styles.icon} />
              <span>
                <Translate id="home.useCase.configurable">Configurable UIs</Translate>
              </span>
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <Translate id="home.developedBy">Developed by</Translate>{" "}
          <a
            href="https://github.com/panahi-projects"
            target="_blank"
            rel="noopener noreferrer"
          >
            @Saeed Panahi
          </a>
        </div>
      </div>
    </section>
  );
};

export default Header;
