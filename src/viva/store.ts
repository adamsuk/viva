// Which view is showing, and which section inside it to scroll to.

import { create } from "zustand";
import type { Anchor, View } from "./routes.ts";

interface Store {
  view: View;
  anchor: Anchor;
  setView: (view: View, anchor?: Anchor) => void;
}

export const useViva = create<Store>((set) => ({
  view: "home",
  anchor: null,
  setView: (view, anchor = null) => set({ view, anchor }),
}));
