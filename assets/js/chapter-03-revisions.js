(() => {
  "use strict";

  const slide = (title, body, extraClass = "") => `
    <article class="custom-layout ${extraClass}">
      <h1 class="custom-title" data-editable>${title}</h1>
      <div class="custom-body">${body}</div>
    </article>`;

  const source = text => `<p class="slide-source" data-editable>${text}</p>`;

  const agendaItems = [
    "Introduction",
    "Approaches for Managing Customer Dynamics",
    "Case Workshop",
    "Framework for Managing Customer Dynamics",
    "Takeaways"
  ];
  const agenda = active => slide("Agenda", `
    <div class="vertical-agenda dynamics-agenda week4-section-agenda">
      ${agendaItems.map((item, index) => `<section class="${active === index + 1 ? "active" : ""}"><span>${String(index + 1).padStart(2, "0")}</span><div><h2 data-editable>${item}</h2></div></section>`).join("")}
    </div>
  `, "agenda-slide");

  window.chapter3Revisions = {
    "1": {
      html: `
        <article class="week4-cover">
          <p class="week4-cover-kicker" data-editable>WEEK 4 · First Principle #2</p>
          <h1 data-editable>All Customers Change</h1>
          <p class="week4-cover-subtitle" data-editable>MANAGING CUSTOMER DYNAMICS</p>
          <svg class="week4-change-symbol" viewBox="0 0 170 76" role="img" aria-label="Customer needs changing over time">
            <path d="M17 54H151" fill="none" stroke="#a8b4bd" stroke-width="2"/>
            <path d="M28 48C53 45 66 38 83 34S121 25 143 15" fill="none" stroke="#173f63" stroke-width="3" stroke-linecap="round"/>
            <circle cx="28" cy="48" r="7" fill="#fff" stroke="#173f63" stroke-width="3"/>
            <circle cx="83" cy="34" r="9" fill="#fff" stroke="#c91f2c" stroke-width="3"/>
            <circle cx="143" cy="15" r="11" fill="#fff" stroke="#173f63" stroke-width="3"/>
            <path d="m135 18 8-3-2 9" fill="none" stroke="#c91f2c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M17 59v5m67-5v5m67-5v5" stroke="#a8b4bd" stroke-width="2"/>
          </svg>
          <p class="week4-cover-author" data-editable>Yixing Chen &nbsp;|&nbsp; Associate Professor of Marketing</p>
        </article>`,
      className: "week4-cover-canvas",
      pageNumber: "1"
    },
    "2": {
      html: `
        <article class="week4-agenda-layout">
          <p class="week4-agenda-kicker" data-editable>AGENDA · 170-MINUTE PLAN, FLEXIBLE</p>
          <h1 data-editable>From changing needs to customer decisions</h1>
          <p class="week4-agenda-subtitle" data-editable>Introduction, approaches, a TKL case workshop, framework, and takeaways.</p>
          <div class="week4-session-plan">
            <section><time>00–25</time><div><h2 data-editable>INTRODUCTION</h2><p data-editable>Why and how customers change</p></div></section>
            <section><time>25–100</time><div><h2 data-editable>APPROACHES FOR MANAGING CUSTOMER DYNAMICS</h2><p data-editable>Lifecycle, dynamic segmentation, CLV, and choice models</p></div></section>
            <section><time>100–140</time><div><h2 data-editable>CASE WORKSHOP</h2><p data-editable>Acquisition and expansion choice models in the TKL case</p></div></section>
            <section><time>140–160</time><div><h2 data-editable>FRAMEWORK FOR MANAGING CUSTOMER DYNAMICS</h2><p data-editable>Connect inputs, analyses, and AER decisions</p></div></section>
            <section><time>160–170</time><div><h2 data-editable>TAKEAWAYS</h2><p data-editable>What to carry into the next principle</p></div></section>
          </div>
        </article>`,
      pageNumber: "2"
    },
    "5": {
      html: slide("Five Sources of Customer Dynamics", `
        <div class="dynamics-source-table combined-dynamics-sources">
          <div class="source-heading"><span>Dimension</span><span>Rate of change</span><span>Example</span></div>
          <section><h2 data-editable>Discrete life events<small>Individual level</small></h2><strong data-editable>Immediate</strong><p data-editable>Becoming a parent may change preferences for cars, travel, housing, and restaurants.</p></section>
          <section><h2 data-editable>Typical lifecycle or maturation<small>Individual level</small></h2><strong data-editable>Slow</strong><p data-editable>As people age, they may seek more comfort and health while becoming less willing to switch.</p></section>
          <section><h2 data-editable>Product learning effects<small>Individual level</small></h2><strong data-editable>Medium</strong><p data-editable>Experience can increase demand for specialized features or make customers more price sensitive.</p></section>
          <section><h2 data-editable>Product lifecycle<small>Product market level</small></h2><strong data-editable>Medium</strong><p data-editable>Early buyers may value novelty and performance. Later buyers may focus more on price, reliability, and compatibility.</p></section>
          <section><h2 data-editable>Economy, government, industry, and culture<small>Environmental level</small></h2><strong data-editable>Slow to immediate</strong><p data-editable>Regulation, inflation, technology, or a cultural shift can rapidly change what customers value and how they buy.</p></section>
        </div>
      `)
    },
    "6": { hidden: true },
    "7": {
      html: slide("Customer Dynamics: A Fundamental Assumption of Marketing Strategy", `
        <div class="dynamics-principle-layout">
          <ul class="slide-list dynamics-principle-list" data-editable>
            <li>Thus, customer dynamics are a fundamental “problem” that all firms must address when developing an effective marketing strategy.</li>
            <li>Customers change; failure to understand and address these dynamics will lead to poor business performance.</li>
          </ul>
          <div class="dynamics-principle"><span data-editable><strong>First Principle #2:</strong> all customers change and an effective marketing strategy must manage customer dynamics.</span></div>
        </div>
      `, "dynamics-principle-slide")
    },
    "8": {
      html: slide("Example: Nike vs. HOKA", `
        <div class="nike-hoka-layout">
          <div class="brand-visual nike-visual"><img src="../../assets/images/cases/nike-pegasus-41.jpg" alt="Nike Pegasus 41 running shoe"><div><strong data-editable>NIKE, Inc.</strong><span data-editable>FY2025 revenue</span><b data-editable>−10%</b></div></div>
          <div class="brand-visual hoka-visual"><img src="../../assets/images/cases/hoka-japan-store.jpg" alt="HOKA running shoes in a specialty store"><div><strong data-editable>HOKA</strong><span data-editable>FY2025 brand net sales</span><b data-editable>+23.6%</b></div></div>
          <div class="case-narrative">
            <ul class="slide-list" data-editable>
              <li>Some runners increasingly seek cushioning, specialized performance, comfort, and distinctive design.</li>
              <li>Nike faced product and channel execution challenges as the running market became more specialized.</li>
              <li>HOKA built a clear position around enhanced cushioning, stability, and specialty running.</li>
            </ul>
            <p class="discussion-question" data-editable>How should an incumbent respond when customer preferences fragment faster than its product portfolio and channels?</p>
          </div>
        </div>
        ${source("Sources: NIKE FY2025 full-year results; Deckers FY2025 results and Form 10-K. The revenue comparison does not establish that preference changes caused Nike’s decline.")}
      `, "case-slide nike-hoka-slide")
    },
    "9": { html: agenda(2) },
    "15": {
      html: slide("Example: Funai (Japan)", `
        <div class="funai-case-layout">
          <ul class="slide-list funai-case-copy" data-editable>
            <li>The VCR was developed in the 1950s. At its peak in the 1980s, more than 10 million VCR units were in use in the United States.</li>
            <li>Households later shifted to DVDs and then streaming services.</li>
            <li>Funai struggled as demand for VCRs declined. In 2016, it stopped production, citing weak sales and difficulty obtaining parts.</li>
            <li>Changing customer preferences and new products ended Funai’s VCR production.</li>
          </ul>
          <figure class="funai-product-photo">
            <a href="https://commons.wikimedia.org/wiki/File:Funai_VHS_Video_recorder_2000s_1.jpg" target="_blank" rel="noopener noreferrer"><img src="../../assets/images/cases/funai-vhs-recorder.jpg" alt="Funai VHS video recorder from the early 2000s"></a>
            <figcaption>Funai VHS recorder. Photo: <a href="https://commons.wikimedia.org/wiki/File:Funai_VHS_Video_recorder_2000s_1.jpg" target="_blank" rel="noopener noreferrer">Digitalsignal / Wikimedia Commons</a>, CC BY-SA 3.0.</figcaption>
          </figure>
        </div>
      `, "funai-case-slide")
    },
    "hotel-aer-example": {
      html: slide("Dynamic Segmentation: Hotel Example", `
        <figure class="hotel-aer-figure">
          <a href="../../assets/images/chapter-03-elements/hotel-dynamic-segmentation-user.png" target="_blank" rel="noopener noreferrer"><img src="../../assets/images/chapter-03-elements/hotel-dynamic-segmentation-user.png" alt="Hotel customer segments across acquisition, expansion, and retention, with migration paths and triggers"></a>
        </figure>
      `, "hotel-aer-slide")
    },
    "18": {
      html: slide("Hidden Markov Models and Dynamic Segmentation", `
        <div class="hmm-intuition">
          <div><p class="lead" data-editable>A customer’s relationship with a firm can occupy an unobserved state that changes over time. Purchases, engagement, and marketing responses provide signals about that state.</p><ul class="slide-list" data-editable><li>Customers in the same state display similar behavior.</li><li>Each customer has a probability of moving to another state.</li><li>Marketing actions may influence those transition probabilities.</li></ul></div>
          <div class="state-flow"><span data-editable>Observed behavior</span><i>→</i><span data-editable>Hidden relationship state</span><i>→</i><span data-editable>Next-period behavior</span></div>
        </div>
      `)
    },
    "19": {
      html: slide("B2B Relationship Case", `
        <div class="hmm-case">
          <div><h2 data-editable>Business problem</h2><p data-editable>A supplier wants to understand why apparently stable customers strengthen, weaken, or damage their relationships over time.</p><h2 data-editable>Longitudinal data</h2><p data-editable>346 B2B customers observed over six years, including trust, commitment, dependence, relational norms, cooperation, and profit.</p></div>
          <div class="research-question"><h2 data-editable>Analytical questions</h2><ul class="slide-list" data-editable><li>Which hidden relationship states exist?</li><li>How do customers migrate among them?</li><li>Which actions encourage favorable migration?</li></ul></div>
        </div>
      `)
    },
    "20": {
      html: slide("Hidden Markov Model Workflow", `
        <div class="hmm-workflow">
          <section><span>1</span><h2 data-editable>Organize panel data</h2><p data-editable>Build a customer-by-period record of behavior, outcomes, and marketing actions.</p></section>
          <section><span>2</span><h2 data-editable>Estimate hidden states</h2><p data-editable>Compare solutions with different numbers of states and interpret the behavioral profile of each state.</p></section>
          <section><span>3</span><h2 data-editable>Estimate migration</h2><p data-editable>Calculate initial and transition probabilities for moving from one state to another.</p></section>
          <section><span>4</span><h2 data-editable>Connect actions to change</h2><p data-editable>Test whether marketing activity changes the probability of favorable or unfavorable transitions.</p></section>
        </div>
      `)
    },
    "21": {
      html: slide("What the Hidden Markov Model Estimates", `
        <ol class="hmm-outputs" data-editable>
          <li><strong>Number of states</strong><span>How many distinct relationship patterns the data support</span></li>
          <li><strong>Initial state probabilities</strong><span>Where a customer is likely to begin</span></li>
          <li><strong>Transition probabilities</strong><span>How likely customers are to move between states</span></li>
          <li><strong>Behavior within each state</strong><span>The expected purchases, engagement, or outcomes conditional on state</span></li>
          <li><strong>Marketing effects</strong><span>How firm actions change the likelihood of migration</span></li>
        </ol>
      `)
    },
    "22": {
      html: slide("Results: Four Relationship States", `
        <div class="relationship-states">
          <section><h2 data-editable>Transactional</h2><p data-editable>Low trust, commitment, dependence, and relational norms.</p></section>
          <section><h2 data-editable>Transitional</h2><p data-editable>A short-lived bridge as customers explore a stronger relationship.</p></section>
          <section><h2 data-editable>Communal</h2><p data-editable>High trust and commitment, strong cooperation, and the highest profit.</p></section>
          <section><h2 data-editable>Damaged</h2><p data-editable>Low trust and cooperation, but customer dependence can remain high.</p></section>
        </div>
      `)
    },
    "23": {
      html: slide("Results: Relationship States and Migration Paths", `
        <div class="migration-result"><img src="../../assets/images/chapter-03-elements/slide-23-object-00.png" alt="Relationship states and migration paths"><div><h2 data-editable>What the paths reveal</h2><ul class="slide-list" data-editable><li>Customers can move in either direction between strong and weak relationships.</li><li>Positive migration often passes briefly through the transitional state.</li><li>Dependence alone does not prevent a relationship from becoming damaged.</li></ul></div></div>
      `, "image-analysis-slide")
    },
    "24": {
      html: slide("Insights from the B2B Hidden Markov Model", `
        <div class="insight-layout">
          <ul class="slide-list" data-editable>
            <li>A state describes behavior at one point in a relationship. It does not permanently label the customer.</li>
            <li>Migration probabilities make customer dynamics measurable rather than anecdotal.</li>
            <li>Brief transitional states can provide an early window for relationship building.</li>
            <li>High dependence may coexist with low trust, so retained revenue can hide relationship risk.</li>
          </ul>
          <p class="discussion-question" data-editable>Which customer signals would tell a manager that a relationship is moving toward a communal or damaged state?</p>
        </div>
      `)
    },
    "26": {
      html: slide("CLV Approach: Australia and New Zealand CMO Survey", `
        <ul class="slide-list clv-survey-points" data-editable>
          <li>A survey asked 255 CMOs and marketing directors in Australia and New Zealand about their use of customer lifetime value.</li>
          <li>Respondents who always measured each customer’s lifetime value reported an average 16% annual increase in their marketing budget, versus 0% among those who did not measure it.</li>
          <li>About 75% of respondents reported some level of CLV activity within their organization.</li>
        </ul>
      `, "clv-survey-slide")
    },
    "27": {
      html: slide("CLV Accounts for Varying Profits Across Customers", `
        <ul class="slide-list original-clv-points" data-editable>
          <li>Beyond the 80/20 rule, firms can earn 150% of their profits from 30% of their customers.</li>
          <li>CLV captures these differences among existing customers, helping firms acquire, expand, and retain their most valuable customers.</li>
        </ul>
        <figure class="profit-distribution-figure">
          <svg viewBox="0 0 820 260" role="img" aria-label="Distribution of customer profitability, from heavy losses through breakeven to highly profitable customers">
            <defs><marker id="profit-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#182f45"/></marker></defs>
            <path d="M72 213 C175 212 223 198 274 146 C322 98 352 34 414 30 C476 34 506 98 554 146 C605 198 653 212 755 213" fill="none" stroke="#182f45" stroke-width="2"/>
            <path d="M72 213 H755 M72 213 V72" fill="none" stroke="#182f45" stroke-width="1.5" marker-end="url(#profit-arrow)"/>
            <path d="M337 213 V91 M414 213 V30 M491 213 V91" fill="none" stroke="#71808a" stroke-width="1.2"/>
            <text x="72" y="34" font-size="19">Number of customers</text>
            <text x="169" y="119" font-size="17" text-anchor="middle">Heavy losses</text>
            <path d="M208 125 L252 180" fill="none" stroke="#182f45" stroke-width="1.4" marker-end="url(#profit-arrow)"/>
            <text x="372" y="120" font-size="15" text-anchor="middle">Modestly</text><text x="372" y="139" font-size="15" text-anchor="middle">unprofitable</text>
            <text x="453" y="120" font-size="15" text-anchor="middle">Modestly</text><text x="453" y="139" font-size="15" text-anchor="middle">profitable</text>
            <text x="648" y="119" font-size="17" text-anchor="middle">Highly profitable</text>
            <path d="M608 125 L564 180" fill="none" stroke="#182f45" stroke-width="1.4" marker-end="url(#profit-arrow)"/>
            <text x="414" y="237" font-size="16" text-anchor="middle">Breakeven</text>
            <text x="414" y="256" font-size="16" text-anchor="middle">Range of customer profitability →</text>
          </svg>
          <figcaption data-editable>Figure adapted from <em>The Right Customers: Acquisition, Retention, and Development</em> (HBR Press), as shown in Chapt 3, slide 27.</figcaption>
        </figure>
      `, "original-clv-slide")
    },
    "28": {
      html: slide("CLV Accounts for Time-Varying Profits", `
        <div class="clv-time-layout">
          <figure class="clv-original-table">
            <img src="../../assets/images/chapter-03-elements/slide-28-highlighted-table.png" alt="Profit per customer by relationship year in four industries, with the original red and green highlights from Chapt 3, slide 28">
            <figcaption data-editable>Source: <em>The Right Customers: Acquisition, Retention, and Development</em> (HBR Press), reproduced from Chapt 3, slide 28.</figcaption>
          </figure>
          <ul class="slide-list original-clv-points" data-editable>
            <li>On average, annual earnings may rise over a customer’s life through cross-selling and up-selling.</li>
            <li>Some customers are also more costly to acquire or retain because of lower prices or higher service needs.</li>
          </ul>
        </div>
      `, "original-clv-slide")
    },
    "29": {
      html: slide("Customer Lifetime Value (CLV) Analysis", `
        <div class="clv-text-slide">
          <ul class="slide-list original-clv-points" data-editable>
            <li>Start with the cash flow each customer or customer group generates: sales minus costs.</li>
            <li>Calculate CLV by discounting each period’s net cash flow to its value today.</li>
          </ul>
          <figure class="clv-formula-figure">
            <svg viewBox="0 0 620 112" role="img" aria-label="CLV for customer i equals the sum from period zero to T of cash flow for customer i at time t divided by one plus the discount rate to the power t">
              <text x="20" y="74" font-size="48" font-style="italic">CLVᵢ =</text>
              <text x="205" y="81" font-size="72">∑</text><text x="264" y="27" font-size="23" font-style="italic">T</text><text x="246" y="107" font-size="22" font-style="italic">t = 0</text>
              <text x="378" y="48" font-size="39" font-style="italic" text-anchor="middle">CFᵢ,ₜ</text>
              <path d="M302 58 H454" stroke="#182f45" stroke-width="2"/>
              <text x="378" y="98" font-size="37" font-style="italic" text-anchor="middle">(1 + d)ᵗ</text>
            </svg>
          </figure>
          <p class="clv-where" data-editable><strong>Where:</strong> CFᵢ,ₜ is customer i’s net cash flow at time t; T is the analysis horizon; d is the discount rate.</p>
          <ul class="slide-list original-clv-points clv-conclusion" data-editable>
            <li>CLV is the value added by one customer to the company.</li>
            <li>This is customer-centric accounting: the firm’s value reflects the CLV of all its customers.</li>
          </ul>
        </div>
      `, "original-clv-slide")
    },
    "30": {
      html: slide("Simplified Customer Lifetime Value Analysis", `
        <div class="clv-text-slide simplified-clv-slide">
          <ul class="slide-list original-clv-points" data-editable>
            <li>With an indefinite horizon and stable contribution margin, marketing cost, and retention, CLV reduces to five inputs.</li>
          </ul>
          <figure class="clv-formula-figure compact">
            <svg viewBox="0 0 650 112" role="img" aria-label="Simplified CLV for customer i equals annual margin minus annual marketing cost divided by one minus retention rate plus discount rate, minus acquisition cost">
              <text x="15" y="76" font-size="47" font-style="italic">CLVᵢ =</text>
              <text x="338" y="48" font-size="42" font-style="italic" text-anchor="middle">Mᵢ − Cᵢ</text>
              <path d="M237 58 H437" stroke="#182f45" stroke-width="2"/>
              <text x="338" y="101" font-size="37" font-style="italic" text-anchor="middle">1 − rᵢ + d</text>
              <text x="470" y="76" font-size="43" font-style="italic">− Aᵢ</text>
            </svg>
          </figure>
          <div class="clv-variable-list" data-editable>
            <p><strong>Mᵢ</strong> = annual margin (sales × margin rate)</p><p><strong>Cᵢ</strong> = annual marketing cost</p>
            <p><strong>rᵢ</strong> = retention rate</p><p><strong>d</strong> = discount rate</p><p><strong>Aᵢ</strong> = acquisition cost</p>
          </div>
          <p class="clv-assumption" data-editable>The simplification is useful for teaching intuition; check whether its constant-rate assumptions fit the business before using it for decisions.</p>
        </div>
      `, "original-clv-slide")
    },
    "31": {
      html: slide("Customer Lifetime Value: Purpose and Use", `
        <div class="method-summary"><section><h2 data-editable>Description</h2><p data-editable>CLV converts expected future customer profit into a present value at the customer or cohort level.</p></section><section><h2 data-editable>When to use it</h2><ul class="slide-list" data-editable><li>Identify customers worth acquiring, expanding, or retaining.</li><li>Compare marketing investments with expected customer value.</li><li>Support customer-centered resource allocation.</li></ul></section><section class="wide"><h2 data-editable>How it works</h2><p data-editable>Estimate the relationship horizon, forecast net cash flows, discount future values, and subtract acquisition cost.</p></section></div>
      `)
    },
    "32": {
      html: slide("Interpreting the Simplified CLV Formula", `
        <div class="formula-interpretation"><div class="formula large" data-editable>CLVᵢ = (Mᵢ − Cᵢ) / (1 − rᵢ + d) − Aᵢ</div><div class="sensitivity-row"><section><strong data-editable>Higher margin</strong><span data-editable>raises CLV</span></section><section><strong data-editable>Higher retention</strong><span data-editable>raises the expected relationship value</span></section><section><strong data-editable>Higher discount rate</strong><span data-editable>reduces the value of future cash flows</span></section><section><strong data-editable>Higher acquisition cost</strong><span data-editable>reduces CLV directly</span></section></div></div>
      `)
    },
    "33": {
      html: slide("CLV Example: The Brett Family", `
        <div class="clv-example"><div><h2 data-editable>Inputs</h2><table><tbody><tr><th>Annual margin</th><td data-editable>$100</td></tr><tr><th>Annual marketing cost</th><td data-editable>$10</td></tr><tr><th>Retention rate</th><td data-editable>65%</td></tr><tr><th>Discount rate</th><td data-editable>5%</td></tr><tr><th>Acquisition cost</th><td data-editable>$65</td></tr></tbody></table></div><div class="calculation"><h2 data-editable>Calculation</h2><p data-editable>($100 − $10) / (1 − 0.65 + 0.05) − $65</p><strong data-editable>CLV = $160</strong><span data-editable>The positive value supports acquisition, subject to uncertainty and comparison with alternative customers.</span></div></div>
      `)
    },
    "34": {
      html: slide("Example: RBC (Canada)", `
        <div class="rbc-clv-example">
          <p class="lead" data-editable>Royal Bank of Canada identified medical students as customers with high potential lifetime value.</p>
          <ul class="slide-list" data-editable>
            <li>RBC began serving their needs early in their careers with credit cards, student loans, and loans for setting up a medical practice.</li>
            <li>In the first year, RBC’s market share in this segment rose from 2% to 18%.</li>
            <li>Average sales to these customers were four times higher than for average customers, and the relationships were highly loyal.</li>
          </ul>
          <p class="discussion-question" data-editable>How does looking ahead to future customer value change an acquisition decision?</p>
        </div>
      `, "rbc-clv-slide")
    },
    "blue-apron-clv-2017": {
      html: slide("Example: Blue Apron — When Customer Growth Destroys Value", `
        <div class="blueapron-2017">
          <div class="blueapron-background">
            <strong data-editable>BACKGROUND</strong>
            <p data-editable>Blue Apron, a meal-kit delivery company, grew customers and revenue rapidly before its 2017 IPO. Daniel McCarthy used public disclosures to model the customer economics beneath that growth.</p>
          </div>
          <h2 class="blueapron-kpi-heading" data-editable>Key Findings</h2>
          <div class="blueapron-kpis" aria-label="McCarthy’s 2017 model estimates">
            <section><strong data-editable>72%</strong><span data-editable>Estimated churn within six months</span></section>
            <section><strong data-editable>$147</strong><span data-editable>Estimated customer acquisition cost, Q1 2017</span></section>
            <section><strong data-editable>~70%</strong><span data-editable>Recent new customers estimated not to break even</span></section>
          </div>
          <p class="blueapron-estimate-note" data-editable>McCarthy’s model estimates from 2017 public disclosures; these are not Blue Apron’s current operating results.</p>
          <div class="blueapron-lower">
            <section class="blueapron-insights">
              <h2 data-editable>Managerial Insights</h2>
              <ul data-editable>
                <li>Fast acquisition can raise revenue without creating long-term customer value.</li>
                <li>High churn creates an “acquisition treadmill”: firms must keep paying to replace lost customers.</li>
                <li>Optimize customer lifetime value, not acquisition volume alone.</li>
              </ul>
            </section>
            <section class="blueapron-decision">
              <div class="blueapron-takeaway"><strong data-editable>KEY TAKEAWAY</strong><p data-editable>Growth creates value only when lifetime profit justifies acquisition cost.</p></div>
              <div class="blueapron-question"><strong data-editable>DISCUSS</strong><p data-editable>Acquire more customers or improve retention? What additional evidence would decide?</p></div>
            </section>
          </div>
          <p class="blueapron-citation">McCarthy, D. (2017). <a href="https://medium.com/@danielmc999/a-detailed-look-at-blue-aprons-challenging-unit-economics-81349ca2cb12" target="_blank" rel="noopener noreferrer" contenteditable="false"><em>A Detailed Look at Blue Apron’s Challenging Unit Economics</em> ↗</a></p>
        </div>
      `, "blueapron-2017-slide")
    },
    "35": {
      html: slide("Generalizations on AER Strategies from CLV Analysis", `
        <ul class="slide-list aer-clv-generalizations" data-editable>
          <li>The AER strategy that maximizes CLV does not necessarily maximize either the acquisition rate or the retention rate.</li>
          <li>Investments in customer acquisition and retention have diminishing marginal returns.</li>
          <li>Underspending on acquisition and retention can reduce CLV more than overspending.</li>
          <li>Misallocating retention expenditure can damage long-term customer profitability more than a comparable acquisition error.</li>
        </ul>
        <p class="slide-source" data-editable>Source: Kumar (2005), as cited in Chapt 3, slide 35.</p>
      `, "aer-clv-generalizations-slide")
    },
    "36": {
      html: slide("Customer Referral Value (CRV)", `
        <div class="crv-source-slide">
          <p class="lead" data-editable>What is the value of a customer who brings another customer to the firm?</p>
          <ul class="slide-list" data-editable>
            <li>Customers with the highest CLV do not always generate the highest referral value.</li>
            <li>Advocates may be worth more than their own purchasing history suggests; one study found value roughly three times higher than CLV alone predicted.</li>
            <li>Identify advocates, protect the relationship, make referrals easy, and use referral programs where they fit the brand.</li>
            <li>Consider how brands such as Apple and BMW build advocates, and why this may differ for a mass retailer.</li>
          </ul>
          <p class="slide-source" data-editable>Source: Kumar, Peterson, and Leone (2007), as cited in Chapt 3, slide 36.</p>
        </div>
      `, "crv-source-slide")
    },
    "38": {
      html: slide("RFM Code Construction", `
        <div class="rfm-flow"><div class="database" data-editable>Customer database</div><i>→</i><div class="rfm-dimensions"><section><strong>R</strong><span data-editable>Recency</span></section><section><strong>F</strong><span data-editable>Frequency</span></section><section><strong>M</strong><span data-editable>Monetary value</span></section></div><i>→</i><div class="rfm-code" data-editable><strong>535</strong><span>High recency score<br>Medium frequency score<br>High monetary score</span></div></div><p class="discussion-question" data-editable>Higher scores indicate more recent, frequent, and valuable purchasing behavior.</p>
      `)
    },
    "42": {
      html: slide("Choice (Logit) Models Integrate Important Characteristics of Consumer Behavior", `
        <figure class="choice-original-figure"><img src="../../assets/images/chapter-03-elements/slide-42-choice-chart.png" alt="Original Chapt 3 slide 42 chart: marketing actions have the greatest marginal impact when the probability of choosing an alternative is 0.5"></figure>
        <ul class="slide-list choice-original-points" data-editable>
          <li>Consumers make rational choices based on their individual utility, with diminishing sensitivity to marketing effort.</li>
          <li>Marketing has the highest effect on people who are “sitting on the fence” (i.e., a 0.5 probability of choosing an alternative).</li>
        </ul>
        <p class="slide-source" data-editable>See Data Analytic Technique 3.2 for more details. Chart reproduced from Chapt 3, slide 42.</p>
      `, "choice-original-slide")
    },
    "44": {
      html: slide("Choice Model Example: MBA Program Inputs", `
        <div class="choice-inputs"><div><h2 data-editable>Observed choice</h2><p data-editable>Whether an applicant enrolled in the program.</p><h2 data-editable>Predictors</h2><ul class="slide-list" data-editable><li>Family income</li><li>Intensity of contact with the EMBA office</li><li>Distance from home to campus</li><li>Coworkers already in the program</li></ul></div><table><thead><tr><th>Applicant</th><th>Enroll</th><th>Income</th><th>Contact</th><th>Distance</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>3</td><td>7</td><td>1</td></tr><tr><td>2</td><td>0</td><td>6</td><td>4</td><td>7</td></tr><tr><td>3</td><td>0</td><td>6</td><td>4</td><td>7</td></tr><tr><td>4</td><td>1</td><td>7</td><td>7</td><td>1</td></tr></tbody></table></div>
      `)
    },
    "45": {
      html: slide("Choice Model Outputs", `
        <div class="choice-outputs"><section><h2 data-editable>Coefficient estimates</h2><p data-editable>Direction and strength of each predictor’s association with enrollment.</p></section><section><h2 data-editable>Predicted probabilities</h2><p data-editable>Enrollment likelihood for each applicant under observed or simulated conditions.</p></section><section><h2 data-editable>Elasticities</h2><p data-editable>Expected percentage change in choice probability for a percentage change in an input.</p></section></div><p class="discussion-question" data-editable>Use holdout accuracy and managerial plausibility to judge whether the model is useful.</p>
      `)
    },
    "46": {
      html: slide("Choice Model Analysis: Purpose and Use", `
        <div class="method-summary choice-summary"><section><h2 data-editable>Description</h2><p data-editable>A choice model estimates how customer attributes and marketing actions influence the probability of an observed choice.</p></section><section><h2 data-editable>When to use it</h2><ul class="slide-list" data-editable><li>Predict which option a customer will choose.</li><li>Estimate the importance of price, promotion, and customer characteristics.</li><li>Segment or target customers by response.</li></ul></section></div>
      `)
    },
    "47": {
      html: slide("How Choice Models Work", `
        <div class="choice-steps"><section><span>1</span><p data-editable>Represent each option with a customer-specific utility.</p></section><section><span>2</span><p data-editable>Link the observed choice to option attributes and customer characteristics.</p></section><section><span>3</span><p data-editable>Estimate coefficients and convert utilities into choice probabilities.</p></section><section><span>4</span><p data-editable>Use probabilities to predict behavior and simulate market share under alternative actions.</p></section></div>
      `)
    },
    "48": {
      html: slide("Choice Model Example: Store-Brand Bleach", `
        <div class="bleach-example"><div><h2 data-editable>Problem</h2><p data-editable>A retailer considers introducing Brand C into a category dominated by Brands A and B.</p><h2 data-editable>Data</h2><p data-editable>Transactions record sales, prices, and promotional intensity for the two incumbent brands.</p></div><div><h2 data-editable>Model insights</h2><ul class="slide-list" data-editable><li>Lower price increases a brand’s share but can shift demand across all alternatives.</li><li>More frequent promotion raises sales, although the effect differs by brand.</li><li>The retailer introduces Brand C as a lower-price option supported by frequent promotions.</li></ul><p class="caveat" data-editable>Full data and model diagnostics are required before treating these elasticities as precise forecasts.</p></div></div>
      `)
    },
    "49": { html: agenda(4) },
    "50": {
      html: slide("Framework for Managing Customer Dynamics", `
        <div class="dynamics-framework"><div class="framework-column inputs"><h2 data-editable>Inputs</h2><section><strong data-editable>Your customers</strong><span data-editable>Sales, margins, costs, behavior, and needs over time</span></section><section><strong data-editable>Past marketing programs</strong><span data-editable>Customer responses linked to actions and cost</span></section><section><strong data-editable>Lost customers</strong><span data-editable>Cause of defection and recovery evidence</span></section></div><div class="framework-arrow">→</div><div class="framework-engine"><h2 data-editable>Approaches and analyses</h2><p data-editable>Lifecycle and AER · Dynamic segmentation · Lost customer analysis</p><p data-editable>CLV · HMM · Choice models · Factor, cluster, and classification analyses</p></div><div class="framework-arrow">→</div><div class="framework-column outputs"><h2 data-editable>Outputs</h2><section><strong data-editable>Dynamic segmentation</strong><span data-editable>Personas, value, and migration paths</span></section><section><strong data-editable>AER positioning</strong><span data-editable>How to position the firm for each stage</span></section><section><strong data-editable>AER strategies</strong><span data-editable>Actions that best fit each persona and stage</span></section></div></div>
      `, "framework-slide")
    },
    "54": { html: agenda(4) },
    "55": {
      html: slide("Madrigal: Why Audit the Customer Base?", `
        <div class="madrigal-opening"><div><p class="lead" data-editable>Madrigal is a U.S. retailer with roughly 20 years of operating history and a loyalty program. A new CEO discovers that the company lacks a systematic view of its customers.</p><ul class="slide-list" data-editable><li>Management reports describe products and total sales more clearly than customer behavior.</li><li>The company cannot explain whether growth comes from more customers, better customers, or temporary spending changes.</li><li>The CMO must turn transaction records into a diagnosis of customer-base health.</li></ul></div><p class="discussion-question" data-editable>What would you want to know before recommending a sustainable growth strategy?</p></div>
        ${source("Source: Ascarza, Hardie, Ross, and Fader, Madrigal: Conducting a Customer-Base Audit, Harvard Business School, 2024. Case product 524046.")}
      `, "madrigal-slide")
    },
    "56": {
      html: slide("Madrigal: Role, Data, and Unit of Analysis", `
        <div class="madrigal-data"><div class="role-column"><h2 data-editable>Your role</h2><p data-editable>You are the CMO preparing a customer-base audit for the new CEO.</p><h2 data-editable>Available evidence</h2><p data-editable>Four years of customer transaction records. Exact teaching data access should be confirmed with the case distributor.</p></div><div class="transaction-cube"><span data-editable>Customer</span><span data-editable>Time</span><span data-editable>Transaction and product</span><strong data-editable>One row per observed purchase</strong></div><div class="analysis-unit"><h2 data-editable>Shift in perspective</h2><p data-editable>Product reports aggregate over customers. The audit reorganizes the same records around customer histories, acquisition cohorts, and value distributions.</p></div></div>
      `, "madrigal-slide")
    },
    "57": {
      html: slide("Madrigal: Four Questions for the Audit", `
        <div class="audit-lenses"><section><span>01</span><h2 data-editable>Customer growth</h2><p data-editable>How have active, new, retained, and reactivated customer counts changed?</p></section><section><span>02</span><h2 data-editable>Customer heterogeneity</h2><p data-editable>How widely do purchase frequency, spend, and relationship length vary?</p></section><section><span>03</span><h2 data-editable>Customer value</h2><p data-editable>How concentrated is revenue or contribution, and which cohorts create durable value?</p></section><section><span>04</span><h2 data-editable>Customer segments</h2><p data-editable>Which behavioral groups describe the base, and how is their mix changing?</p></section></div>
      `, "madrigal-slide")
    },
    "58": {
      html: slide("Madrigal: Workshop Analysis Plan", `
        <div class="audit-plan"><section><span>1</span><div><h2 data-editable>Build annual customer summaries</h2><p data-editable>Classify each customer as new, retained, reactivated, or lapsed in each year.</p></div></section><section><span>2</span><div><h2 data-editable>Compare acquisition cohorts</h2><p data-editable>Track repeat purchasing, spend, and survival from the first purchase onward.</p></div></section><section><span>3</span><div><h2 data-editable>Measure concentration and value</h2><p data-editable>Examine customer deciles and estimate how much future value depends on a small part of the base.</p></div></section><section><span>4</span><div><h2 data-editable>Develop behavioral segments</h2><p data-editable>Translate recency, frequency, monetary value, and tenure into groups that support different actions.</p></div></section></div>
      `, "madrigal-slide")
    },
    "59": {
      html: slide("Madrigal: From Audit to Growth Strategy", `
        <div class="madrigal-deliverable"><div><h2 data-editable>Diagnostic</h2><ul class="slide-list" data-editable><li>Which customer metrics explain the firm’s recent growth?</li><li>Where does the customer base show weakening acquisition quality or retention?</li><li>Which customer groups account for current and future value?</li></ul></div><div><h2 data-editable>Recommendation</h2><ul class="slide-list" data-editable><li>Prioritize one acquisition, development, or retention problem.</li><li>Connect the proposed action to a measurable customer outcome.</li><li>State which analysis would confirm or reject the recommendation.</li></ul></div></div><p class="case-access"><a href="https://store.hbr.org/product/madrigal-conducting-a-customer-base-audit/524046" target="_blank" rel="noopener">Official case and teaching-material access</a><span data-editable>Confirm the teaching dataset and instructor resources with Harvard Business Publishing.</span></p>
      `, "madrigal-slide")
    },
    "60": { html: agenda(5) },
    "61": {
      html: slide("Managing Customer Dynamics: Takeaways", `
        <div class="dynamics-takeaways"><section><strong data-editable>Observe customer histories</strong><p data-editable>Cross-sectional totals can hide changes in acquisition quality, retention, and customer mix.</p></section><section><strong data-editable>Compare cohorts and segments</strong><p data-editable>Customer averages become more useful when managers identify who changed and when.</p></section><section><strong data-editable>Connect analysis to action</strong><p data-editable>Customer value supports resource allocation only when the firm links metrics to acquisition, development, or retention decisions.</p></section></div>
      `)
    },
    "62": { hidden: true },
    "63": { hidden: true },
    "64": { hidden: true },
    "65": { hidden: true }
  };
})();
