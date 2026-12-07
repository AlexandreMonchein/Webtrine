import { useMemo } from "react";

import { useLoadComponents } from "../../utils/useLoadComponents.hook";
import styles from "./display.module.css";
import { Datas } from "./display.types";

const FeatureSection = (datas: Datas) => {
  const { title, content } = datas || {};

  const contentItems = useMemo(
    () =>
      Object.entries(content)
        .filter(([_, data]) => data)
        .map(([_, data]) => ({ name: data.name, text: data.text })),
    [content],
  );

  const components = useLoadComponents(contentItems, {
    renderFn: (Component, data) => (
      <div className={styles.contentItem} key={data.name}>
        <div className={styles.svgIcon}>
          <Component color="orange" size={64} />
        </div>
        <p className={styles.text}>{data.text}</p>
      </div>
    ),
  }) as React.ReactNode[];

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.contentGrid}>{components}</div>
    </section>
  );
};

export default FeatureSection;
