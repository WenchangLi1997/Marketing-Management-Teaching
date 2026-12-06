(() => {
  "use strict";

  const revisions = window.chapter8Revisions;
  const base = "../../assets/images/cases/brt/";
  const source = `<p class="slide-source" data-editable>Source: Palmatier and Sridhar, <em>Marketing Strategy Based on First Principles and Data Analytics</em>, 2nd ed., Ch. 8; BRT teaching dataset and Week 8 Python notebook.</p>`;
  const slide = (title, body, extra = "") => `
    <article class="custom-layout brt-slide ${extra}">
      <h1 class="custom-title" data-editable>${title}</h1>
      <div class="custom-body">${body}${source}</div>
    </article>`;
  const figure = (name, alt) => `<figure class="brt-figure"><img src="${base}${name}.png" alt="${alt}"></figure>`;

  revisions["brt-case-intro"] = { html: slide("Case Workshop: Allocating Dollars at BRT Tribune", `
    <div class="brt-intro-grid">
      <div>
        <p class="lead" data-editable>BRT Tribune faces falling print advertising revenue. Its field sales force remains the main tool for selling advertising space.</p>
        <p data-editable>Management has traditionally divided investment using historical budgets and a percentage of sales. It wants to know whether the same total sales force budget could generate more revenue if the mix changed.</p>
        <div class="brt-decision" data-editable><strong>Decision question</strong><br>How much should BRT allocate to each of its four advertiser groups?</div>
      </div>
      <div class="brt-group-map">
        <div class="brt-map-head"><span></span><strong>NDM</strong><strong>Outside NDM</strong></div>
        <div><strong>Local advertisers</strong><span>Local NDM</span><span>Local ONDM</span></div>
        <div><strong>National advertisers</strong><span>National NDM</span><span>National ONDM</span></div>
        <p data-editable>NDM = newspaper designated market</p>
      </div>
    </div>
  `, "brt-intro-slide") };

  revisions["brt-case-data"] = { html: slide("Five Years of Monthly Revenue and Sales Force Investment", `
    <div class="brt-data-top">
      <section><strong>60</strong><span data-editable>monthly observations</span></section>
      <section><strong>1</strong><span data-editable>revenue outcome</span></section>
      <section><strong>4</strong><span data-editable>investment inputs</span></section>
      <section><strong>1</strong><span data-editable>time trend</span></section>
    </div>
    <div class="brt-chart-split">
      ${figure("revenue-fit", "Observed and fitted monthly advertising revenue across 60 months")}
      <div class="brt-chart-copy"><h2 data-editable>What is measured?</h2>
        <p data-editable><strong>Revenue:</strong> monthly advertising revenue.</p>
        <p data-editable><strong>Investment:</strong> monthly sales force spending for each advertiser group.</p>
        <p data-editable><strong>Trend:</strong> month count, which helps account for the decline in newspaper advertising.</p>
      </div>
    </div>
  `, "brt-data-slide") };

  revisions["brt-case-method"] = { html: slide("Estimate How Revenue Responds to Each Investment", `
    <div class="brt-method-grid">
      <div>
        <p data-editable>The response model relates log revenue to the log of each division’s investment, while controlling for the monthly trend.</p>
        <p class="brt-equation" data-editable>ln(Revenue) = β₀ + β₁ln(Local NDM) + β₂ln(Local ONDM)<br>+ β₃ln(National NDM) + β₄ln(National ONDM) + γTrend + ε</p>
        <p data-editable>Each β is an <strong>elasticity</strong>: the approximate percentage change in revenue associated with a 1% change in that division’s investment.</p>
      </div>
      <div><h2 data-editable>Notebook code</h2>
        <pre class="brt-code"><code data-editable>X = pd.concat([
    np.log(data[GROUPS]),
    data[["Trend"]]
], axis=1)
X = sm.add_constant(X)
model = sm.OLS(
    np.log(data["Revenue"]), X
).fit()</code></pre>
        <p class="brt-method-note" data-editable>This reproduces the supplied R model using the actual Excel column names.</p>
      </div>
    </div>
  `, "brt-method-slide") };

  revisions["brt-case-results"] = { html: slide("The Sales Response Differs Across the Four Groups", `
    <table class="brt-results-table">
      <thead><tr><th>Investment</th><th>Elasticity</th><th>Standard error</th><th>p-value</th></tr></thead>
      <tbody>
        <tr><th data-editable>Local NDM</th><td data-editable>0.342</td><td data-editable>0.021</td><td data-editable>&lt; .001</td></tr>
        <tr><th data-editable>Local ONDM</th><td data-editable>0.267</td><td data-editable>0.020</td><td data-editable>&lt; .001</td></tr>
        <tr><th data-editable>National NDM</th><td data-editable>0.148</td><td data-editable>0.019</td><td data-editable>&lt; .001</td></tr>
        <tr><th data-editable>National ONDM</th><td data-editable>0.125</td><td data-editable>0.021</td><td data-editable>&lt; .001</td></tr>
      </tbody>
    </table>
    <div class="brt-results-bottom"><p data-editable><strong>R² = 0.927.</strong> The trend coefficient is −0.00110, consistent with a downward monthly revenue trend after accounting for recorded investments.</p><p data-editable>All four estimated investment relationships are positive. Local groups have larger estimated percentage responses than national groups.</p></div>
  `, "brt-results-slide") };

  revisions["brt-case-allocation"] = { html: slide("Use the Elasticities to Reallocate a Fixed Budget", `
    <div class="brt-chart-split brt-allocation-layout">
      ${figure("allocation-shares", "Current and model-suggested percentage allocation across four sales force divisions")}
      <div class="brt-chart-copy">
        <h2 data-editable>Allocation rule</h2>
        <p class="brt-rule" data-editable>Suggested shareᵢ = βᵢ ÷ Σβ</p>
        <p data-editable>The mean monthly sales force budget is <strong>$224,217</strong>. Keep this total fixed, then divide it in proportion to the four positive elasticities.</p>
        <p data-editable>The result is close to the textbook’s rounded <strong>39% / 30% / 17% / 14%</strong> recommendation.</p>
      </div>
    </div>
  `, "brt-allocation-slide") };

  revisions["brt-case-scenario"] = { html: slide("What Does the Model Predict at the Same Budget?", `
    <div class="brt-scenario-grid">
      <div class="brt-scenario-card"><span data-editable>Current mean mix</span><strong data-editable>$2.407m</strong><small data-editable>predicted monthly revenue</small></div>
      <div class="brt-scenario-arrow" aria-hidden="true">→</div>
      <div class="brt-scenario-card accent"><span data-editable>Model-suggested mix</span><strong data-editable>$2.676m</strong><small data-editable>predicted monthly revenue</small></div>
    </div>
    <p class="brt-scenario-uplift" data-editable>Illustrative modeled increase: <strong>11.2%</strong>, with the same $224,217 monthly sales force budget.</p>
    <p class="brt-caution" data-editable>This is a model comparison at month 61, not an observed gain. The suggested allocation moves some divisions beyond investment levels seen in the data.</p>
  `, "brt-scenario-slide") };

  revisions["brt-case-sensitivity"] = { html: slide("Check the Recommendation Against Observed Spending", `
    <table class="brt-results-table brt-sensitivity-table">
      <thead><tr><th>Division</th><th>Current share</th><th>Unconstrained</th><th>Within historical range</th></tr></thead>
      <tbody>
        <tr><th data-editable>Local NDM</th><td data-editable>30.0%</td><td data-editable>38.7%</td><td data-editable>33.0%</td></tr>
        <tr><th data-editable>Local ONDM</th><td data-editable>16.0%</td><td data-editable>30.3%</td><td data-editable>17.4%</td></tr>
        <tr><th data-editable>National NDM</th><td data-editable>28.8%</td><td data-editable>16.8%</td><td data-editable>26.9%</td></tr>
        <tr><th data-editable>National ONDM</th><td data-editable>25.3%</td><td data-editable>14.2%</td><td data-editable>22.7%</td></tr>
      </tbody>
    </table>
    <div class="brt-sensitivity-bottom"><p data-editable>The unconstrained model predicts an <strong>11.2%</strong> increase. Restricting each division to its observed minimum and maximum lowers the modeled increase to <strong>3.3%</strong>.</p><p data-editable>The historical ranges are a sensitivity check, not a measure of what staffing changes are feasible.</p></div>
  `, "brt-sensitivity-slide") };

  revisions["brt-case-discussion"] = { html: slide("BRT Tribune: From Response Model to Decision", `
    <div class="brt-takeaway-grid">
      <section><span>01</span><h2 data-editable>Estimate</h2><p data-editable>The four sales force divisions have different estimated revenue elasticities. Local advertisers show the strongest responses in these data.</p></section>
      <section><span>02</span><h2 data-editable>Reallocate</h2><p data-editable>A fixed-budget model favors shifting investment from national toward local advertiser groups.</p></section>
      <section><span>03</span><h2 data-editable>Validate</h2><p data-editable>Check staffing constraints, contribution margins, delayed effects, and whether the response would hold outside historical spending ranges.</p></section>
    </div>
    <p class="brt-discussion" data-editable><strong>Discuss:</strong> Which allocation would you pilot first, and what would you measure before making the change permanent?</p>
  `, "brt-discussion-slide") };
})();
