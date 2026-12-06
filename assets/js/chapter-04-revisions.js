(() => {
  "use strict";

  const slide = (title, body, extraClass = "") => `
    <article class="custom-layout ${extraClass}">
      <h1 class="custom-title" data-editable>${title}</h1>
      <div class="custom-body">${body}</div>
    </article>`;

  const source = text => `<p class="slide-source" data-editable>${text}</p>`;

  const week6AgendaItems = [
    ["Introduction", "Why competitive reactions make a durable advantage essential"],
    ["Approaches for Managing Sustainable Competitive Advantage", "Brand, offering, and relationship equity; marketing experiments"],
    ["Case Workshop", "Exteriors Inc.: conjoint analysis for a competitive response"]
  ];
  const week7AgendaItems = [
    ["Framework for Managing Sustainable Competitive Advantage", "Inputs, outputs, and the AER and BOR grids"],
    ["Case Workshop", "MobilMax: new product development with conjoint analysis"],
    ["AI Frontier", "Identifying market structure from social engagement"]
  ];
  const sectionAgenda = (items, active) => slide("Agenda", `
    <div class="vertical-agenda advantage-agenda">
      ${items.map(([title, description], index) => `<section class="${active === index + 1 ? "active" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><div><h2 data-editable>${title}</h2><p data-editable>${description}</p></div></section>`).join("")}
    </div>
  `, "agenda-slide");
  const openingAgenda = (week, items, headline) => `
    <article class="advantage-opening-agenda">
      <p class="advantage-agenda-kicker" data-editable>WEEK ${week} · AGENDA · THREE PARTS</p>
      <h1 data-editable>${headline}</h1>
      <div class="advantage-session-plan">
        ${items.map(([title, description], index) => `<section><span>${String(index + 1).padStart(2, "0")}</span><div><h2 data-editable>${title}</h2><p data-editable>${description}</p></div></section>`).join("")}
      </div>
    </article>`;
  const advantageCover = week => `
    <article class="advantage-week-cover">
      <p class="advantage-cover-kicker" data-editable>WEEK ${week} · MARKETING PRINCIPLE #3</p>
      <h1 data-editable>All Competitors React</h1>
      <p class="advantage-cover-subtitle" data-editable>MANAGING SUSTAINABLE COMPETITIVE ADVANTAGE</p>
      <svg class="advantage-reaction-symbol" viewBox="0 0 170 76" role="img" aria-label="Competing responses around a defensible advantage">
        <path d="M84 8 111 19v19c0 13-9 23-27 30-18-7-27-17-27-30V19Z" fill="#f7f9fb" stroke="#173f63" stroke-width="3"/>
        <path d="m72 38 9 9 18-20" fill="none" stroke="#c91f2c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M9 31h34m-8-8 8 8-8 8M161 48h-34m8-8-8 8 8 8" fill="none" stroke="#173f63" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <p class="advantage-cover-author" data-editable>Yixing Chen &nbsp;|&nbsp; Associate Professor of Marketing</p>
    </article>`;
  const workshopPlaceholder = slide("Case Workshop", `
    <div class="advantage-workshop-placeholder"><span data-editable>Case materials to be added</span></div>
  `, "advantage-workshop-slide");

  window.chapter4Revisions = {
    "week7-cover": {
      html: advantageCover(7),
      className: "advantage-week-cover-canvas",
      pageNumber: "1"
    },
    "1": {
      html: advantageCover(6),
      className: "advantage-week-cover-canvas",
      pageNumber: "1"
    },
    "2": { html: openingAgenda(6, week6AgendaItems, "From competitive reaction to a defensible position") },
    "12": {
      html: slide("Competitive Reaction: A Fundamental Assumption of Marketing Strategy", `
        <div class="competition-principle-layout">
          <p data-editable>Competitors can displace firms in many different ways:</p>
          <ul class="slide-list" data-editable>
            <li>Technical innovations can launch a disruptive offering.</li>
            <li>Rivals can exploit changes in customers’ desires and the environment.</li>
            <li>Entrepreneurs constantly seek better ways to solve a problem.</li>
            <li>“Me-too” competitors can improve an existing execution.</li>
          </ul>
          <p data-editable>Managers therefore need to anticipate reactions and build advantages that withstand competitive attacks.</p>
          <div class="competition-principle-statement"><span data-editable><strong>Marketing principle #3:</strong> all competitors react, so a firm must manage its sustainable competitive advantage.</span></div>
        </div>
      `, "competition-principle-slide")
    },
    "13": { html: sectionAgenda(week6AgendaItems, 2) },
    "week6-agenda-case": { html: sectionAgenda(week6AgendaItems, 3) },
    "week6-case-placeholder": { html: workshopPlaceholder },
    "week7-opening-agenda": { html: openingAgenda(7, week7AgendaItems, "From the SCA framework to new market structure") },
    "week7-agenda-case": { html: sectionAgenda(week7AgendaItems, 2) },
    "week7-case-placeholder": { html: workshopPlaceholder },

    "5": {
      html: slide("Example: Tesco (UK)", `
        <div class="sca-photo-case">
          <ul class="slide-list" data-editable>
            <li>At the time of the source case, Tesco was the world’s third-largest retailer and had expanded into markets including the United States.</li>
            <li>Its Fresh & Easy stores did not build a sustainable competitive advantage for US shoppers.</li>
            <li>The format emphasized large stores and broad assortments, while many customers preferred smaller stores with deeper assortments in selected categories.</li>
            <li>Tesco overestimated consumers’ preferences for local brands and exited the US market in 2013.</li>
          </ul>
          <figure><img src="../../assets/images/cases/tesco-fresh-easy.jpg" alt="Fresh & Easy store in California, Tesco’s former US grocery venture"><figcaption>Fresh & Easy, California. Photo: <a href="https://commons.wikimedia.org/wiki/File:Fresh%26easy_on_Hollywood.jpg" target="_blank" rel="noopener noreferrer">Tom Arthur / Wikimedia Commons</a>, CC BY-SA 2.0.</figcaption></figure>
        </div>
        ${source("Case narrative: Palmatier and Sridhar, Marketing Strategy Based on First Principles and Data Analytics, Chapter 4.")}
      `, "sca-photo-case-slide")
    },
    "8": {
      html: slide("Example: Starbucks (US)", `
        <div class="sca-photo-case">
          <ul class="slide-list" data-editable>
            <li>In the original case, Starbucks’ brand had strong emotional appeal and was valued at $5.4 billion.</li>
            <li>Distinctive drinks and store environments reinforced its offering equity.</li>
            <li>Regular customers could build relationships with local employees who remembered orders or greeted them by name.</li>
            <li>Brand, offering, and relationship equity worked together to support loyalty and make imitation difficult.</li>
            <li>Starbucks continued to innovate through tea products and mobile payment.</li>
          </ul>
          <figure><img src="../../assets/images/cases/starbucks-coffee-shop.png" alt="Starbucks Coffee retail storefront"><figcaption>Starbucks store. Photo: <a href="https://commons.wikimedia.org/wiki/File:Starbucks_Coffee_restaurant.png" target="_blank" rel="noopener noreferrer">TylerMascola / Wikimedia Commons</a>, CC0.</figcaption></figure>
        </div>
        ${source("Case narrative: Palmatier and Sridhar, Chapter 4. Brand valuation is historical, not a current estimate.")}
      `, "sca-photo-case-slide")
    },
    "9": {
      html: slide("Example: Maruti (India)", `
        <div class="sca-photo-case">
          <ul class="slide-list" data-editable>
            <li>Maruti Suzuki led India’s domestic automobile market for nearly 30 years, in part because restrictions limited entry by foreign firms.</li>
            <li>As the market liberalized, new competitors increased pressure on Maruti.</li>
            <li>The case asks whether a long-standing market leader can reinvent its offering for younger, more affluent customers.</li>
          </ul>
          <figure><img src="../../assets/images/cases/maruti-showroom.jpg" alt="Maruti Suzuki dealership in Salem, India"><figcaption>Maruti Suzuki showroom. Photo: <a href="https://commons.wikimedia.org/wiki/File:Maruti_showroom.JPG" target="_blank" rel="noopener noreferrer">Surya Prakash S. A. / Wikimedia Commons</a>, CC BY-SA 3.0.</figcaption></figure>
        </div>
        ${source("Case narrative: Palmatier and Sridhar, Chapter 4.")}
      `, "sca-photo-case-slide")
    },
    "10": {
      html: slide("Market-Based Sources of Sustainable Competitive Advantage", `
        <table class="sca-sources-table">
          <colgroup><col class="sca-col-source"><col class="sca-col-barrier"><col class="sca-col-market"><col class="sca-col-examples"></colgroup>
          <thead><tr><th data-editable>Source</th><th data-editable>Barriers to duplication</th><th data-editable>Where most effective</th><th data-editable>Examples</th></tr></thead>
          <tbody>
            <tr><th scope="row" data-editable>Brands</th><td data-editable>Brand images reside in consumers’ minds, making them hard to duplicate. Awareness supports habitual buying and identity benefits.</td><td data-editable>Large consumer markets: soft drinks, beer, fashion, automobiles</td><td data-editable>BMW<br>Anheuser-Busch</td></tr>
            <tr><th scope="row" data-editable>Offerings</th><td data-editable>Cost benefits, performance advantages, and access to distribution channels</td><td data-editable>Most markets; technology-based businesses such as software and electronics</td><td data-editable>Apple iPhone<br>Bose<br>Tesla</td></tr>
            <tr><th scope="row" data-editable>Relationships</th><td data-editable>Trust, commitment, and interpersonal reciprocal bonds are difficult to build or duplicate.</td><td data-editable>Business-to-business markets, services, and complex products such as test equipment, haircuts, and financial services</td><td data-editable>Edward Jones<br>Grainger</td></tr>
          </tbody>
        </table>
        ${source("Source: Palmatier and Sridhar, Chapter 4, original slide 10. Recreated as editable HTML for legibility.")}
      `, "sca-sources-slide")
    },
    "14": {
      html: slide("Evolution of Approaches for Managing Sustainable Competitive Advantage", `
        <div class="sca-evolution">
          <div class="sca-era-headings">
            <section><h2 data-editable>Pre-industrial age</h2><p data-editable>Personal relationships are the strongest barrier to competitive attacks.</p></section>
            <section><h2 data-editable>Industrial revolution</h2><p data-editable>Brands signal product quality to dispersed buyers.</p></section>
            <section><h2 data-editable>Technology revolution</h2><p data-editable>Offerings and innovation become key differentiators.</p></section>
            <section><h2 data-editable>Services revolution</h2><p data-editable>All three BOR sources matter; relationships grow in importance as services expand (85% of US GNP in the original slide).</p></section>
          </div>
          <div class="sca-era-bars" aria-label="Sources of sustainable competitive advantage across four eras">
            <div class="sca-bar relationships"><span data-editable>Relationships</span></div>
            <div class="sca-bar brands"><span data-editable>Brands</span></div>
            <div class="sca-bar offerings"><span data-editable>Offerings</span></div>
          </div>
          <h3 data-editable>Factors affecting the sources of advantage</h3>
          <div class="sca-era-factors">
            <section><p data-editable>Producers also marketed and retailed. Buyers and sellers were nearby. Cobblers, farmers, tailors, and Silk Road traders relied on direct relationships and trust.</p></section>
            <section><p data-editable>Mass production created scale; customers spread geographically and middlemen emerged. Firms used promotion and family brands such as Ferrari, J.C. Penney, and Gillette to signal quality.</p></section>
            <section><p data-editable>Products shifted toward digital and knowledge-based value. Rapid change raised the importance of innovation; Apple and Google surpassed Coca-Cola in the original brand-value example.</p></section>
            <section><p data-editable>Disintermediation removed some middlemen, while services grew. IBM moved toward business solutions; financial services expanded through firms such as HSBC and Wells Fargo.</p></section>
          </div>
        </div>
        ${source("Source: Palmatier and Sridhar, Chapter 4, original slide 14. Recreated as editable HTML for legibility.")}
      `, "sca-evolution-slide")
    },

    "24": {
      html: slide("Marketing Experiments", `
        <div class="experiment-overview">
          <div>
            <p class="lead" data-editable>Experiments isolate the causal effect of a marketing action by comparing outcomes for treated and untreated units.</p>
            <ul class="slide-list" data-editable>
              <li>Change one focal marketing input while holding the decision context stable.</li>
              <li>Assign comparable customers, stores, or markets to treatment and control conditions.</li>
              <li>Measure incremental customer or financial outcomes—not merely correlation.</li>
            </ul>
          </div>
          <div class="experiment-contrast">
            <section><strong data-editable>Treatment</strong><span data-editable>Marketing action</span><b data-editable>Outcome Y₁</b></section>
            <i>−</i>
            <section><strong data-editable>Control</strong><span data-editable>Business as usual</span><b data-editable>Outcome Y₀</b></section>
            <p data-editable>Incremental effect = Y₁ − Y₀</p>
          </div>
        </div>
      `, "experiment-slide")
    },
    "25": {
      html: slide("Three Requirements for a Causal Claim", `
        <div class="causal-requirements">
          <section><span>01</span><h2 data-editable>Covariation</h2><p data-editable>The marketing action and the outcome move together.</p></section>
          <section><span>02</span><h2 data-editable>Temporal order</h2><p data-editable>The treatment occurs before the measured response.</p></section>
          <section><span>03</span><h2 data-editable>Alternative causes ruled out</h2><p data-editable>Random assignment or a credible control condition makes the groups comparable.</p></section>
        </div>
        <p class="evidence-note" data-editable>Randomization is powerful because, on average, observed and unobserved differences are balanced before treatment.</p>
      `, "experiment-slide")
    },
    "26": {
      html: slide("Estimating the Treatment Effect", `
        <div class="treatment-estimate">
          <div class="effect-equation" data-editable>Outcomeᵢ = β₀ + β₁ Treatmentᵢ + εᵢ</div>
          <div class="coefficient-reading">
            <section><strong data-editable>β₀</strong><span data-editable>Expected outcome in the control condition</span></section>
            <section><strong data-editable>β₁</strong><span data-editable>Average incremental effect of the marketing treatment</span></section>
            <section><strong data-editable>εᵢ</strong><span data-editable>Unexplained individual or market-level variation</span></section>
          </div>
          <p class="evidence-note" data-editable>With repeated observations, analyze the change from before to after treatment and compare that change with the control group.</p>
        </div>
      `, "experiment-slide")
    },
    "27": {
      html: slide("Example: DFG Local TV Advertising Experiment", `
        <div class="dfg-design">
          <div class="dfg-story">
            <h2 data-editable>Decision problem</h2>
            <p data-editable>DFG, a floral-delivery firm, wants to know whether increasing local TV advertising produces incremental awareness and sales.</p>
            <h2 data-editable>Field design</h2>
            <ul class="slide-list" data-editable>
              <li>Randomly select 50 regional markets for a 10% increase in local TV spending.</li>
              <li>Keep 50 comparable regional markets at the existing spending level.</li>
              <li>Measure brand awareness, recall, and sales before and after the intervention.</li>
            </ul>
          </div>
          <div class="market-design">
            <section class="treated"><strong data-editable>50 markets</strong><span data-editable>+10% local TV</span></section>
            <section><strong data-editable>50 markets</strong><span data-editable>Business as usual</span></section>
            <p data-editable>Random assignment creates a credible counterfactual.</p>
          </div>
        </div>
      `, "experiment-slide")
    },
    "28": {
      html: slide("Experiment Results and the Managerial Decision", `
        <div class="experiment-results">
          <div class="result-metrics">
            <section><strong data-editable>+3.2%</strong><span data-editable>Brand awareness</span></section>
            <section><strong data-editable>+3.0%</strong><span data-editable>Brand recall</span></section>
            <section><strong data-editable>+1.5%</strong><span data-editable>Sales</span></section>
          </div>
          <div class="decision-test">
            <h2 data-editable>From statistical lift to business value</h2>
            <ol data-editable>
              <li>Translate the incremental sales lift into contribution profit.</li>
              <li>Compare incremental profit with the extra media cost.</li>
              <li>Scale only if the expected return exceeds the hurdle rate and the result travels to other markets.</li>
            </ol>
            <p class="evidence-note" data-editable>The experiment answers “Did the advertising cause lift?” The profit calculation answers “Should we invest?”</p>
          </div>
        </div>
      `, "experiment-slide")
    },

    "33": { html: sectionAgenda(week7AgendaItems, 1) },
    "44": { hidden: true },
    "49": { html: sectionAgenda(week7AgendaItems, 3) },
    "50": {
      html: slide("AI Frontier: Identifying Market Structure from Social Engagement", `
        <div class="ai-opening">
          <div>
            <p class="lead" data-editable>Traditional market maps begin with predefined categories. An embedding approach lets observed consumer engagement reveal which brands occupy nearby competitive positions—even across category boundaries.</p>
            <ul class="slide-list" data-editable>
              <li>Which brands attract overlapping audiences?</li>
              <li>Which rivals or complements sit outside the manager’s existing category definition?</li>
              <li>How does proximity change after a major strategic event?</li>
            </ul>
          </div>
          <div class="boundary-contrast">
            <section><strong data-editable>Category view</strong><span data-editable>Competitors are defined first</span></section>
            <b>→</b>
            <section class="accent"><strong data-editable>Embedding view</strong><span data-editable>Competitors emerge from behavior</span></section>
          </div>
        </div>
        ${source("Yang, Zhang, and Kannan (2021), Journal of Marketing, 86(4), 37–56.")}
      `, "ai-frontier-slide")
    },
    "51": {
      html: slide("Data: A Brand–User Engagement Network", `
        <div class="network-data">
          <div class="network-visual" aria-label="Editable brand-user network diagram">
            <span class="brand b1" data-editable>Brand A</span><span class="brand b2" data-editable>Brand B</span><span class="brand b3" data-editable>Brand C</span>
            <i class="edge e1"></i><i class="edge e2"></i><i class="edge e3"></i><i class="edge e4"></i><i class="edge e5"></i>
            <span class="user u1" data-editable>U1</span><span class="user u2" data-editable>U2</span><span class="user u3" data-editable>U3</span><span class="user u4" data-editable>U4</span>
          </div>
          <div class="network-facts">
            <section><strong data-editable>5,478</strong><span data-editable>brands</span></section>
            <section><strong data-editable>25</strong><span data-editable>categories</span></section>
            <section><strong data-editable>106.6M</strong><span data-editable>public engagement activities</span></section>
            <section><strong data-editable>26.0M</strong><span data-editable>unique users</span></section>
          </div>
        </div>
        <p class="evidence-note" data-editable>Facebook public fan-page engagement observed from January 2017 to January 2018; the study uses user identifiers and public engagement, not personal-profile content.</p>
        ${source("Source: Yang, Zhang, and Kannan (2021). Counts rounded from the published study.")}
      `, "ai-frontier-slide")
    },
    "52": {
      html: slide("Method: From Engagement to a Market Map", `
        <div class="embedding-pipeline">
          <section><span>01</span><h2 data-editable>Build network</h2><p data-editable>Represent brands and users as nodes connected by public engagement.</p></section>
          <b>→</b>
          <section><span>02</span><h2 data-editable>Learn embeddings</h2><p data-editable>A deep autoencoder compresses the sparse network into a 300-dimensional vector for each brand.</p></section>
          <b>→</b>
          <section><span>03</span><h2 data-editable>Measure proximity</h2><p data-editable>Cosine similarity reveals brands with comparable engagement neighborhoods.</p></section>
          <b>→</b>
          <section><span>04</span><h2 data-editable>Visualize structure</h2><p data-editable>t-SNE projects brand vectors into two dimensions for managerial interpretation.</p></section>
        </div>
        <div class="method-outputs"><span data-editable>Market boundaries</span><span data-editable>Proximal brands</span><span data-editable>Substitutes and complements</span><span data-editable>Change over time</span></div>
        ${source("Source: Yang, Zhang, and Kannan (2021). The 2D map is a visualization of the 300-dimensional representation.")}
      `, "ai-frontier-slide")
    },
    "53": {
      html: slide("What the Embedding Reveals", `
        <div class="market-map-layout">
          <div class="market-map" aria-label="Editable illustrative market structure map">
            <span class="zone z1" data-editable>Major airlines</span><span class="zone z2" data-editable>Low-cost airlines</span><span class="zone z3" data-editable>Travel information</span>
            <i class="dot d1"></i><i class="dot d2"></i><i class="dot d3"></i><i class="dot d4"></i><i class="dot d5"></i><i class="dot d6"></i>
            <span class="label l1" data-editable>United</span><span class="label l2" data-editable>Southwest</span><span class="label l3" data-editable>JetBlue</span><span class="label l4" data-editable>Frontier</span><span class="label l5" data-editable>Airfarewatchdog</span>
          </div>
          <div class="map-insights">
            <section><h2 data-editable>Within-category structure</h2><p data-editable>Southwest sits near JetBlue, Frontier, and Allegiant; United aligns more closely with major domestic and international carriers.</p></section>
            <section><h2 data-editable>Cross-category adjacency</h2><p data-editable>Airfarewatchdog appears near airlines even though a conventional industry taxonomy may place it elsewhere.</p></section>
            <section><h2 data-editable>Managerial interpretation</h2><p data-editable>Proximity indicates shared engagement neighborhoods—not automatically direct substitution or causality.</p></section>
          </div>
        </div>
        ${source("Illustrative editable map based on examples reported by Yang, Zhang, and Kannan (2021); positions are schematic, not the paper’s original coordinates.")}
      `, "ai-frontier-slide")
    },
    "54": {
      html: slide("Dynamic Market Structure: Two Strategic Events", `
        <div class="event-studies">
          <section>
            <h2 data-editable>Amazon acquires Whole Foods</h2>
            <div class="change-row positive"><span data-editable>Amazon ↔ Whole Foods</span><b data-editable>+0.202</b></div>
            <div class="change-row positive small"><span data-editable>Amazon ↔ Kroger</span><b data-editable>+0.165</b></div>
            <div class="change-row negative"><span data-editable>Amazon ↔ Lowe’s</span><b data-editable>−0.184</b></div>
            <p data-editable>The event draws Amazon closer to grocery brands and away from a home-improvement retailer in the learned representation.</p>
          </section>
          <section>
            <h2 data-editable>Tesla launches Model 3</h2>
            <div class="change-row negative"><span data-editable>Tesla ↔ Maserati</span><b data-editable>−0.209</b></div>
            <div class="position-shift"><span data-editable>Premium niche</span><b>→</b><span data-editable>Broader auto set</span></div>
            <p data-editable>Tesla moves closer to more mainstream brands such as Kia and Mazda after the mass-market launch.</p>
          </section>
        </div>
        <p class="evidence-note" data-editable>Event-study changes are descriptive shifts in embedding similarity. They do not, by themselves, establish a causal effect.</p>
        ${source("Source: Yang, Zhang, and Kannan (2021), reported similarity changes around the two events.")}
      `, "ai-frontier-slide")
    },
    "55": {
      html: slide("Managerial Value—and Important Limits", `
        <div class="ai-implications">
          <div>
            <h2 data-editable>Use the method to…</h2>
            <ul class="slide-list" data-editable>
              <li>scan for emerging competitors beyond predefined categories;</li>
              <li>track how launches, acquisitions, or campaigns shift brand neighborhoods;</li>
              <li>combine behavioral structure with customer surveys and search data.</li>
            </ul>
          </div>
          <div>
            <h2 data-editable>Interpret with care</h2>
            <ul class="slide-list" data-editable>
              <li>one platform may not represent the full market;</li>
              <li>platform demographics and algorithms shape observed engagement;</li>
              <li>similarity is descriptive and must be validated before strategic action;</li>
              <li>privacy and governance remain central.</li>
            </ul>
          </div>
        </div>
        <p class="closing-question" data-editable>What managerial decision would change if a newly proximal brand were treated as a competitor rather than an adjacent brand?</p>
        ${source("Source: Yang, Zhang, and Kannan (2021).")}
      `, "ai-frontier-slide")
    }
  };
})();
