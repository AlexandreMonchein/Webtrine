import React, { useMemo } from "react";
import { useSelector } from "react-redux";

import { getSocials } from "../../../store/state.selector";
import { useLoadComponents } from "../../utils/useLoadComponents.hook";
import styles from "./floatingSocials.module.css";

const FloatingSocials: React.FC = () => {
  const socials = useSelector(getSocials);

  const socialItems = useMemo(
    () =>
      socials
        ? Object.entries(socials)
            .filter(([_, { link }]) => link)
            .map(([name, { link }]) => ({ name, link }))
        : [],
    [socials],
  );

  const components = useLoadComponents(socialItems, {
    renderFn: (Component, data) => (
      <div className={styles.socialLogo} key={data.name}>
        <a
          aria-label={data.name}
          href={data.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Component color="full" />
        </a>
      </div>
    ),
  }) as React.ReactNode[];

  if (!socials) {
    return null;
  }

  return (
    <div
      className={styles.floatingContainer}
      role="complementary"
      aria-label="Liens vers les réseaux sociaux"
    >
      {components}
    </div>
  );
};

export default FloatingSocials;
