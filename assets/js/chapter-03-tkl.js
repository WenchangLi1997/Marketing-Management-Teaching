(() => {
  "use strict";

  const revisions = window.chapter3Revisions;
  const slide = (title, body, extraClass = "") => `
    <article class="custom-layout tkl-workshop-slide ${extraClass}">
      <h1 class="custom-title" data-editable>${title}</h1>
      <div class="custom-body">${body}</div>
    </article>`;
  const note = text => `<p class="tkl-slide-note" data-editable>${text}</p>`;
  const agendaItems = [
    "Introduction",
    "Approaches for Managing Customer Dynamics",
    "Case Workshop",
    "Framework for Managing Customer Dynamics",
    "Takeaways"
  ];

  revisions["tkl-agenda-case"] = { html: slide("Agenda", `
    <div class="vertical-agenda dynamics-agenda week4-section-agenda">
      ${agendaItems.map((item, index) => `<section class="${index === 2 ? "active" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><div><h2 data-editable>${item}</h2></div></section>`).join("")}
    </div>`, "agenda-slide") };

  revisions["tkl-case"] = { html: slide("Case Workshop: Preempting Churn at TKL", `
    <p class="tkl-lead" data-editable>TKL distributes electrical components. Its market share fell from <strong>21% to 13%</strong> between 2010 and 2014, while customer churn rose from <strong>12% to 18%</strong>. Acquisition also slowed from 9% to 4%.</p>
    <div class="tkl-question-box"><strong data-editable>Management question</strong><p data-editable>How should TKL change its offer and customer management as buyers move from acquisition to expansion and retention?</p></div>
    <div class="tkl-three-steps"><section><b>01</b><span data-editable>Examine two customer stages</span></section><section><b>02</b><span data-editable>Fit a choice model for each stage</span></section><section><b>03</b><span data-editable>Translate results into decisions</span></section></div>
    ${note("Source: Palmatier and Sridhar, Marketing Strategy Based on First Principles and Data Analytics, Chapter 3, TKL case. Case data are simulated.")}
  `, "tkl-case-slide") };

  revisions["tkl-data"] = { html: slide("TKL: Two Stage-Specific Datasets", `
    <div class="tkl-two-columns"><section><h2 data-editable>Acquisition</h2><p data-editable>2,000 observations: 1,000 acquired and 1,000 not acquired.</p><p data-editable>The outcome is whether TKL won the prospective customer.</p></section><section><h2 data-editable>Expansion</h2><p data-editable>2,000 observations: 1,000 retained or expanding and 1,000 who dropped out about three years later.</p><p data-editable>This is a separate group, not a linked history of the acquisition rows.</p></section></div>
    <div class="tkl-variable-band"><h2 data-editable>Predictors in both models</h2><p data-editable>Price · Warranty · Delivery time · Sales support · Industry group · Firm size · Buying center</p></div>
    ${note("The 50/50 outcome split was created by the teaching sample. It is not TKL’s population acquisition or retention rate.")}
  `) };

  revisions["tkl-model"] = { html: slide("TKL: Model Each Customer Stage", `
    <div class="tkl-model-grid"><div><p data-editable>A logistic choice model estimates how the observed outcome varies with the offer and customer characteristics, holding the other recorded variables fixed.</p><ol><li data-editable>Read the Acquisition and Expansion sheets separately.</li><li data-editable>Fit the same predictors to each binary outcome.</li><li data-editable>Compare coefficient signs, uncertainty, and practical changes.</li></ol></div><pre><code>def fit_choice_model(frame, outcome):
    X = sm.add_constant(frame[FEATURES],
                        has_constant="add")
    y = frame[outcome]
    return sm.GLM(y, X,
        family=sm.families.Binomial()).fit()

acquisition_fit = fit_choice_model(
    acquisition, "Acquired")
expansion_fit = fit_choice_model(
    expansion, "Expansion")</code></pre></div>
    ${note("The notebook runs this specification once per sheet. Coefficients describe association in the sampled data; they are not causal effects.")}
  `, "tkl-code-slide") };

  revisions["tkl-acquisition"] = { html: slide("TKL: What Matters at Acquisition?", `
    <div class="tkl-results-layout"><table><thead><tr><th>Variable</th><th>Logit coefficient</th><th>p-value</th></tr></thead><tbody><tr><td>Price</td><td>−0.046</td><td>&lt; .001</td></tr><tr><td>Warranty</td><td>+0.047</td><td>&lt; .001</td></tr><tr><td>Delivery time</td><td>−0.002</td><td>.848</td></tr><tr><td>Sales support</td><td>+0.062</td><td>.006</td></tr></tbody></table><div><h2 data-editable>Interpretation</h2><p data-editable>Winning a new customer is associated with a lower price, longer warranty, and more sales support in this sample.</p><p data-editable>Delivery time has little estimated association at this stage after the other variables are included.</p><p data-editable>Industry and firm size also differ across acquired and non-acquired buyers.</p></div></div>
    ${note("Numbers reproduce the executed Python notebook, Acquisition model. A p-value describes sampling uncertainty under the model, not business impact.")}
  `) };

  revisions["tkl-expansion"] = { html: slide("TKL: What Matters After Acquisition?", `
    <div class="tkl-results-layout"><table><thead><tr><th>Variable</th><th>Logit coefficient</th><th>p-value</th></tr></thead><tbody><tr><td>Price</td><td>−0.004</td><td>.393</td></tr><tr><td>Warranty</td><td>+0.001</td><td>.694</td></tr><tr><td>Delivery time</td><td>−0.190</td><td>&lt; .001</td></tr><tr><td>Sales support</td><td>+0.069</td><td>.001</td></tr></tbody></table><div><h2 data-editable>Interpretation</h2><p data-editable>In the expansion sample, faster delivery and stronger sales support are associated with retention or expansion.</p><p data-editable>Price and warranty show little estimated association after adjustment.</p><p data-editable>Firm size and the buying-center measure also help distinguish outcomes.</p></div></div>
    ${note("Numbers reproduce the executed Python notebook, Expansion model. One unit of delivery time is one day, so compare changes on a meaningful scale.")}
  `) };

  revisions["tkl-comparison"] = { html: slide("TKL: The Same Lever Has Different Roles", `
    <div class="tkl-comparison-grid"><figure><img src="../../assets/images/cases/tkl/tkl-coefficient-plot.png" alt="Two coefficient plots comparing TKL acquisition and expansion models, with 95 percent confidence intervals"></figure><p data-editable>Price and warranty stand out at acquisition. Faster delivery and sales support matter more after acquisition. Red line = no estimated association.</p></div>
    ${note("Replotted from the executed TKL notebook. Coefficients use different units across variables, so raw lengths are not a direct ranking of business value.")}
  `, "tkl-plot-slide") };

  revisions["tkl-decisions"] = { html: slide("TKL: From Model Results to Decisions", `
    <div class="tkl-decision-grid"><div><h2 data-editable>Comparable changes</h2><table><thead><tr><th>Hypothetical change</th><th>Acquisition odds</th><th>Expansion odds</th></tr></thead><tbody><tr><td>Price: −10</td><td>×1.58</td><td>×1.04</td></tr><tr><td>Warranty: +10 days</td><td>×1.59</td><td>×1.01</td></tr><tr><td>Delivery: 2 days faster</td><td>×1.00</td><td>×1.46</td></tr><tr><td>Sales support: +2 staff</td><td>×1.13</td><td>×1.15</td></tr></tbody></table></div><div><h2 data-editable>Managerial response</h2><p data-editable>Use stage-specific messages and service design. Test whether improved delivery and support retain existing customers; assess whether acquisition incentives cover their costs.</p><p data-editable>Prioritize prospects within each stage, then validate scores on future data before deployment.</p></div></div>
    ${note("Odds multipliers are model scenarios, not treatment effects. The workbook lacks intervention costs and customer margins, so it cannot establish the profit-maximizing action.")}
  `) };

  revisions["50"] = { html: slide("Framework for Managing Customer Dynamics", `
    <figure class="tkl-framework-image"><img src="../../assets/images/chapter-03-elements/slide-50-framework.png" alt="Original Chapter 3 slide 50 framework linking customer, marketing-program, and lost-customer inputs to analyses and customer-dynamics outputs"></figure>
  `, "tkl-framework-slide") };

  revisions["61"] = { html: slide("Takeaways: All Customers Change", `
    <p class="tkl-lead" data-editable>Customer needs and behavior change across the relationship. These changes are both a challenge and an opportunity for a firm that can recognize them early.</p>
    <div class="tkl-takeaway-grid"><section><h2 data-editable>Individual level</h2><p data-editable>Life events, maturation, and learning reshape needs and preferences.</p></section><section><h2 data-editable>Product-market level</h2><p data-editable>The product lifecycle changes who buys and what they value.</p></section><section><h2 data-editable>Environmental level</h2><p data-editable>Technology, the economy, regulation, and culture can accelerate change.</p></section></div>
    ${note("These five sources accumulate. A single snapshot may miss where each customer is heading.")}
  `, "tkl-takeaway-slide") };

  revisions["tkl-takeaways-2"] = { html: slide("Takeaways: Analyze the Customer Journey", `
    <div class="tkl-takeaway-grid"><section><h2 data-editable>Lifecycle</h2><p data-editable>Use the typical relationship path as a starting point, while recognizing that average trajectories can hide important differences.</p></section><section><h2 data-editable>AER stages</h2><p data-editable>Acquisition, expansion, and retention call for different positioning, service, and resource choices.</p></section><section><h2 data-editable>Behavioral evidence</h2><p data-editable>Dynamic segmentation, lost-customer analysis, and choice models reveal changing needs and likely responses.</p></section></div>
    <div class="tkl-takeaway-callout" data-editable>TKL illustrates why one model or one offer should not automatically be carried across stages.</div>
  `, "tkl-takeaway-slide") };

  revisions["tkl-takeaways-3"] = { html: slide("Takeaways: Turn Evidence into Action", `
    <div class="tkl-action-flow"><section><span>INPUTS</span><p data-editable>Customer histories · Marketing programs · Lost-customer evidence</p></section><b>→</b><section><span>ANALYSIS</span><p data-editable>Customer lifetime value · Stage-specific models · Segment migration</p></section><b>→</b><section><span>OUTPUTS</span><p data-editable>Dynamic segments · AER positioning · Stage-specific actions</p></section></div>
    <p class="tkl-takeaway-closing" data-editable>Customer lifetime value keeps attention on long-run contribution. Compare the expected gain from an action with its cost, test the action, and update the decision as customers change.</p>
    ${note("Based on Chapter 3, original takeaways slides 58–61. The TKL teaching dataset alone does not contain the margins and intervention costs required for a full CLV calculation.")}
  `, "tkl-takeaway-slide") };
})();
