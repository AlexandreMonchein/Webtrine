import type { Meta, StoryObj } from "@storybook/react";

import BannerComponent from "./banner.component";
import type { BannerDatas, TextPosition } from "./banner.types";

// defaultArgs : Définir UNE FOIS, réutiliser partout
const defaultArgs: BannerDatas = {
  features: {
    multi: false,
    medium: true,
    mask: true,
  },
  title: "Webtrine",
  subTitle: "Il n'a jamais été aussi simple de confectionner un site",
  images: [{ name: "placeholder_banner_1" }],
  textPosition: "center-right",
};

const meta: Meta<typeof BannerComponent> = {
  component: BannerComponent,
  title: "Design System/Components/Banner/Banner",
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Titre principal de la bannière",
    },
    subTitle: {
      control: "text",
      description: "Sous-titre optionnel",
    },
    textPosition: {
      control: "select",
      options: [
        "top-left",
        "center-top",
        "top-right",
        "center-left",
        "center",
        "center-right",
        "bottom-left",
        "center-bottom",
        "bottom-right",
      ],
      description: "Position du texte sur la bannière",
    },
    images: {
      control: "object",
      description: "Tableau d'images de fond avec nom et copyright optionnel",
    },
    features: {
      control: "object",
      description:
        "Configuration : multi (carrousel), medium (taille), mask, logoAsTitle",
    },
    contact: {
      control: "object",
      description: "Boutons d'action optionnels (redirect, contact, etc.)",
    },
  },
};

export default meta;

type Story = StoryObj<typeof BannerComponent>;

// Overview : OBLIGATOIRE - Tous les cas d'usage pour visual testing (Chromatic)
export const Overview: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div>
        <h3 style={{ marginBottom: "1rem", color: "#666" }}>
          Bannière par défaut
        </h3>
        <BannerComponent {...defaultArgs} />
      </div>

      <div>
        <h3 style={{ marginBottom: "1rem", color: "#666" }}>
          Avec bouton contact
        </h3>
        <BannerComponent
          {...defaultArgs}
          title="Contactez-nous pour plus de renseignements"
          subTitle="Notre équipe vous accompagne dans votre projet web"
          textPosition="center-left"
          contact={[
            {
              type: "redirect",
              displayedText: "Aller au formulaire de contact",
              hiddenText: "contact",
            },
          ]}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "1rem", color: "#666" }}>
          Carrousel d'images
        </h3>
        <BannerComponent
          {...defaultArgs}
          title="Notre portfolio"
          subTitle="Découvrez nos réalisations à travers différents projets"
          images={[
            { name: "placeholder_banner_1" },
            { name: "placeholder_banner_2" },
            { name: "placeholder_banner_3" },
          ]}
          textPosition="center"
          features={{ multi: true, medium: true, mask: true }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "1rem", color: "#666" }}>
          Plusieurs boutons d'action
        </h3>
        <BannerComponent
          {...defaultArgs}
          title="Prêt à commencer votre projet ?"
          subTitle="Contactez-nous ou découvrez nos tarifs"
          textPosition="center"
          contact={[
            {
              type: "redirect",
              displayedText: "Nous contacter",
              hiddenText: "contact",
            },
            {
              type: "redirect",
              displayedText: "Voir nos tarifs",
              hiddenText: "pricing",
            },
          ]}
        />
      </div>
    </div>
  ),
};

const positions: TextPosition[] = [
  "top-left",
  "center-top",
  "top-right",
  "center-left",
  "center",
  "center-right",
  "bottom-left",
  "center-bottom",
  "bottom-right",
];

// Les 9 positions du texte, avec bouton d'action
export const Positions: Story = {
  name: "Positions du texte",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      {positions.map((position) => (
        <div key={position}>
          <h3 style={{ marginBottom: "1rem", color: "#666" }}>{position}</h3>
          <BannerComponent
            {...defaultArgs}
            textPosition={position}
            contact={[
              {
                type: "redirect",
                displayedText: "Nous contacter",
                hiddenText: "contact",
              },
            ]}
          />
        </div>
      ))}
    </div>
  ),
};

const twoButtons: BannerDatas["contact"] = [
  {
    type: "redirect",
    displayedText: "Aller au formulaire de contact",
    hiddenText: "contact",
  },
  { type: "call", displayedText: "Nous appeler", hiddenText: "04 00 00 00 00" },
];

// splitContact : texte d'un côté, boutons de l'autre (bannière au-dessus du footer)
export const TexteEtBoutonsCoteACote: Story = {
  name: "Texte et boutons côte à côte (splitContact)",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      {(["center-left", "center", "center-right"] as TextPosition[]).map(
        (position) => (
          <div key={position}>
            <h3 style={{ marginBottom: "1rem", color: "#666" }}>{position}</h3>
            <BannerComponent
              {...defaultArgs}
              features={{ ...defaultArgs.features, splitContact: true }}
              title="Contactez-nous pour plus de renseignements"
              subTitle="Notre équipe vous accompagne dans votre projet"
              textPosition={position}
              contact={twoButtons}
            />
          </div>
        ),
      )}
    </div>
  ),
};
