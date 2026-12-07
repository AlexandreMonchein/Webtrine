import type { Meta, StoryObj } from "@storybook/react";
import { MemoryRouter } from "react-router-dom";

import DescriptionComponent from "./description.component";

const defaultArgs = {
  type: "description" as const,
  features: {
    isReversed: false,
    isContinious: false,
    isCentered: false,
    isTextBefore: false,
  },
  title: "Notre histoire et nos valeurs",
  hash: "section-description",
  content: [
    {
      text: "Depuis notre création, nous nous engageons à offrir des services de qualité qui dépassent les attentes de nos clients.",
    },
    {
      text: "Notre équipe passionnée travaille chaque jour pour innover et créer des solutions sur mesure adaptées à vos besoins spécifiques.",
    },
    {
      text: "Nous croyons fermement que <strong>la qualité</strong> et <strong>l'attention aux détails</strong> font toute la différence dans la réussite de chaque projet.",
    },
  ],
  images: [
    {
      name: "placeholder_square",
      alt: "Image illustrant notre approche",
      focusable: false,
    },
  ],
};

const meta: Meta<typeof DescriptionComponent> = {
  component: DescriptionComponent,
  title: "Design System/Components/Description/Description",
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: false,
      description: "Type de template (toujours 'description')",
    },
    features: {
      control: "object",
      description:
        "Configuration du comportement : isReversed, isContinious, isCentered, isTextBefore",
    },
    title: {
      control: "text",
      description: "Titre principal de la section (optionnel)",
    },
    hash: {
      control: "text",
      description: "Ancre pour la navigation (optionnel)",
    },
    content: {
      control: "object",
      description:
        "Tableau d'éléments de contenu (texte ou bouton). Le texte supporte le HTML (sanitisé avec DOMPurify)",
    },
    images: {
      control: "object",
      description:
        "Tableau d'images avec name, alt, focusable et description optionnelle",
    },
  },
};

export default meta;

type Story = StoryObj<typeof DescriptionComponent>;

export const Overview: Story = {
  name: "Vue d'ensemble",
  args: defaultArgs,
  render: (args) => (
    <div>
      <h3 style={{ textAlign: "center", marginBottom: "40px" }}>
        Configuration par défaut
      </h3>
      <DescriptionComponent {...args} />

      <hr style={{ margin: "60px 0", border: "1px solid #e0e0e0" }} />

      <h3 style={{ textAlign: "center", marginBottom: "40px" }}>
        Image inversée (à droite)
      </h3>
      <DescriptionComponent
        {...args}
        features={{ ...args.features, isReversed: true }}
        title="Une approche différente"
        content={[
          {
            text: "En inversant la disposition, nous créons un effet visuel différent qui permet de varier l'apparence de vos pages.",
          },
          {
            text: "Cette configuration est idéale pour alterner les sections et maintenir l'intérêt visuel de vos visiteurs.",
          },
        ]}
      />

      <hr style={{ margin: "60px 0", border: "1px solid #e0e0e0" }} />

      <h3 style={{ textAlign: "center", marginBottom: "40px" }}>Sans image</h3>
      <DescriptionComponent
        {...args}
        title="Du texte, simplement"
        images={[]}
        content={[
          {
            text: "Parfois, <strong>le contenu textuel seul</strong> est suffisant pour transmettre votre message de manière claire et efficace.",
          },
          {
            text: "Cette configuration permet de se concentrer uniquement sur le texte, sans distraction visuelle. Le contenu prend toute la largeur disponible.",
          },
          {
            text: "Idéal pour les sections explicatives, les mentions légales ou tout autre contenu nécessitant une lecture approfondie.",
          },
        ]}
      />

      <hr style={{ margin: "60px 0", border: "1px solid #e0e0e0" }} />

      <h3 style={{ textAlign: "center", marginBottom: "40px" }}>
        Avec boutons d'action
      </h3>
      <DescriptionComponent
        {...args}
        title="Passez à l'action"
        images={[
          {
            name: "placeholder_vertical",
            alt: "Illustration pour l'appel à l'action",
            focusable: false,
          },
        ]}
        content={[
          {
            text: "Découvrez comment nous pouvons transformer vos idées en réalité grâce à notre expertise et notre passion.",
          },
          {
            button: {
              label: "Découvrir nos services",
              to: "/services",
            },
          },
          {
            text: "Notre équipe est prête à vous accompagner dans tous vos projets, du concept à la réalisation.",
          },
          {
            button: {
              label: "Nous contacter",
              to: "/contact",
            },
          },
        ]}
      />

      <hr style={{ margin: "60px 0", border: "1px solid #e0e0e0" }} />

      <h3 style={{ textAlign: "center", marginBottom: "40px" }}>
        Affichage continu (isContinious) : deux sections enchaînées
      </h3>
      {/* Contours pointillés : limites de chaque section, pour voir le padding */}
      <div style={{ outline: "1px dashed #999" }}>
        <DescriptionComponent
          {...args}
          title="Section normale"
          images={[]}
          content={[
            {
              text: "Cette section garde son padding vertical : un espace sépare le texte des bords pointillés.",
            },
          ]}
        />
      </div>
      <div style={{ outline: "1px dashed #999" }}>
        <DescriptionComponent
          {...args}
          features={{ ...args.features, isContinious: true }}
          title="Section continue"
          images={[]}
          content={[
            {
              text: "Avec <strong>isContinious</strong>, la section n'a pas de padding vertical : elle s'enchaîne directement avec la précédente.",
            },
          ]}
        />
      </div>
    </div>
  ),
};

