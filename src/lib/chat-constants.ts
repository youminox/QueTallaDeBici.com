export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quetalladebici-chat";

export const OPEN_CHAT_EVENT = "qtdb-open-chat";
export const FOCUS_CALCULATOR_EVENT = "qtdb-focus-calculator";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function focusCalculator(discipline?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(FOCUS_CALCULATOR_EVENT, {
      detail: { discipline: discipline || "" },
    })
  );
  const el = document.getElementById("calculadora");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
