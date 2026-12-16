import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "../App";

describe("theme toggle", () => {
  it("switches the page theme from the header button", async () => {
    render(<App />);

    await userEvent.click(screen.getByRole("button", { name: /dark mode/i }));
    expect(document.documentElement.dataset.theme).toBe("dark");

    await userEvent.click(screen.getByRole("button", { name: /light mode/i }));
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});
