import "../src/theme/customer/default/globalStyle.css";

import type { Preview } from "@storybook/react";
import { useEffect } from "react";
import { themes } from "storybook/theming";

import { getCustomer } from "../src/customer.utils";

// Load customer configuration dynamically
const customer = getCustomer();

// Load style config synchronously
const loadConfig = async () => {
  try {
    const style = await import(
      `../config/customer/${customer}/style.config.json`
    );
    return style.default;
  } catch (error) {
    console.error("Error loading style configuration:", error);
    return {};
  }
};

// Dynamic style loader component
const StyleLoader = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const loadStyles = async () => {
      try {
        // Dynamically import customer-specific CSS variables
        await import(`../src/theme/customer/${customer}/variables.css`);

        // Load customer-specific style config
        const config = await loadConfig();

        // Inject CSS variables into :root
        if (config && typeof config === "object") {
          Object.entries(config).forEach(([key, value]) => {
            document.documentElement.style.setProperty(
              `--${key}-override`,
              String(value),
            );
          });
        }
      } catch (error) {
        console.error("Error loading customer styles:", error);
      }
    };

    loadStyles();
  }, []);

  return <>{children}</>;
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      /*
       * 'todo' - show a11y violations in the test UI only
       * 'error' - fail CI on a11y violations
       * 'off' - skip a11y checks entirely
       */
      test: "todo",
    },

    backgrounds: {
      options: {
        grey: { name: "Gris", value: "#e0e0e0" },
      },
    },

    viewport: {
      options: {
        desktop: {
          name: "Desktop 1920×1080",
          styles: { width: "1920px", height: "1080px" },
          type: "desktop",
        },
        small: {
          name: "Desktop 1080×720",
          styles: { width: "1080px", height: "720px" },
          type: "desktop",
        },
      },
    },

    docs: {
      theme: themes.dark,
    },
  },
  initialGlobals: {
    backgrounds: { value: "grey" },
    viewport: { value: "desktop", isRotated: false },
  },
  decorators: [
    (Story) => (
      <StyleLoader>
        <Story />
      </StyleLoader>
    ),
  ],
};

export default preview;
