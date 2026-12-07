import type { Meta, StoryObj } from "@storybook/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";

import store from "../../../store";
import { PageNotFound } from "../src/pageNotFound.component";
import styles from "./pageNotFound.stories.module.css";

const meta = {
  title: "Design System/Error/PageNotFound",
  component: PageNotFound,
  decorators: [
    (Story) => (
      <Provider store={store}>
        <BrowserRouter>
          <div className={styles.wrapper}>
            <Story />
          </div>
        </BrowserRouter>
      </Provider>
    ),
  ],
} satisfies Meta<typeof PageNotFound>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
