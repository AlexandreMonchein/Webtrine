import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import QAComponent from "../q&a.component";
import styles from "../q&a.module.css";

const categories = [
  {
    id: "general",
    label: "Général",
    items: [{ id: "q1", question: "Question 1", answer: "<p>Réponse 1</p>" }],
  },
  { id: "pricing", label: "Tarifs", items: [] },
];

describe("<QAComponent />", () => {
  it("should toggle the accordion collapsed class and expose its max height", () => {
    render(
      <QAComponent features={{}} content={{ items: categories[0].items }} />,
    );

    const header = screen.getByRole("button", { name: "Question 1" });
    const content = screen.getByRole("region", { hidden: true }).parentElement;

    expect(content).toHaveClass(styles.accordionContentCollapsed);
    expect(content?.style.getPropertyValue("--max-height")).toBe("200px");

    fireEvent.click(header);

    expect(header).toHaveAttribute("aria-expanded", "true");
    expect(content).not.toHaveClass(styles.accordionContentCollapsed);
  });

  it("should mark the active tab and hide the other panels", () => {
    render(
      <QAComponent
        features={{ hasCategories: true }}
        content={{ categories }}
      />,
    );

    const pricingTab = screen.getByRole("tab", { name: "Tarifs" });
    fireEvent.click(pricingTab);

    expect(pricingTab).toHaveClass(styles.tabActive);
    expect(screen.getByRole("tab", { name: "Général" })).not.toHaveClass(
      styles.tabActive,
    );
    expect(document.getElementById("tabpanel-general")).toHaveClass(
      styles.tabPanelHidden,
    );
    expect(document.getElementById("tabpanel-pricing")).not.toHaveClass(
      styles.tabPanelHidden,
    );
  });
});