const longContent = [
  {
    text: "Vous partez en vacances ou en déplacement professionnel ? Une hospitalisation, un imprévu ? Ou bien vous n'avez pas le temps de promener votre animal, de l'emmener chez le vétérinaire ou au toilettage ?",
  },
  {
    text: "Nous sommes là pour nous occuper de votre compagnon avec <strong>bienveillance et professionnalisme</strong>. Partez l'esprit tranquille, avec des nouvelles régulières en photos et en vidéos. Chaque visite est adaptée à ses habitudes : repas, jeux, câlins et soins si besoin.",
  },
  {
    text: "Les animaux de compagnie sont très sensibles au stress lorsque leur environnement est perturbé. Rester chez eux, avec leurs repères, leurs odeurs et leur rythme, reste la solution la plus douce. <a href='#'>En savoir plus sur nos visites</a>.",
  },
];

const shortContent = [
  {
    text: "Une visite à domicile adaptée au rythme de votre animal, avec des nouvelles après chaque passage.",
  },
  {
    text: "Repas, jeux, promenade et soins : tout ce dont il a besoin, chez lui.",
  },
];

const square = [
  { name: "placeholder_square", alt: "Illustration carrée", focusable: false },
];

const variants: {
  label: string;
  props: Partial<React.ComponentProps<typeof DescriptionComponent>>;
}[] = [
  { label: "Image à gauche, texte long (par défaut)", props: {} },
  {
    label: "Image à droite, texte long (isReversed)",
    props: { features: { isReversed: true } },
  },
  {
    label: "Côte à côte (isCentered)",
    props: { features: { isCentered: true }, content: shortContent },
  },
  {
    label: "Côte à côte, image à droite (isCentered + isReversed)",
    props: {
      features: { isCentered: true, isReversed: true },
      content: shortContent,
    },
  },
  {
    label: "Texte avant l'image sur mobile (isCentered + isTextBefore)",
    props: {
      features: { isCentered: true, isTextBefore: true },
      content: shortContent,
    },
  },
  {
    label: "Deux images avec légende (isCentered + isReversed + isTextBefore)",
    props: {
      features: { isCentered: true, isReversed: true, isTextBefore: true },
      content: shortContent,
      images: [
        {
          name: "placeholder_square",
          alt: "Première illustration",
          focusable: false,
          description: "Avant la visite",
        },
        {
          name: "placeholder_vertical",
          alt: "Seconde illustration",
          focusable: false,
          description: "Après la visite",
        },
      ],
    },
  },
  {
    label: "Sans image, texte long",
    props: { images: [] },
  },
  {
    label: "Avec bouton d'action",
    props: {
      content: [
        ...shortContent,
        { button: { label: "Nous contacter", to: "/contact" } },
      ],
    },
  },
];

// Toutes les combinaisons utilisées par les clients, en pleine largeur
export const Variantes: Story = {
  name: "Variantes de mise en page",
  parameters: { layout: "fullscreen" },
  render: () => (
    <div>
      {variants.map(({ label, props }) => (
        <div key={label}>
          <h3
            style={{ textAlign: "center", margin: "40px 0 0", color: "#666" }}
          >
            {label}
          </h3>
          <DescriptionComponent
            {...defaultArgs}
            title="Pourquoi faire appel à nous ?"
            content={longContent}
            images={square}
            {...props}
            features={{ ...defaultArgs.features, ...props.features }}
          />
        </div>
      ))}
    </div>
  ),
};
