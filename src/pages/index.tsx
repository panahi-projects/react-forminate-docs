import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import { translate } from "@docusaurus/Translate";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import type { ReactNode } from "react";

import Header from "../components/Layout/Header/Header";

function HomepageHeader() {
  return <Header />;
}

export default function Home(): ReactNode {
  const { i18n } = useDocusaurusContext();
  const url = useBaseUrl("/", { absolute: true });
  const description = translate({
    id: "home.metaDescription",
    message:
      "React-Forminate turns JSON schemas into dynamic React forms with built-in validation, conditional logic and API-powered fields. Edit a live form here.",
  });
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "React-Forminate",
        alternateName: "react-forminate",
        url,
        description,
        inLanguage: i18n.localeConfigs[i18n.currentLocale].htmlLang,
      },
      {
        "@type": "SoftwareSourceCode",
        name: "React-Forminate",
        description,
        url,
        codeRepository: "https://github.com/panahi-projects/react-forminate",
        author: {
          "@type": "Person",
          name: "Saeed Panahi",
          url: "https://github.com/panahi-projects",
        },
      },
    ],
  };

  return (
    <div className="page-home">
      <Layout
        title={translate({
          id: "home.metaTitle",
          message: "Build React forms from a JSON schema",
        })}
        description={description}
      >
        <Head>
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        </Head>
        <HomepageHeader />
        {/* <main>
        <HomepageFeatures />
        <FeatureSection />
      </main> */}
      </Layout>
    </div>
  );
}
