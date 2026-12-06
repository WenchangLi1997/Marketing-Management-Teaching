(() => {
  "use strict";

  const revisions = window.chapter4Revisions;
  const slide = (title, body, extra = "") => `
    <article class="custom-layout einc-slide ${extra}">
      <h1 class="custom-title" data-editable>${title}</h1>
      <div class="custom-body">${body}</div>
    </article>`;
  const source = (detail = "") => `<p class="slide-source" data-editable>Source: Palmatier and Sridhar, <em>Marketing Strategy Based on First Principles and Data Analytics</em>, 2nd ed., Ch. 4; supplied EINC data and executed Python notebook${detail}.</p>`;
  const caseImage = (file, alt, caption = "") => `
    <figure class="einc-result-figure">
      <img src="../../assets/images/cases/einc/${file}.png" alt="${alt}">
      ${caption ? `<figcaption data-editable>${caption}</figcaption>` : ""}
    </figure>`;
  const originalFigure = (file, alt, caption, extra = "") => `
    <figure class="einc-original-figure ${extra}">
      <a href="../../assets/images/chapter-04-elements/${file}.png" target="_blank" rel="noopener noreferrer" title="Open the original figure at full resolution">
        <img src="../../assets/images/chapter-04-elements/${file}.png" alt="${alt}">
      </a>
      <figcaption data-editable>${caption} Click the image to see the original at full resolution.</figcaption>
    </figure>`;

  // The source figures are embedded in Chapt 4.pptx. Keep them as images, at
  // their original resolution, instead of recreating their content as HTML.
  revisions["10"] = {
    html: slide("Market-Based Sources of Sustainable Competitive Advantage", `
      ${originalFigure("slide-10-object-01", "Original table comparing brands, offerings, and relationships as sources of sustainable competitive advantage", "Original Chapt 4, slide 10.", "einc-source-table")}
      ${source("; original course figure")}
    `, "einc-original-slide")
  };
  revisions["14"] = {
    html: slide("Evolution of Approaches for Managing Sustainable Competitive Advantage", `
      ${originalFigure("slide-14-object-01", "Original diagram showing the evolution of relationships, brands, and offerings from the pre-industrial to services eras", "Original Chapt 4, slide 14.", "einc-source-evolution")}
      ${source("; original course figure")}
    `, "einc-original-slide")
  };

  revisions["einc-context"] = {
    html: slide("Case Workshop: Fighting Competitive Attack at Exteriors Inc.", `
      <div class="einc-context-grid">
        <div>
          <p class="einc-lead" data-editable>Exteriors Inc. (EINC), a US roofing-shingle manufacturer, faces lower-priced foreign rivals. In the historical case, its market share falls from <strong>76% in 2000</strong> to <strong>58% in 2014</strong>.</p>
          <p class="einc-question" data-editable><strong>Decision:</strong> Which product change is most likely to defend customer preference—and what must EINC learn before investing?</p>
        </div>
        <div class="einc-option-list">
          <section><span>01</span><div><strong data-editable>Sales</strong><p data-editable>Lower the price</p></div></section>
          <section><span>02</span><div><strong data-editable>R&amp;D</strong><p data-editable>Improve longevity and appearance</p></div></section>
          <section><span>03</span><div><strong data-editable>Market research</strong><p data-editable>Make installation faster</p></div></section>
        </div>
      </div>
      ${source()}
    `, "einc-context-slide")
  };

  revisions["einc-data"] = {
    html: slide("What Does the EINC Conjoint Dataset Measure?", `
      <div class="einc-stat-row">
        <section><strong>900</strong><span data-editable>product ratings</span></section>
        <section><strong>54</strong><span data-editable>distinct profiles</span></section>
        <section><strong>4</strong><span data-editable>tested attributes</span></section>
      </div>
      <div class="einc-attribute-grid">
        <section><h2 data-editable>Life expectancy</h2><p data-editable>Low, medium, or high resistance</p></section>
        <section><h2 data-editable>Installation speed</h2><p data-editable>1.5, 1.2, or 1 week</p></section>
        <section><h2 data-editable>Aesthetics</h2><p data-editable>Minimal or no imperfections</p></section>
        <section><h2 data-editable>Price</h2><p data-editable>Masked indices 10, 9, or 8</p></section>
      </div>
      <p class="einc-note" data-editable>Each row has a preference rating and seven attribute indicators. The supplied file has no respondent ID, so this workshop estimates <strong>overall</strong> preferences, not customer-level segments.</p>
      ${source()}
    `, "einc-data-slide")
  };

  revisions["einc-model"] = {
    html: slide("Estimate How Each Attribute Changes the Rating", `
      <div class="einc-model-grid">
        <div>
          <h2 data-editable>Intuition</h2>
          <p data-editable>Compare otherwise similar product profiles. Regression attributes the rating difference to changes in life expectancy, installation speed, appearance, and price.</p>
          <div class="einc-model-steps">
            <p data-editable><strong>1.</strong> Encode each non-reference level as a 0/1 indicator.</p>
            <p data-editable><strong>2.</strong> Regress the rating on those seven indicators.</p>
            <p data-editable><strong>3.</strong> Read each coefficient as a rating-point difference from its reference level, holding the others fixed.</p>
          </div>
        </div>
        <div>
          <h2 data-editable>Python in Jupyter or Colab</h2>
          <pre class="einc-code"><code data-editable>X = sm.add_constant(data[FEATURES])
y = data["Rating"]
fit = sm.OLS(y, X).fit()
fit.params</code></pre>
          <div class="einc-model-fit"><strong>R² = 0.943</strong><span data-editable>Fit for the supplied 900 ratings</span></div>
        </div>
      </div>
      ${source("; coefficient check against Table 4.6")}
    `, "einc-model-slide")
  };

  revisions["einc-utilities"] = {
    html: slide("Conjoint Results: Which Features Lift Preference?", `
      ${caseImage("partworths", "Chart redrawn from executed notebook results: partworth utilities for life expectancy, installation speed, aesthetics, and price index")}
      <div class="einc-inline-insights">
        <p data-editable><strong>+37.12</strong> points for 1-week versus 1.5-week installation.</p>
        <p data-editable><strong>+34.66</strong> for high versus low life expectancy.</p>
        <p data-editable><strong>+8.58</strong> for no versus minimal imperfections.</p>
      </div>
      <p class="einc-note" data-editable>All comparisons hold the other tested attributes fixed. A reference-level utility of zero is a coding choice, not zero customer value.</p>
      ${source()}
    `, "einc-utilities-slide")
  };

  revisions["einc-importance"] = {
    html: slide("What Matters Most Across the Tested Levels?", `
      <div class="einc-chart-split">
        ${caseImage("attribute-importance", "Chart redrawn from executed notebook results: installation 37.76 percent, life expectancy 35.26 percent, price 18.24 percent, aesthetics 8.73 percent")}
        <div class="einc-chart-copy">
          <h2 data-editable>Relative importance</h2>
          <p data-editable><strong>37.8%</strong> Installation speed</p>
          <p data-editable><strong>35.3%</strong> Life expectancy</p>
          <p data-editable><strong>18.2%</strong> Price index</p>
          <p data-editable><strong>8.7%</strong> Aesthetics</p>
        </div>
      </div>
      <p class="einc-note" data-editable>These percentages summarize the partworth range <em>within the levels tested</em>. They do not measure each attribute’s universal importance in the market.</p>
      ${source()}
    `, "einc-importance-slide")
  };

  revisions["einc-tradeoffs"] = {
    html: slide("How Should EINC Interpret the Price Results?", `
      <div class="einc-tradeoff-grid">
        <section><span data-editable>Price index 10 → 9</span><strong>+4.94</strong><p data-editable>predicted rating points</p></section>
        <section><span data-editable>Price index 9 → 8</span><strong>+13.00</strong><p data-editable>additional points</p></section>
        <section><span data-editable>1-week installation</span><strong>+37.12</strong><p data-editable>versus 1.5 weeks</p></section>
      </div>
      <div class="einc-tradeoff-explain">
        <p data-editable>The sales proposal raises preference when the tested price index falls. But faster installation produces a larger rating lift than either one-step price change in this model.</p>
        <p data-editable><strong>Important:</strong> The index is masked. It cannot be read as dollars or used to claim a precise willingness to pay. A preference gain also says nothing yet about margin or implementation cost.</p>
      </div>
      ${source()}
    `, "einc-tradeoff-slide")
  };

  revisions["einc-scenarios"] = {
    html: slide("Compare Illustrative Responses to the Attack", `
      ${caseImage("product-scenarios", "Chart redrawn from executed notebook results comparing predicted preference ratings for five illustrative EINC product concepts")}
      <div class="einc-scenario-row">
        <p data-editable><strong>Reference:</strong> 19.12</p>
        <p data-editable><strong>Lower price:</strong> 24.06</p>
        <p data-editable><strong>Longer life + aesthetics:</strong> 50.54</p>
        <p data-editable><strong>Faster installation:</strong> 56.24</p>
        <p data-editable><strong>Longer life + speed:</strong> 79.08</p>
      </div>
      <p class="einc-note" data-editable>These are model predictions for <em>illustrative profiles</em> sharing a common reference—not observed sales, market share, or profit.</p>
      ${source()}
    `, "einc-scenarios-slide")
  };

  revisions["einc-decision"] = {
    html: slide("Workshop Takeaways: Preference Is Only the First Test", `
      <div class="einc-takeaways">
        <section><span>01</span><div><h2 data-editable>Find a promising response</h2><p data-editable>Within the tested levels, faster installation and longer life have the largest positive partworths. Both merit concept testing.</p></div></section>
        <section><span>02</span><div><h2 data-editable>Check the economics</h2><p data-editable>Estimate engineering cost, installation savings, achievable price, margins, and competitor reaction before choosing an investment.</p></div></section>
        <section><span>03</span><div><h2 data-editable>Know what the data cannot say</h2><p data-editable>No respondent IDs means no individual preference estimates. The file is simulated; 19 ratings exceed the stated 1–100 scale. Test whether the pattern holds with real buyers.</p></div></section>
      </div>
      ${source()}
    `, "einc-decision-slide")
  };
})();
