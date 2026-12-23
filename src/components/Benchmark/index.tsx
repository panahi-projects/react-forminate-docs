import type { ReactNode } from "react";
import styles from "./styles.module.css";

const LIBRARIES = {
  forminate: "React-Forminate",
  rhf: "React Hook Form",
  formik: "Formik",
};

type Library = keyof typeof LIBRARIES;

interface BarChartProps {
  title: string;
  /** What the bars measure, and which way is better. */
  subtitle: string;
  unit: string;
  /** Decimals of the value labels. */
  digits?: number;
  /** All groups share one scale, which starts at zero. */
  groups: { title?: string; bars: [Library, number][] }[];
  children?: ReactNode;
}

/** Bar chart in plain HTML: a list of labelled values that needs no JavaScript. */
export function BarChart({
  title,
  subtitle,
  unit,
  digits = 0,
  groups,
  children,
}: BarChartProps) {
  const max = Math.max(...groups.flatMap((g) => g.bars.map(([, v]) => v)));

  return (
    <figure className={styles.chart}>
      <figcaption>
        <strong className={styles.title}>{title}</strong>
        <span className={styles.subtitle}>{subtitle}</span>
      </figcaption>
      {groups.map((group, i) => (
        <div key={i} className={styles.group}>
          {group.title && <p className={styles.groupTitle}>{group.title}</p>}
          <ul className={styles.bars}>
            {group.bars.map(([library, value]) => (
              <li key={library} className={styles.row}>
                <span className={styles.name}>
                  <bdi>{LIBRARIES[library]}</bdi>
                </span>{" "}
                <span className={styles.plot}>
                  <span
                    aria-hidden="true"
                    className={`${styles.bar} ${styles[library]}`}
                    style={{ "--share": value / max } as React.CSSProperties}
                  />
                  <bdi className={styles.value}>
                    {value.toLocaleString("en-US", {
                      minimumFractionDigits: digits,
                      maximumFractionDigits: digits,
                    })}{" "}
                    {unit}
                  </bdi>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {children && <div className={styles.note}>{children}</div>}
    </figure>
  );
}

/** Images side by side; on a narrow screen the row scrolls, not the page. */
export function ImageRow({ children }: { children: ReactNode }) {
  return <div className={styles.imageRow}>{children}</div>;
}
