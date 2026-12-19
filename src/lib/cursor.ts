export const CURSOR_EVENT = "dawrld:cursor";

export function setCursorHover(on: boolean) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(CURSOR_EVENT, { detail: on }));
}
