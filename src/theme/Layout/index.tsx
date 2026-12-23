import React, { type ReactNode } from "react";
import Head from "@docusaurus/Head";
import { useLocation } from "@docusaurus/router";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme-original/Layout";
import type LayoutType from "@theme/Layout";
import type { WrapperProps } from "@docusaurus/types";

type Props = WrapperProps<typeof LayoutType>;

// Lists that only repeat the posts; the sitemap leaves noindex pages out.
const BLOG_LISTS = /\/blog\/(archive|authors|tags)(\/|$)/;

export default function LayoutWrapper(props: Props): ReactNode {
  const { pathname } = useLocation();
  const { currentLocale } = useDocusaurusContext().i18n;
  return (
    <>
      <Layout {...props} />
      {currentLocale === "en" && (
        <Head>
          <meta property="og:locale" content="en_US" />
        </Head>
      )}
      {BLOG_LISTS.test(pathname) && (
        <Head>
          <meta name="robots" content="noindex, follow" />
        </Head>
      )}
      {/* Clicky Analytics */}
      <a
        title="Privacy-friendly Web Analytics"
        href="https://clicky.com/101488604"
      >
        <img
          alt="Clicky"
          src="//static.getclicky.com/media/links/badge.gif"
          style={{ border: "none" }}
        />
      </a>
      <script
        async
        data-id="101488604"
        src="//static.getclicky.com/js"
      ></script>
    </>
  );
}
