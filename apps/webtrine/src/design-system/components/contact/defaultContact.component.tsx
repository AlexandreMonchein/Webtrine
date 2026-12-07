import emailjs from "@emailjs/browser";
import { FormEvent, useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { showPopUp } from "../../../store/state.action";
import { getClient } from "../../../store/state.selector";
import type { ClientContact } from "../../../types/config.types";
import { MapLeaflet } from "../map/moduleLeafletMap.component";
import PopUp from "../popup/popUp.component";
import styles from "./defaultContact.module.css";
import type { DefaultContactProps } from "./defaultContact.types";

const DefaultContact = ({ datas }: DefaultContactProps) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const client: ClientContact = useSelector(getClient).contact ?? {};
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { map } = datas || {};

  const { phone, email, mailTemplate: templateId } = client;

  useEffect(() => emailjs.init("OYqEmnhZaB6k1hEGB"), []);

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      // Empêcher les soumissions multiples
      if (isSubmitting) return;

      setIsSubmitting(true);

      // currentTarget n'est plus disponible après un await : on garde la référence du formulaire
      const form = e.currentTarget;
      const getValue = (field: string) =>
        (form.elements.namedItem(field) as HTMLInputElement | null)?.value ||
        null;

      const name = getValue("name");
      const company = getValue("company");
      const emailFrom = getValue("email");
      const number = getValue("phone");
      const content = getValue("content");
      const replyTo = email || "webtrine.pro@gmail.com";

      const datas = {
        name,
        company,
        emailFrom,
        number,
        content,
        replyTo,
      };

      try {
        await emailjs.send(
          import.meta.env.VITE_MAIL_SERVICE_ID,
          templateId ?? "",
          {
            ...datas,
          },
        );
        dispatch(
          showPopUp({
            type: "success",
            message: t("contact.emailSentSuccess"),
          }),
        );

        form.reset();
      } catch (error) {
        dispatch(
          showPopUp({
            type: "error",
            message: t("contact.emailSentError"),
          }),
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [isSubmitting, email, templateId, dispatch, t],
  );

  const title = t("contact.title");
  const subTitle = t("contact.description");

  return (
    <section className={styles.contactSection}>
      <PopUp />
      {map ? (
        <>
          <MapLeaflet {...map.datas} />
          <hr className={styles.spacer} />
        </>
      ) : null}
      <div>
        {title ? <h2 className={styles.title}>{title}</h2> : null}
        {subTitle ? <p className={styles.description}>{subTitle}</p> : null}
        <form className={styles.formContainer} onSubmit={handleSubmit}>
          <div className={styles.formDisplay}>
            <div className={styles.clientInfo}>
              <h2>{t("contact.infoTitle")}</h2>
              <p>
                <strong>{t("contact.phone")}:</strong> {phone}
              </p>
              <p>
                <strong>{t("contact.email")}:</strong> {email}
              </p>
            </div>
            <hr />
            <div className={styles.contactForm}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">
                  {t("contact.name")} <span>{t("contact.required")}</span>
                </label>
                <div className={styles.hint} id="hint-name">
                  {t("contact.nameHint")}
                </div>
                <input
                  className={styles.input}
                  type="text"
                  id="name"
                  name="name"
                  placeholder={t("contact.namePlaceholder")}
                  required
                  aria-describedby="hint-name"
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  {t("contact.email")} <span>{t("contact.required")}</span>
                </label>
                <div className={styles.hint} id="hint-email">
                  {t("contact.emailHint")}
                </div>
                <input
                  className={styles.input}
                  type="email"
                  id="email"
                  name="email"
                  placeholder={t("contact.emailPlaceholder")}
                  pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$"
                  required
                  aria-describedby="hint-email"
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="phone">
                  {t("contact.phone")} <span>{t("contact.required")}</span>
                </label>
                <div className={styles.hint} id="hint-phone">
                  {t("contact.phoneHint")}
                </div>
                <input
                  className={styles.input}
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder={t("contact.phonePlaceholder")}
                  pattern="^\d{10}$"
                  required
                  aria-describedby="hint-phone"
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="company">
                  {t("contact.company")}
                </label>
                <div className={styles.hint} id="hint-company">
                  {t("contact.companyHint")}
                </div>
                <input
                  className={styles.input}
                  type="text"
                  id="company"
                  name="company"
                  placeholder={t("contact.companyPlaceholder")}
                  aria-describedby="hint-company"
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="content">
                  {t("contact.content")} <span>{t("contact.required")}</span>
                </label>
                <div className={styles.hint} id="hint-content">
                  {t("contact.contentHint")}
                </div>
                <textarea
                  className={styles.textarea}
                  id="content"
                  name="content"
                  placeholder={t("contact.contentPlaceholder")}
                  required
                  aria-describedby="hint-content"
                />
              </div>

              <button
                className={styles.button}
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? t("contact.sending") : t("contact.send")}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default DefaultContact;
