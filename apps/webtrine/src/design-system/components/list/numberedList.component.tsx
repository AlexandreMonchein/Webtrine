import React from "react";

import styles from "./numberedList.module.css";

export interface ListItemProps {
  title: string;
  description: string;
}

export interface ListProps {
  content: ListItemProps[];
  title: string;
}

const NumberedList: React.FC<ListProps> = (props) => {
  const { content, title } = props;

  return (
    <section className={styles.section}>
      {title && <h2 className={styles.bigTitle}>{title}</h2>}
      <ul className={styles.listContainer}>
        {content.map((item, index) => (
          <li
            className={styles.listItem}
            key={item.title}
            aria-labelledby={`title-${index}`}
            aria-describedby={`description-${index}`}
          >
            <span className={styles.numberCircle}>{index + 1}</span>
            <div className={styles.content}>
              <p className={styles.title} id={`title-${index}`}>
                {item.title}
              </p>
              <p id={`description-${index}`}>{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default NumberedList;
