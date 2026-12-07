import emailjs from "@emailjs/browser";
import DOMPurify from "dompurify";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { getCustomer } from "../../../customer.utils";
import { showPopUp } from "../../../store/state.action";
import { getClient, getSocials } from "../../../store/state.selector";
import type { ClientContact } from "../../../types/config.types";
import { useLoadComponents } from "../../utils/useLoadComponents.hook";
import { MapLeafletZone } from "../map/moduleLeafletZone.component";
import PopUp from "../popup/popUp.component";
import styles from "./defaultContact.module.css";

// Convert YYYY-MM-DD to DD-MM-YYYY for email
const formatDateForEmail = (isoDate: string): string => {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return "";
  const [year, month, day] = isoDate.split("-");
  return `${day}-${month}-${year}`;
};

const PetSittingContact = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const customer = getCustomer();
  const { contact, logo } = useSelector(getClient);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const socials = useSelector(getSocials);

  const {
    phone,
    email,
    mailTemplate: templateId,
  }: ClientContact = contact ?? {};

  useEffect(() => emailjs.init("OYqEmnhZaB6k1hEGB"), []);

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
      <a
        key={data.name}
        aria-label={data.name}
        href={data.link}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Component color="full" />
      </a>
    ),
  }) as React.ReactNode[];

  const [firstVisitDate, setFirstVisitDate] = useState("");

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      // Empêcher les soumissions multiples
      if (isSubmitting) return;

      setIsSubmitting(true);

      const form = e.target as HTMLFormElement;
      const getValue = (name: string) =>
        (form.elements.namedItem(name) as HTMLInputElement | null)?.value ||
        null;

      const firstName = getValue("firstName");
      const lastName = getValue("lastName");
      const emailFrom = getValue("email");
      const number = getValue("phone");
      const address = getValue("address");
      const cp = getValue("cp");
      const city = getValue("city");
      const firstVisitValue = getValue("firstVisitDate");
      const firstVisit = firstVisitValue
        ? formatDateForEmail(firstVisitValue)
        : null;
      const lastVisitValue = getValue("lastVisitDate");
      const lastVisit = lastVisitValue
        ? formatDateForEmail(lastVisitValue)
        : null;
      const preVisitValue = getValue("preVisitDateTime");
      const preVisitDateTime = preVisitValue
        ? formatDateForEmail(preVisitValue)
        : null;
      const howKnown = getValue("howKnown");
      const visitFrequency = getValue("visitFrequency");
      const petType = getValue("petType");
      const additionalInfo = getValue("additionalInfo");
      const replyTo = email || "webtrine.pro@gmail.com";

      const datas = {
        firstName,
        lastName,
        emailFrom,
        number,
        address,
        cp,
        city,
        firstVisit,
        lastVisit,
        preVisitDateTime,
        howKnown,
        visitFrequency,
        petType,
        additionalInfo,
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
        setFirstVisitDate("");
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
    <section className={styles.contactSectionWithZone}>
      <PopUp />
      <div>
        {title ? <h2 className={styles.title}>{title}</h2> : null}
        {subTitle ? (
          <p
            className={styles.description}
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(subTitle),
            }}
          />
        ) : null}
        <form className={styles.formContainer} onSubmit={handleSubmit}>
          <div className={styles.formDisplay}>
            <div className={styles.clientInfo}>
              <img
                className={styles.logo}
                src={`${import.meta.env.BASE_URL}assets/${customer}/icons/${logo}.webp`}
                alt={`logo entreprise ${logo}`}
              />
              <h2>{t("contact.infoTitle")}</h2>
              <p>
                <strong>{t("contact.phone")}:</strong> {phone}
              </p>
              <p>
                <strong>{t("contact.email")}:</strong> {email}
              </p>

              {socials && (components as React.ReactNode[]).length > 0 ? (
                <div>
                  <p>
                    <strong>{t("contact.socials")}:</strong>
                  </p>
                  <div className={styles.socialLogos}>{components}</div>
                </div>
              ) : null}

              <MapLeafletZone />
            </div>
            <hr />
            <div className={styles.contactForm}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="firstName">
                  {t("contact.firstName")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-firstName">
                  {t("contact.firstNameHint")}
                </div>
                <input
                  className={styles.input}
                  type="text"
                  id="firstName"
                  name="firstName"
                  placeholder={t("contact.firstNamePlaceholder")}
                  required
                  aria-required="true"
                  aria-describedby="hint-firstName"
                  aria-label={t("contact.firstNameAriaLabel")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="lastName">
                  {t("contact.lastName")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-lastName">
                  {t("contact.lastNameHint")}
                </div>
                <input
                  className={styles.input}
                  type="text"
                  id="lastName"
                  name="lastName"
                  placeholder={t("contact.lastNamePlaceholder")}
                  required
                  aria-required="true"
                  aria-describedby="hint-lastName"
                  aria-label={t("contact.lastNameAriaLabel")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  {t("contact.emailLabel")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-email">
                  {t("contact.emailHintFormat")}
                </div>
                <input
                  className={styles.input}
                  type="email"
                  id="email"
                  name="email"
                  placeholder={t("contact.emailPlaceholder")}
                  pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$"
                  required
                  aria-required="true"
                  aria-describedby="hint-email"
                  aria-label={t("contact.emailAriaLabel")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="phone">
                  {t("contact.phoneLabel")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-phone">
                  {t("contact.phoneHintFormat")}
                </div>
                <input
                  className={styles.input}
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder={t("contact.phonePlaceholder")}
                  pattern="^0[1-9]\d{8}$"
                  required
                  aria-required="true"
                  aria-describedby="hint-phone"
                  aria-label={t("contact.phoneAriaLabel")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="address">
                  {t("contact.address")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-address">
                  {t("contact.addressHint")}
                </div>
                <input
                  className={styles.input}
                  type="text"
                  id="address"
                  name="address"
                  placeholder={t("contact.addressPlaceholder")}
                  required
                  aria-required="true"
                  aria-describedby="hint-address"
                  aria-label={t("contact.addressAriaLabel")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="cp">
                  {t("contact.cp")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-cp">
                  {t("contact.cpHint")}
                </div>
                <input
                  className={styles.input}
                  type="text"
                  id="cp"
                  name="cp"
                  placeholder={t("contact.cpPlaceholder")}
                  pattern="^\d{5}$"
                  inputMode="numeric"
                  maxLength={5}
                  required
                  aria-required="true"
                  aria-describedby="hint-cp"
                  aria-label={t("contact.cpAriaLabel")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="city">
                  {t("contact.city")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-city">
                  {t("contact.cityHint")}
                </div>
                <input
                  className={styles.input}
                  type="text"
                  id="city"
                  name="city"
                  placeholder={t("contact.cityPlaceholder")}
                  required
                  aria-required="true"
                  aria-describedby="hint-city"
                  aria-label={t("contact.cityAriaLabel")}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="firstVisitDate">
                  {t("contact.firstVisitDate")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-firstVisitDate">
                  {t("contact.firstVisitDateHint")}
                </div>
                <input
                  className={styles.input}
                  type="date"
                  id="firstVisitDate"
                  name="firstVisitDate"
                  min={new Date().toISOString().split("T")[0]}
                  required
                  aria-required="true"
                  aria-describedby="hint-firstVisitDate"
                  aria-label={t("contact.firstVisitDateAriaLabel")}
                  value={firstVisitDate}
                  onChange={(e) => setFirstVisitDate(e.target.value)}
                />
              </div>

              <div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="lastVisitDate">
                    {t("contact.lastVisitDate")}{" "}
                    <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                  </label>
                  <div className={styles.hint} id="hint-lastVisitDate">
                    {t("contact.lastVisitDateHint")}
                  </div>
                  <input
                    className={styles.input}
                    type="date"
                    id="lastVisitDate"
                    name="lastVisitDate"
                    min={
                      firstVisitDate || new Date().toISOString().split("T")[0]
                    }
                    required
                    aria-required="true"
                    aria-describedby="hint-lastVisitDate"
                    aria-label={t("contact.lastVisitDateAriaLabel")}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="preVisitDateTime">
                    {t("contact.preVisitDateTime")}{" "}
                    <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                  </label>
                  <div className={styles.hint} id="hint-preVisitDateTime">
                    {t("contact.preVisitDateTimeHint")}
                  </div>
                  <input
                    className={styles.input}
                    type="date"
                    id="preVisitDateTime"
                    name="preVisitDateTime"
                    min={new Date().toISOString().split("T")[0]}
                    max={
                      firstVisitDate || new Date().toISOString().split("T")[0]
                    }
                    required
                    aria-required="true"
                    aria-describedby="hint-preVisitDateTime"
                    aria-label={t("contact.preVisitDateTimeAriaLabel")}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="howKnown">
                  {t("contact.howKnown")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-howKnown">
                  {t("contact.howKnownHint")}
                </div>
                <select
                  className={styles.input}
                  id="howKnown"
                  name="howKnown"
                  required
                  aria-required="true"
                  aria-describedby="hint-howKnown"
                  aria-label={t("contact.howKnownAriaLabel")}
                >
                  <option value="">{t("contact.howKnownSelectOption")}</option>
                  <option value="reseaux-sociaux">
                    {t("contact.howKnownSocial")}
                  </option>
                  <option value="bouche-a-oreille">
                    {t("contact.howKnownWordOfMouth")}
                  </option>
                  <option value="recherche-internet">
                    {t("contact.howKnownInternet")}
                  </option>
                  <option value="flyer">{t("contact.howKnownFlyer")}</option>
                  <option value="autre">{t("contact.howKnownOther")}</option>
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="visitFrequency">
                  {t("contact.visitFrequency")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-visitFrequency">
                  {t("contact.visitFrequencyHint")}
                </div>
                <select
                  className={styles.input}
                  id="visitFrequency"
                  name="visitFrequency"
                  required
                  aria-required="true"
                  aria-describedby="hint-visitFrequency"
                  aria-label={t("contact.visitFrequencyAriaLabel")}
                >
                  <option value="">{t("contact.howKnownSelectOption")}</option>
                  <option value="1-par-jour">
                    {t("contact.visitFrequency1PerDay")}
                  </option>
                  <option value="2-par-jour">
                    {t("contact.visitFrequency2PerDay")}
                  </option>
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="petType">
                  {t("contact.petType")}{" "}
                  <span aria-label={t("contact.requiredAriaLabel")}>*</span>
                </label>
                <div className={styles.hint} id="hint-petType">
                  {t("contact.petTypeHint")}
                </div>
                <select
                  className={styles.input}
                  id="petType"
                  name="petType"
                  required
                  aria-required="true"
                  aria-describedby="hint-petType"
                  aria-label={t("contact.petTypeAriaLabel")}
                >
                  <option value="">{t("contact.howKnownSelectOption")}</option>
                  <option value="chien">{t("contact.petTypeDog")}</option>
                  <option value="chat">{t("contact.petTypeCat")}</option>
                  <option value="nac">{t("contact.petTypeNac")}</option>
                  <option value="plusieurs">
                    {t("contact.petTypeMultiple")}
                  </option>
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="additionalInfo">
                  {t("contact.additionalInfo")}
                </label>
                <div className={styles.hint} id="hint-additionalInfo">
                  {t("contact.additionalInfoHint")}
                </div>
                <textarea
                  className={styles.textarea}
                  id="additionalInfo"
                  name="additionalInfo"
                  placeholder={t("contact.additionalInfoPlaceholder")}
                  aria-describedby="hint-additionalInfo"
                  aria-label={t("contact.additionalInfoAriaLabel")}
                />
              </div>

              <button
                className={styles.button}
                type="submit"
                disabled={isSubmitting}
                aria-live="polite"
              >
                {isSubmitting
                  ? t("contact.submitting")
                  : t("contact.submitButton")}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default PetSittingContact;
