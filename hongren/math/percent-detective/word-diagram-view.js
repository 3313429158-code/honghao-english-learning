function makeDiagramBars(diagram, phase) {
  const rows = make("div", "wpd-rows");
  for (const row of phase.rows) {
    const line = make("div", "wpd-row");
    const heading = make("div", "wpd-row-title");
    heading.append(make("strong", "", row.label), make("span", "wpd-amount", row.amount));
    if (row.reference) heading.append(make("span", "wpd-reference", row.reference));
    const track = make("div", "wpd-track");
    track.setAttribute("aria-hidden", "true");
    for (const [size, tone = "base"] of row.segments) {
      const segment = make("span", "wpd-segment wpd-" + tone);
      segment.style.flexBasis = (size / diagram.max * 100) + "%";
      track.append(segment);
    }
    line.append(heading, track);
    rows.append(line);
  }
  if (phase.transfer) {
    const movement = make("div", "wpd-transfer");
    for (const direction of phase.transfer) movement.append(make("span", "", direction));
    rows.append(movement);
  }
  return rows;
}

function makeDiagramVenn(phase) {
  const container = make("div", "wpd-venn");
  const labels = make("div", "wpd-venn-heading");
  labels.append(make("strong", "", "绘画 70%"), make("strong", "", "书法 70%"));
  const plot = make("div", "wpd-venn-plot");
  const circles = make("div", "wpd-venn-circles");
  circles.setAttribute("aria-hidden", "true");
  circles.append(make("span", "wpd-circle wpd-drawing"), make("span", "wpd-circle wpd-writing"));
  plot.append(circles);
  const regionLabels = ["只报绘画", "两项都报", "只报书法"];
  phase.regions.forEach((value, index) => {
    const label = make("div", "wpd-venn-region");
    label.append(make("span", "", regionLabels[index]), make("strong", "", value));
    plot.append(label);
  });
  const outside = make("p", "wpd-outside", phase.outside);
  container.append(labels, plot, outside);
  return container;
}

function makeDiagramPaper(index) {
  const diagram = make("div", "wpd-paper");
  const paper = make("div", "wpd-paper-grid");
  diagram.append(make("span", "wpd-paper-width", "8 厘米"), make("span", "wpd-paper-height", "6 厘米"), paper);
  if (index > 0) {
    const pieces = [
      ["wpd-square", "6 × 6", "36"],
      ["wpd-remnant", "2 × 6", "12"]
    ];
    for (const [name, dimensions, area] of pieces) {
      const piece = make("div", name);
      if (index === 1) piece.textContent = dimensions;
      else {
        const value = make("span", "wpd-area-value");
        value.append(make("strong", "", area), make("small", "", "cm²"));
        piece.setAttribute("role", "group");
        piece.setAttribute("aria-label", area + " 平方厘米");
        piece.append(value);
      }
      paper.append(piece);
    }
  }
  return diagram;
}

function animateDiagram(graphic, kind, phaseIndex) {
  if (typeof graphic.animate !== "function") return;
  const timing = { duration: 240, easing: "cubic-bezier(0.23, 1, 0.32, 1)" };
  const arrows = graphic.querySelectorAll(".wpd-transfer span");
  if (arrows.length) {
    arrows.forEach((arrow, index) => {
      arrow.animate(
        [{ opacity: 0.3, transform: "translateX(" + (index === 0 ? -12 : 12) + "px)" }, { opacity: 1, transform: "translateX(0)" }],
        timing
      );
    });
    return;
  }
  if (kind === "venn" && phaseIndex === 0) {
    graphic.querySelectorAll(".wpd-circle").forEach((circle, index) => {
      circle.animate(
        [{ opacity: 0.4, transform: "translateX(" + (index === 0 ? -10 : 10) + "px)" }, { opacity: 1, transform: "translateX(0)" }],
        timing
      );
    });
    return;
  }
  if (kind === "paper" && phaseIndex === 1) {
    const strip = graphic.querySelector(".wpd-remnant");
    strip.animate(
      [{ opacity: 0.35, transform: "scaleY(0.95)" }, { opacity: 1, transform: "scaleY(1)" }],
      timing
    );
    return;
  }
  const accents = graphic.querySelectorAll(".wpd-reference, .wpd-part, .wpd-cut, .wpd-accent, .wpd-venn-region strong, .wpd-square, .wpd-remnant");
  const targets = accents.length ? [...accents] : [graphic];
  targets.forEach(target => target.animate([{ opacity: 0.35 }, { opacity: 1 }], timing));
}

function createDiagramView(onUse) {
  const details = element("diagram");
  const figure = element("diagram-figure");
  const previous = element("diagram-prev");
  const next = element("diagram-next");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let problemId;
  let diagram;
  let phaseIndex = 0;

  function render() {
    const phase = diagram.phases[phaseIndex];
    let graphic;
    if (diagram.kind === "paper") graphic = makeDiagramPaper(phaseIndex);
    else if (diagram.kind === "venn") graphic = makeDiagramVenn(phase);
    else graphic = makeDiagramBars(diagram, phase);

    figure.replaceChildren(graphic);
    element("diagram-title").textContent = phase.title;
    element("diagram-note").textContent = phase.explanation;
    element("diagram-count").textContent = (phaseIndex + 1) + " / " + diagram.phases.length;
    previous.setAttribute("aria-disabled", String(phaseIndex === 0));
    next.textContent = phaseIndex === diagram.phases.length - 1 ? "从头播放" : "下一步";

    if (!reduceMotion.matches) animateDiagram(graphic, diagram.kind, phaseIndex);
  }

  function reset() {
    details.open = false;
    phaseIndex = 0;
    figure.replaceChildren();
  }

  details.addEventListener("toggle", () => {
    if (!details.open || !diagram) return;
    onUse();
    render();
  });
  previous.addEventListener("click", () => {
    if (phaseIndex === 0) return;
    phaseIndex -= 1;
    render();
  });
  next.addEventListener("click", () => {
    phaseIndex = (phaseIndex + 1) % diagram.phases.length;
    render();
  });

  return {
    show(id) {
      if (id === problemId) return;
      problemId = id;
      diagram = wordDiagrams[id];
      reset();
      details.hidden = !diagram;
    },
    reset
  };
}
