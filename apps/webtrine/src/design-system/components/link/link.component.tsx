import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import styles from "./link.module.css";

type ConditionalLinkProps = {
  children: ReactNode;
  condition?: boolean;
  to?: string;
  state?: unknown;
};

export default function ConditionalLink({
  children,
  condition,
  to,
  state,
}: ConditionalLinkProps) {
  return !!condition && to ? (
    <Link className={styles.withLink} to={to} state={state}>
      {children}
    </Link>
  ) : (
    <>{children}</>
  );
}
