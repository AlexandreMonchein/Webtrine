import { useSelector } from "react-redux";

import { getTemplates } from "../../../store/state.selector";
import styles from "./legals.module.css";
import type { LegalsDatas, LegalsProps } from "./legals.types";

const Legals = ({ type = null }: LegalsProps) => {
  const templates = useSelector(getTemplates);
  const legalsTemplates = templates.filter(
    (template) => template.type === "legals",
  );

  const legalsDatas = legalsTemplates.find(
    (template) => template.datas?.type === type,
  )?.datas as LegalsDatas | undefined;

  if (!legalsDatas) {
    return null;
  }

  const { title, subTitle, disclaimer, content } = legalsDatas;

  return (
    <section className={styles.container}>
      <div className={styles.main}>
        <h1 className={styles.mainTitle}>{title}</h1>
        <h2 className={styles.mainSubtitle}>{subTitle}</h2>
        <p className={styles.contentText}>{disclaimer}</p>
      </div>
      <div className={styles.content}>
        {content.map(({ title, texts }) => (
          <div className={styles.contentWrapper} key={title}>
            <h2 className={styles.contentTitle}>{title}</h2>
            {texts.map((text) => (
              <p className={styles.contentText} key={text}>
                {text}
              </p>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Legals;
