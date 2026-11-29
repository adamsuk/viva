import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { VivaApp } from "@/components/viva/app";
import { HOMEPAGE } from "@/viva/self-audit";
import { installCommand } from "@/viva/skills-data";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLElement;
let root: Root;

function render() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<VivaApp />));
}

const controls = () =>
  Array.from(container.querySelectorAll("button, a")).map((el) => el.textContent?.trim() ?? "");

beforeEach(() => {
  window.location.hash = "";
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("home", () => {
  it("leads with the unchanged headline and the skill install commands", () => {
    render();
    expect(container.querySelector("h2")?.textContent).toBe(
      "If you post it or merge it, you can defend it.",
    );
    expect(HOMEPAGE.headline).toBe("If you post it or merge it, you can defend it.");
    const text = container.textContent ?? "";
    expect(text).toContain("npx skills add adamsuk/viva-skills --skill viva");
    expect(text).toContain("npx skills add adamsuk/viva-skills --skill viva-assess");
    expect(text).toContain(installCommand("viva"));
    expect(text).toContain("/viva");
    expect(text).toContain("~/.agents/viva-log.md");
    for (const host of ["Claude Code", "Cursor", "Codex", "Grok", "Agent Skills"]) {
      expect(text).toContain(host);
    }
  });

  it("has no worked example: four tabs, and an old #walk link lands on home", () => {
    window.location.hash = "#walk";
    render();
    const tabs = Array.from(container.querySelectorAll("nav button")).map((b) => b.textContent);
    expect(tabs).toEqual(["Home", "Skills", "Personal map", "The guide"]);
    expect(container.querySelector("h2")?.textContent).toBe(HOMEPAGE.headline);
    expect(container.querySelector('nav[aria-label="Stations"]')).toBeNull();
    expect(container.querySelector("header")?.textContent).not.toContain("PR #212");
    expect(controls()).not.toContain("Start over");
  });
});
