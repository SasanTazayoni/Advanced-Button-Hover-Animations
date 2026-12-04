export function initializeConvergeEffect(convergeButton: HTMLButtonElement): void {
  const rects: HTMLSpanElement[] = [];

  for (let i = 1; i <= 4; i++) {
    const span = document.createElement("span");
    span.classList.add("converge-rect");
    span.dataset.spanId = String(i);
    convergeButton.appendChild(span);
    rects.push(span);
  }

  convergeButton.addEventListener("mouseenter", (event: MouseEvent) => {
    const wasExiting = convergeButton.classList.contains("converge-exit");
    convergeButton.classList.remove("converge-exit");

    if (!wasExiting) {
      const bounds = convergeButton.getBoundingClientRect();
      const direction = event.clientX - bounds.left < bounds.width / 2 ? -1 : 1;

      convergeButton.classList.add("converge-reset");
      convergeButton.style.setProperty("--dir", String(direction));
      void convergeButton.offsetWidth;
      convergeButton.classList.remove("converge-reset");
    }

    convergeButton.classList.add("converge-active");
  });

  convergeButton.addEventListener("mouseleave", () => {
    convergeButton.classList.remove("converge-active");
    convergeButton.classList.add("converge-exit");
  });

  rects[0].addEventListener("transitionend", (event) => {
    if (event.propertyName !== "transform" || !convergeButton.classList.contains("converge-exit")) {
      return;
    }

    convergeButton.classList.add("converge-reset");
    convergeButton.classList.remove("converge-exit");
    void convergeButton.offsetWidth;
    convergeButton.classList.remove("converge-reset");
  });

  function updateWidth(): void {
    convergeButton.style.setProperty("--button-width", `${convergeButton.offsetWidth}px`);
  }

  updateWidth();
  new ResizeObserver(updateWidth).observe(convergeButton);
}
