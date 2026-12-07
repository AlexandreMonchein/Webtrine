import type { StorybookConfig } from "@storybook/react-vite";

// Same default as getCustomer() in src/customer.utils.ts
const customer = process.env.VITE_CUSTOMER || "webtrine";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  // Placeholder images for stories, served under the fake "storybook" client
  // (store client.name, full URLs) and under the current customer (getCustomer()).
  staticDirs: [
    { from: "./placeholders", to: "/assets/storybook" },
    { from: "./placeholders", to: `/assets/${customer}` },
  ],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-onboarding",
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
};
export default config;
