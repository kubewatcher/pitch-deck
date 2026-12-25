// The deck starts light and the toggle picks dark. `slidev export --dark` only makes the browser prefer dark (after
// the page has loaded), which "light dark" ignores, so an automated export follows that preference instead.
import { useDarkMode } from "@slidev/client";

export default function setup() {
  if (typeof window === "undefined" || !navigator.webdriver) return;
  const { isDark } = useDarkMode();
  const query = matchMedia("(prefers-color-scheme: dark)");
  isDark.value = query.matches;
  query.addEventListener("change", (e) => (isDark.value = e.matches));
}
