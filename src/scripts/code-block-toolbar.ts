const CODE_ACTION_TOP_WITH_FILENAME = "code-actions--filename";
const CODE_ACTION_TOP_DEFAULT = "code-actions--default";

/**
 * Return the single action toolbar owned by a code block, creating it when
 * either code interaction module is initialized first.
 */
export function getCodeActions(block: HTMLElement): HTMLDivElement {
  const existing = block.querySelector<HTMLDivElement>(
    ":scope > .code-actions",
  );
  if (existing) return existing;

  const actions = document.createElement("div");
  actions.className = `code-actions ${
    block.dataset.filename !== undefined
      ? CODE_ACTION_TOP_WITH_FILENAME
      : CODE_ACTION_TOP_DEFAULT
  }`;
  block.appendChild(actions);
  return actions;
}

export function createCodeIcon(pathData: string): SVGSVGElement {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", pathData);
  svg.appendChild(path);
  return svg;
}
