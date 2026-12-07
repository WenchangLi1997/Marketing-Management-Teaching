(() => {
  "use strict";

  const revisions = window.chapter4Revisions;
  const slide = (title, body, extra = "") => `
    <article class="custom-layout mobilmax-slide ${extra}">
      <h1 class="custom-title" data-editable>${title}</h1>
      <div class="custom-body">${body}</div>
    </article>`;
  const source = (text = "Palmatier and Sridhar, Chapt 4; supplied MobilMax data and executed Python notebook") =>
    `<p class="slide-source" data-editable>Source: ${text}.</p>`;
  const figure = (src, alt, className = "") => `
    <figure class="mobilmax-figure ${className}"><img src="${src}" alt="${alt}"></figure>`;
  const pptImage = name => `../../assets/images/chapter-04-elements/${name}.png`;
  const resultImage = name => `../../assets/images/cases/mobilmax/${name}.png`;

  revisions["35"] = {
    html: slide("Framework for Managing Sustainable Competitive Advantage", `
      ${figure("../../assets/images/chapter-04-elements/slide-35-figure-fp.svg", "Chapt 4 slide 35 framework diagram: FP1 and FP2 inputs, sustainable competitive advantage processes, and SCA and BOR outputs", "mobilmax-framework-figure")}
      ${source("Chapt 4.pptx, slide 35; original figure cropped from the slide")}
    `, "mobilmax-source-figure-slide")
  };

  revisions["39"] = {
    html: slide("Process for Managing Sustainable Competitive Advantage", `
      <div class="mobilmax-three-steps">
        <section><span>01</span><div><h2 data-editable>AER Strategy Grid</h2><p data-editable>For each persona and stage, record the strategy most likely to work at that point in time.</p></div></section>
        <section><span>02</span><div><h2 data-editable>Key environmental trends</h2><p data-editable>Consider technology, regulation, and other long-term changes before investing in a durable advantage.</p></div></section>
        <section><span>03</span><div><h2 data-editable>BOR Equity Grid</h2><p data-editable>Specify marketing objectives, relative advantages, and sources of sustainability for brand, offering, and relationship strategies.</p></div></section>
      </div>
      ${source("Chapt 4.pptx, slide 39; wording condensed without changing the three-step sequence")}
    `, "mobilmax-three-point-slide")
  };

  revisions["40"] = {
    html: slide("Natural Sequence for Using Brands, Offerings, and Relationships", `
      <div class="mobilmax-three-steps">
        <section><span>01</span><div><h2 data-editable>Brand</h2><p data-editable>Begin with positioning objectives from FP#1 and FP#2: how should the firm be seen in the market and in customers’ minds?</p></div></section>
        <section><span>02</span><div><h2 data-editable>Offering</h2><p data-editable>Design products, services, innovation, and R&amp;D to support that brand position and solve customers’ problems.</p></div></section>
        <section><span>03</span><div><h2 data-editable>Relationship</h2><p data-editable>Deliver the promised experience through people and interactions that reinforce the firm’s value proposition.</p></div></section>
      </div>
      ${source("Chapt 4.pptx, slide 40; three original points edited for readability")}
    `, "mobilmax-three-point-slide")
  };

  revisions["41"] = {
    html: slide("Connections Between AER Strategy and BOR Equity Grids", `
      ${figure(pptImage("slide-41-user-framework"), "User-provided AER and BOR framework graphic with environmental trends", "mobilmax-connections-figure")}
      ${source("User-provided cropped figure from Chapt 4.pptx, slide 41")}
    `, "mobilmax-source-figure-slide")
  };

  revisions["42"] = {
    html: slide("AER Strategy Grid: Customer Heterogeneity and Dynamics", `
      <div class="mobilmax-grid-explain">
        ${figure(pptImage("slide-42-figure-crop"), "Original Chapt 4 slide 42 AER strategy grid with acquisition, expansion, and retention for three personas")}
        <div>
          <p data-editable>The output of FP#2 is a microanalysis of differences among customers and how they change over time.</p>
          <p data-editable>Enter those insights into the AER grid to identify high-impact strategies.</p>
          <p data-editable>Each cell names the most effective action for one persona at one AER stage.</p>
        </div>
      </div>
      ${source("Chapt 4.pptx, slide 42; original grid cropped from the left side")}
    `, "mobilmax-grid-slide")
  };

  revisions["43"] = {
    html: slide("BOR Equity Grid: Market-Based Sources of Advantage", `
      <div class="mobilmax-grid-explain">
        ${figure(pptImage("slide-43-figure-crop"), "Original Chapt 4 slide 43 BOR equity grid for brand, offering, and relationship strategies")}
        <div>
          <p data-editable>The BOR grid is the final step: a high-level summary of what each strategy should achieve.</p>
          <p data-editable>Use the AER grid and environmental trends to specify three things for each strategy:</p>
          <ul class="slide-list" data-editable><li>marketing objectives;</li><li>advantages relative to competitors;</li><li>sources that make the advantage sustainable.</li></ul>
        </div>
      </div>
      ${source("Chapt 4.pptx, slide 43; original grid cropped from the left side")}
    `, "mobilmax-grid-slide")
  };

  revisions["mobilmax-context"] = {
    html: slide("Case Workshop: New Product Development at MobilMax", `
      <div class="mobilmax-intro">
        <div>
          <p class="lead" data-editable>In the historical textbook case, MobilMax (MOIC) must design a new tablet after foreign rivals gain ground in India. Its reported tablet share falls from about <strong>75%</strong> to <strong>53%</strong> over two years.</p>
          <p class="mobilmax-question" data-editable><strong>Decision:</strong> Which product configuration should MOIC test to defend customer preference and its competitive advantage?</p>
        </div>
        <div class="mobilmax-proposals">
          <section><span>01</span><div><strong data-editable>Sales</strong><p data-editable>Reduce price</p></div></section>
          <section><span>02</span><div><strong data-editable>R&amp;D</strong><p data-editable>Improve battery life and reduce weight</p></div></section>
          <section><span>03</span><div><strong data-editable>Market research</strong><p data-editable>Change the exterior material</p></div></section>
        </div>
      </div>
      ${source("Palmatier and Sridhar, Marketing Strategy Based on First Principles and Data Analytics, 2nd ed., Ch. 4")}
    `, "mobilmax-context-slide")
  };

  revisions["mobilmax-data"] = {
    html: slide("MobilMax Conjoint Data: Five Attributes, Four Levels Each", `
      <div class="mobilmax-stat-row"><section><strong>1,500</strong><span data-editable>rating rows</span></section><section><strong>784</strong><span data-editable>distinct profiles</span></section><section><strong>5 × 4</strong><span data-editable>attributes × levels</span></section></div>
      <div class="mobilmax-attributes">
        <section><h2 data-editable>Price</h2><p data-editable>INR 5k, 8k, 10k, 12k</p></section>
        <section><h2 data-editable>Size</h2><p data-editable>7, 8, 9, 10 inches</p></section>
        <section><h2 data-editable>Weight</h2><p data-editable>0.5, 1, 1.5, 2 lb</p></section>
        <section><h2 data-editable>Battery</h2><p data-editable>4, 6, 8, 10 hours</p></section>
        <section><h2 data-editable>Material</h2><p data-editable>Ceramic, plastic, metal, silicon</p></section>
      </div>
      <p class="mobilmax-note" data-editable>The workbook has no respondent ID. We can estimate <strong>pooled</strong> preferences, but cannot recover individual-level partworths or customer segments from this file.</p>
      ${source()}
    `, "mobilmax-data-slide")
  };

  revisions["mobilmax-model"] = {
    html: slide("Conjoint Regression: From Product Ratings to Partworths", `
      <div class="mobilmax-model">
        <div><h2 data-editable>Core idea</h2><p data-editable>Compare product concepts that differ in tested attributes. The coefficient for one level estimates its rating change versus that attribute’s reference level, holding the others fixed.</p><p data-editable>The Python regression reproduces the supplied R specification and the book’s Table 4.11 to rounding precision.</p></div>
        <div><h2 data-editable>Python in Jupyter or Colab</h2><pre class="mobilmax-code"><code data-editable>X = sm.add_constant(data[FEATURES])
fit = sm.OLS(data["Rating"], X).fit()
fit.params</code></pre><div class="mobilmax-fit"><strong>R² = 0.9957</strong><span data-editable>1,500 supplied rating rows</span></div></div>
      </div>
      <p class="mobilmax-note" data-editable>Reference product: INR 12,000, 10 inches, 2 lb, 10-hour battery, silicon casing. The intercept is approximately 3.999 rating points.</p>
      ${source()}
    `, "mobilmax-model-slide")
  };

  revisions["mobilmax-partworths-1"] = {
    html: slide("Partworths: Price, Size, and Weight", `
      ${figure(resultImage("partworths-price-size-weight"), "Price, size, and weight partworths redrawn from the uploaded MobilMax notebook results", "mobilmax-partworth-figure")}
      <div class="mobilmax-insights"><p data-editable><strong>+1.275</strong> for INR 5k versus INR 12k.</p><p data-editable><strong>−0.102</strong> for 7 versus 10 inches.</p><p data-editable><strong>+0.042</strong> for 1 versus 2 lb.</p></div>
      ${source("Uploaded executed MobilMax notebook; chart redrawn from its coefficient results")}
    `, "mobilmax-partworth-slide")
  };

  revisions["mobilmax-partworths-2"] = {
    html: slide("Partworths: Battery Life and Material", `
      ${figure(resultImage("partworths-battery-material"), "Battery and material partworths redrawn from the uploaded MobilMax notebook results", "mobilmax-partworth-figure")}
      <div class="mobilmax-insights"><p data-editable><strong>−0.581</strong> for 4 versus 10 battery hours.</p><p data-editable><strong>−0.790</strong> for ceramic versus silicon.</p><p data-editable><strong>Zero</strong> marks each reference level, not zero absolute value.</p></div>
      ${source("Uploaded executed MobilMax notebook; chart redrawn from its coefficient results")}
    `, "mobilmax-partworth-slide")
  };

  revisions["mobilmax-importance"] = {
    html: slide("Relative Importance: Price Leads in the Tested Design", `
      <div class="mobilmax-result-split">
        ${figure(resultImage("importance"), "Attribute importance redrawn from executed MobilMax notebook results: price 43.04 percent, material 26.68 percent, battery 19.61 percent, weight 7.23 percent, size 3.44 percent")}
        <div class="mobilmax-result-copy"><h2 data-editable>Calculated from utility ranges</h2><p data-editable><strong>Price:</strong> 43.0%</p><p data-editable><strong>Material:</strong> 26.7%</p><p data-editable><strong>Battery:</strong> 19.6%</p><p data-editable><strong>Weight:</strong> 7.2%</p><p data-editable><strong>Size:</strong> 3.4%</p></div>
      </div>
      <p class="mobilmax-note" data-editable>The instructor note lists slightly different percentages, especially for size and weight. These values use the stated range formula and the supplied Excel data; importance depends on the levels tested.</p>
      ${source("Uploaded executed MobilMax notebook; supplied instructor solution note")}
    `, "mobilmax-importance-slide")
  };

  revisions["mobilmax-scenarios"] = {
    html: slide("Compare the Three Proposals on One Starting Product", `
      <div class="mobilmax-result-split mobilmax-scenario-split">
        ${figure(resultImage("scenarios"), "Scenario comparison redrawn from executed MobilMax notebook results for sales, R and D, market-research, and combined product proposals")}
        <div class="mobilmax-result-copy"><h2 data-editable>Predicted ratings</h2><p data-editable>Reference <strong>3.430</strong></p><p data-editable>Sales <strong>3.768</strong></p><p data-editable>R&amp;D <strong>3.839</strong></p><p data-editable>Material <strong>3.570</strong></p><p data-editable>Combined <strong>4.318</strong></p></div>
      </div>
      <p class="mobilmax-note" data-editable>The shared reference costs INR 12k and has an 8-inch screen, 1.5 lb weight, 6-hour battery, and plastic casing. These are model-predicted ratings, not sales or profits.</p>
      ${source("Uploaded executed MobilMax notebook; all proposals are illustrative tested-level changes")}
    `, "mobilmax-scenarios-slide")
  };

  revisions["mobilmax-decision"] = {
    html: slide("A High-Rated Tablet Is Not Automatically the Best Launch", `
      <div class="mobilmax-decision-grid">
        <div class="mobilmax-top-profile"><span data-editable>Highest fitted rating among 1,024 tested-level combinations</span><strong>5.316 / 7</strong><p data-editable>INR 5,000 · 10 inches · 1 lb · 10-hour battery · silicon</p></div>
        <div class="mobilmax-next-tests"><h2 data-editable>Before launching, MOIC needs to test…</h2><ul class="slide-list" data-editable><li>manufacturing cost and contribution margin;</li><li>real purchase response and competitor reaction;</li><li>whether the preference pattern holds in a fresh sample.</li></ul></div>
      </div>
      <p class="mobilmax-note" data-editable>The data contain stated ratings, not purchases or costs. The instructor note proposes an 8-inch design; the fitted model narrowly favors the 10-inch reference (by about 0.061 rating points).</p>
      ${source("Uploaded executed MobilMax notebook; Palmatier and Sridhar, Ch. 4; supplied instructor solution note")}
    `, "mobilmax-decision-slide")
  };

  revisions["week7-takeaways"] = {
    html: slide("Takeaways: Managing Sustainable Competitive Advantage", `
      <div class="mobilmax-takeaways">
        <section><span>01</span><div><h2 data-editable>All competitors react</h2><p data-editable>A durable advantage must matter to customers, outperform rivals, and be difficult to duplicate.</p></div></section>
        <section><span>02</span><div><h2 data-editable>Build on a clear position</h2><p data-editable>Use customer needs and dynamics from FP#1 and FP#2, then reinforce the position through brand, offering, and relationship strategies.</p></div></section>
        <section><span>03</span><div><h2 data-editable>Connect evidence to action</h2><p data-editable>Experiments can isolate causal effects; conjoint analysis can reveal product trade-offs. Evaluate costs and competitive responses before investing.</p></div></section>
        <section><span>04</span><div><h2 data-editable>Revisit the advantage</h2><p data-editable>Move from the AER grid and environmental trends to the BOR grid; define the firm’s advantage now and how it can endure.</p></div></section>
      </div>
      ${source("Chapt 4.pptx, slides 45–47; condensed into a closing summary")}
    `, "mobilmax-takeaways-slide")
  };
})();
