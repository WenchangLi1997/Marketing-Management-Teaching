(() => {
  "use strict";

  // Week 8 has its own course sequence. Keep these overrides separate from the
  // shared chapter source so Week 9 and the original editable content are intact.
  const items = [
    ["Introduction", "Why limited and interdependent resources create trade-offs"],
    ["Approaches for Managing Resource Trade-Offs", "Heuristics, attribution, response models, optimization, and metrics"],
    ["Case Workshop", "Workshop content to be added"],
    ["Framework for Managing Resource Trade-Offs", "Inputs, outputs, and the five-step allocation process"],
    ["Takeaways", "How to connect evidence, budgets, and decisions"]
  ];

  const rows = active => items.map(([title, description], index) => `
    <section class="${active === index + 1 ? "active" : ""}">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <div><h2 data-editable>${title}</h2><p data-editable>${description}</p></div>
    </section>`).join("");

  const cover = `
    <article class="allocation-week-cover">
      <p class="allocation-cover-kicker" data-editable>WEEK 8 · MARKETING PRINCIPLE #4</p>
      <h1 data-editable>All Resources Are Limited</h1>
      <p class="allocation-cover-subtitle" data-editable>MANAGING RESOURCE TRADE-OFFS</p>
      <svg class="allocation-resource-symbol" viewBox="0 0 184 84" role="img" aria-label="A fixed budget divided across three priorities">
        <path d="M17 18h150M17 70h150" fill="none" stroke="#173f63" stroke-width="2"/>
        <rect x="18" y="27" width="42" height="32" rx="4" fill="#173f63"/>
        <rect x="64" y="27" width="57" height="32" rx="4" fill="#c91f2c"/>
        <rect x="125" y="27" width="42" height="32" rx="4" fill="#8fb0c8"/>
        <path d="M60 23v40M121 23v40" stroke="#fff" stroke-width="2"/>
      </svg>
      <p class="allocation-cover-author" data-editable>Yixing Chen &nbsp;|&nbsp; Associate Professor of Marketing</p>
    </article>`;

  const openingAgenda = `
    <article class="allocation-opening-agenda">
      <p class="allocation-agenda-kicker" data-editable>WEEK 8 · AGENDA · FIVE PARTS</p>
      <h1 data-editable>From limited resources to better allocation decisions</h1>
      <div class="allocation-session-plan">${rows(0)}</div>
    </article>`;

  const sectionAgenda = active => `
    <article class="custom-layout agenda-slide week8-agenda-slide">
      <h1 class="custom-title" data-editable>Agenda</h1>
      <div class="custom-body"><div class="vertical-agenda week8-vertical-agenda">${rows(active)}</div></div>
    </article>`;

  const workshop = `
    <article class="custom-layout week8-workshop-slide">
      <h1 class="custom-title" data-editable>Case Workshop</h1>
      <div class="custom-body"><div class="week8-workshop-space" aria-hidden="true"></div></div>
    </article>`;

  const imageSlide = (title, filename, imageClass, alt) => `
    <article class="custom-layout week8-original-image-slide ${imageClass}">
      <h1 class="custom-title" data-editable>${title}</h1>
      <div class="custom-body">
        <a class="week8-image-link" href="../../assets/images/chapter-08-week8/${filename}" target="_blank" rel="noopener noreferrer" aria-label="Open the original figure at full size">
          <img src="../../assets/images/chapter-08-week8/${filename}" alt="${alt}" />
        </a>
      </div>
    </article>`;

  Object.assign(window.chapter8Revisions, {
    "1": { html: cover, className: "allocation-week-cover-canvas", pageNumber: "1" },
    "2": { html: openingAgenda, className: "allocation-opening-agenda-canvas" },
    "5": { html: `
      <article class="custom-layout week8-portfolio-slide">
        <h1 class="custom-title" data-editable>Firms Often Make Poor Allocation Decisions</h1>
        <div class="custom-body">
          <a class="week8-image-link" href="../../assets/images/chapter-08-week8/portfolio-comparison.png" target="_blank" rel="noopener noreferrer" aria-label="Open the two portfolio charts at full size">
            <img src="../../assets/images/chapter-08-week8/portfolio-comparison.png" alt="Portfolio A and Portfolio B across the product life cycle" />
          </a>
          <p class="week8-portfolio-questions" data-editable>How do these portfolios differ? &nbsp; Which is stronger? &nbsp; Why would this happen?</p>
        </div>
      </article>` },
    "8": { html: imageSlide("Sources of Resource Trade-Offs", "sources-resource-tradeoffs-1.png", "week8-table-slide", "Original Chapt 8 table: limited resources, customer needs, and product life cycle") },
    "9": { html: imageSlide("Sources of Resource Trade-Offs, Con’t.", "sources-resource-tradeoffs-2.png", "week8-table-slide", "Original Chapt 8 table: competitive changes and marketing effectiveness") },
    "13": { html: sectionAgenda(2) },
    "14": { html: imageSlide("Evolution of Approaches for Managing Resource Trade-Offs", "evolution-approaches.png", "week8-evolution-slide", "Original Chapt 8 diagram of the heuristic and data eras") },
    "23": { html: imageSlide("Components of Experimental Attribution", "experimental-attribution-components.png", "week8-attribution-slide", "Original Chapt 8 table of intervention, outcome, design, and control group") },
    "34": { html: imageSlide("Examples: Response Model’s Functional Form", "response-model-functional-forms.png", "week8-functional-forms-slide", "Original Chapt 8 diagrams of linear, saturation, and S-shaped response functions") },
    "week8-agenda-case": { html: sectionAgenda(3) },
    "week8-case-placeholder": { html: workshop },
    "week8-agenda-framework": { html: sectionAgenda(4) },
    "week8-agenda-takeaways": { html: sectionAgenda(5) }
  });
})();
