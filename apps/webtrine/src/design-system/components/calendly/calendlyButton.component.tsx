import { PopupButton, useCalendlyEventListener } from "react-calendly";
import { useTranslation } from "react-i18next";

import styles from "./calendlyButton.module.css";

const CalendlyButton = ({ url }: { url: string }) => {
  const { t } = useTranslation();

  useCalendlyEventListener({
    onDateAndTimeSelected: () => console.warn(">>> onDateAndTimeSelected"),
    onEventTypeViewed: () => console.warn(">>> onEventTypeViewed"),
    onEventScheduled: (e) =>
      console.warn(">>> onEventScheduled", e.data.payload),
  });

  return (
    <PopupButton
      className={styles.calendlyButton}
      url={url}
      rootElement={document.getElementById("root") as HTMLElement}
      text={t("calendly.buttonText")}
    />
  );
};

export default CalendlyButton;
