import classNames from "classnames";
import React, { useId } from "react";

import styles from "./dataTable.module.css";

export interface TableColumn {
  header: string;
  key: string;
}

export interface TableData {
  [key: string]: string | number | React.ReactNode;
}

export interface DataTableContent {
  columns: TableColumn[];
  data: TableData[];
}

export interface DataTableFeature {
  centeredTitles?: boolean;
  centerContent?: boolean;
}

export interface DataTableProps {
  content: DataTableContent;
  title?: string;
  hash?: string;
  subTitle?: string;
  features?: DataTableFeature;
}

const DataTable = (datas: DataTableProps) => {
  const { title, subTitle, hash, features, content } = datas;
  const { columns, data } = content;
  const { centeredTitles = false, centerContent = false } = features || {};

  // Generate unique IDs for accessibility
  const tableId = useId();
  const captionId = `${tableId}-caption`;

  return (
    <section className={styles.section}>
      {title && (
        <h2
          id={hash}
          className={classNames(styles.tableTitle, {
            [styles.tableTitleCentered]: centeredTitles,
          })}
        >
          {title}
        </h2>
      )}
      {subTitle && (
        <p
          className={classNames(styles.tableSubTitle, {
            [styles.tableSubTitleCentered]: centeredTitles,
          })}
        >
          {subTitle}
        </p>
      )}
      <div className={styles.tableContainer}>
        <table
          className={styles.table}
          id={tableId}
          role="table"
          aria-labelledby={title ? captionId : undefined}
          aria-label={title ? title : "Data table"}
        >
          {title && <caption className="sr-only">{title}</caption>}
          <thead className={styles.tableHeader}>
            <tr className={styles.tableRow} role="row">
              {columns.map((column, index) => (
                <th
                  key={column.key}
                  className={classNames(styles.tableHeaderCell, {
                    [styles.tableHeaderCellFirst]: index === 0,
                    [styles.tableHeaderCellLast]: index === columns.length - 1,
                    [styles.tableHeaderCellCentered]: centerContent,
                  })}
                  role="columnheader"
                  scope="col"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr className={styles.tableRow} role="row">
                <td
                  className={styles.tableCell}
                  colSpan={columns.length}
                  style={{ textAlign: "center", fontStyle: "italic" }}
                >
                  Aucune donnée disponible
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => {
                const rowKey =
                  Object.values(row).join("-") || `row-${rowIndex}`;
                return (
                  <tr key={rowKey} className={styles.tableRow} role="row">
                    {columns.map((column) => (
                      <td
                        key={`${rowKey}-${column.key}`}
                        className={classNames(styles.tableCell, {
                          [styles.tableCellCentered]: centerContent,
                        })}
                      >
                        {row[column.key]}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default DataTable;
