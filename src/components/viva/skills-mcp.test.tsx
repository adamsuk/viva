import { afterEach, describe, expect, it } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Skills } from "@/components/viva/skills";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | undefined;
let container: HTMLElement | undefined;

afterEach(() => {
  if (root) act(() => root?.unmount());
  container?.remove();
  root = undefined;
  container = undefined;
});

describe("Skills page MCP note", () => {
  it("links the official Skills extension SEP, states its Final status and keeps log-schemas.json", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root?.render(<Skills />));
    const hrefs = Array.from(container.querySelectorAll("a")).map((a) => a.getAttribute("href"));
    expect(hrefs).toContain("https://modelcontextprotocol.io/seps/2640-skills-extension");
    expect(hrefs).toContain("https://adamsuk.github.io/viva/log-schemas.json");
    expect(container.textContent).toContain("Final");
  });
});
