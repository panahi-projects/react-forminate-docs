import Layout from "@theme/Layout";
import { translate } from "@docusaurus/Translate";
import type { ReactNode } from "react";

import Header from "../components/Layout/Header/Header";

function HomepageHeader() {
  return <Header />;
}

export default function Home(): ReactNode {
  return (
    <div className="page-home">
      <Layout
        title={translate({
          id: "home.metaTitle",
          message: "Build React forms from a JSON schema",
        })}
        description={translate({
          id: "home.metaDescription",
          message:
            "The headless form builder that transforms JSON schemas into production-ready React forms with zero boilerplate.",
        })}
      >
        <HomepageHeader />
        {/* <main>
        <HomepageFeatures />
        <FeatureSection />
      </main> */}
      </Layout>
    </div>
  );
}
