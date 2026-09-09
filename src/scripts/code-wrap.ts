import { createCodeIcon, getCodeActions } from "./code-block-toolbar";
import { initScript, onSwap } from "./lifecycle";

const signal = initScript("__codeWrapAC");
const wrapIcon = "M4 6h16M4 18h5m-5-6h13a3 3 0 0 1 0 6h-4l2-2m0 4l-2-2";
const noWrapIcon = "M4 6h10M4 18h10M4 12h17l-3-3m0 6l3-3";

function getLabels() {
  const labels = document.querySelector<HTMLElement>("[data-code-wrap-labels]");
  return {
    enable: labels?.dataset.labelEnable ?? "Enable word wrap",
    disable: labels?.dataset.labelDisable ?? "Disable word wrap",
  };
}

function setButtonState(
  button: HTMLButtonElement,
  wrapped: boolean,
  labels: ReturnType<typeof getLabels>,
): void {
  const label = wrapped ? labels.disable : labels.enable;
  button.replaceChildren(createCodeIcon(wrapped ? wrapIcon : noWrapIcon));
  button.dataset.tooltip = label;
  button.title = label;
  button.setAttribute("aria-label", label);
  button.setAttribute("aria-pressed", String(wrapped));
}

function attachWrapButtons(): void {
  const labels = getLabels();

  for (const block of document.querySelectorAll<HTMLElement>(
    "pre.astro-code",
  )) {
    if (block.querySelector("[data-code-wrap]")) continue;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "code-action-btn code-wrap-btn";
    button.dataset.codeWrap = "true";

    const wrapped = block.hasAttribute("data-wrap");
    setButtonState(button, wrapped, labels);

    button.addEventListener(
      "click",
      () => {
        const nextWrapped = !block.hasAttribute("data-wrap");
        if (nextWrapped) block.setAttribute("data-wrap", "true");
        else block.removeAttribute("data-wrap");

        const code = block.querySelector<HTMLElement>("code");
        if (code) code.scrollLeft = 0;

        setButtonState(button, nextWrapped, labels);
        block.dispatchEvent(
          new CustomEvent("code-wrap-change", {
            detail: { wrapped: nextWrapped },
          }),
        );
      },
      { signal },
    );

    getCodeActions(block).prepend(button);
  }
}

onSwap(attachWrapButtons, signal);
