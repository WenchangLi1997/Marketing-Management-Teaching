(() => {
  "use strict";

  const revisions = window.chapter2Revisions;
  const image = name => `../../assets/images/cases/smartwatch/${name}.png`;
  const slide = (title, body, extra = "") => `
    <article class="custom-layout smartwatch-slide ${extra}">
      <h1 class="custom-title" data-editable>${title}</h1>
      <div class="custom-body">${body}</div>
    </article>`;
  const figure = (name, alt, caption = "") => `
    <figure class="smartwatch-figure">
      <img src="${image(name)}" alt="${alt}">
      ${caption ? `<figcaption data-editable>${caption}</figcaption>` : ""}
    </figure>`;
  const credit = `<p class="slide-source" data-editable>Source: Palmatier and Sridhar, <em>Marketing Strategy Based on First Principles and Data Analytics</em>, 2nd ed., Ch. 2; uploaded executed Smartwatch notebook.</p>`;

  revisions["smartwatch-case"] = {
    html: slide("Case Workshop: Segmenting the Smartwatch Market", `
      <div class="smartwatch-intro">
        <div>
          <p class="lead" data-editable>In this historical textbook case, Intel considers another smartwatch launch after the Basis Peak recall. It must decide which customers to serve and what product benefits to emphasize.</p>
          <p data-editable>Potential partners include Google, Aetna, and Amazon. The survey helps identify groups with different needs before Intel chooses a product and partner.</p>
          <div class="smartwatch-question" data-editable><strong>Decision question</strong><br>Which distinct customer groups appear in the survey, and what would make one worth targeting?</div>
        </div>
        <div class="smartwatch-flow" aria-label="Case workshop process">
          <section><span>01</span><strong data-editable>Inspect the survey</strong><p data-editable>What do respondents value?</p></section>
          <section><span>02</span><strong data-editable>Form segments</strong><p data-editable>How many distinct groups?</p></section>
          <section><span>03</span><strong data-editable>Interpret and decide</strong><p data-editable>What could Intel test next?</p></section>
        </div>
      </div>
      ${credit}
    `, "smartwatch-case-slide")
  };

  revisions["smartwatch-data"] = {
    html: slide("The Smartwatch Survey: Needs and Descriptors", `
      <div class="smartwatch-data-top">
        <section><strong>1,000</strong><span data-editable>alumni respondents</span></section>
        <section><strong>7</strong><span data-editable>benefit importance ratings</span></section>
        <section><strong>5</strong><span data-editable>customer descriptors</span></section>
      </div>
      <div class="smartwatch-data-grid">
        <section><h2 data-editable>Needs · scale 1–7</h2><p data-editable>Constant communication, timely information, task management, device sturdiness, wellness, athletic tracking, and style.</p></section>
        <section><h2 data-editable>Descriptors</h2><p data-editable>Amazon Prime membership, gender, education category, household income category, and age.</p></section>
      </div>
      <p class="smartwatch-bottom-note" data-editable>The case reports an approximately 2% response rate. These respondents need not represent the entire smartwatch market.</p>
      ${credit}
    `, "smartwatch-data-slide")
  };

  revisions["smartwatch-descriptives"] = {
    html: slide("First Look: Which Benefits Matter Overall?", `
      <div class="smartwatch-chart-split">
        ${figure("overall-needs", "Bar chart of mean importance for seven smartwatch benefits")}
        <div class="smartwatch-chart-copy">
          <h2 data-editable>Read the averages</h2>
          <p data-editable><strong>Communication: 4.69 / 7.</strong> This is the highest overall mean.</p>
          <p data-editable><strong>Wellness: 4.37; style: 4.30.</strong> These benefits also matter to many respondents.</p>
          <p data-editable><strong>Athletics: 3.81.</strong> A lower overall mean could still conceal a highly interested group.</p>
        </div>
      </div>
      <p class="smartwatch-bottom-note" data-editable>Segmentation asks whether customers differ in their combinations of needs, not whether one overall average is highest.</p>
      ${credit}
    `, "smartwatch-descriptive-slide")
  };

  revisions["smartwatch-elbow"] = {
    html: slide("How Many Segments? Use the Elbow Plot", `
      <div class="smartwatch-chart-split">
        ${figure("elbow", "Within-cluster sum of squares declines as the number of clusters increases")}
        <div class="smartwatch-chart-copy">
          <h2 data-editable>Core steps</h2>
          <ol data-editable><li>Fit K-means for several values of <em>k</em>.</li><li>Plot within-cluster sum of squares (WSS).</li><li>Look for a point after which additional clusters bring smaller gains.</li></ol>
          <p data-editable>The teaching solution uses <strong>three clusters</strong>. The elbow is a guide, not a proof of one correct number.</p>
        </div>
      </div>
      ${credit}
    `, "smartwatch-elbow-slide")
  };

  revisions["smartwatch-kmeans"] = {
    html: slide("K-means: From Survey Responses to Three Groups", `
      <div class="smartwatch-method-layout">
        <div>
          <p data-editable>K-means assigns each respondent to the nearest center, then updates the centers until the assignments stabilize.</p>
          <pre class="smartwatch-code"><code data-editable>X = raw[COLUMNS].to_numpy(dtype=float)
model = KMeans(n_clusters=3, n_init=20,
               random_state=42)
cluster_id = model.fit_predict(X)</code></pre>
          <p class="smartwatch-method-note" data-editable>This baseline follows the supplied R code: it uses all 12 variables in their original units. We will test that choice later.</p>
        </div>
        ${figure("segment-sizes", "Three Smartwatch customer segments with 321, 218, and 461 respondents")}
      </div>
      ${credit}
    `, "smartwatch-kmeans-slide")
  };

  revisions["smartwatch-needs"] = {
    html: slide("What Makes the Three Segments Different?", `
      <div class="smartwatch-profile-chart">
        ${figure("need-profiles", "Heatmap of seven benefit importance ratings for the three Smartwatch segments")}
      </div>
      <div class="smartwatch-three-insights">
        <p data-editable><strong>Younger Metropolitans:</strong> communication, wellness, and task management.</p>
        <p data-editable><strong>In Vogue:</strong> athletics, wellness, and style.</p>
        <p data-editable><strong>Older Metropolitans:</strong> lower ratings across several benefits.</p>
      </div>
      ${credit}
    `, "smartwatch-needs-slide")
  };

  revisions["smartwatch-descriptors"] = {
    html: slide("Read Segment Descriptors Before Targeting", `
      <table class="smartwatch-profile-table">
        <thead><tr><th>Segment</th><th>Share</th><th>Mean age</th><th>Female</th><th>Amazon Prime</th><th>Income code</th></tr></thead>
        <tbody>
          <tr><th data-editable>Younger Metropolitans</th><td>32.1%</td><td>33.97</td><td>56%</td><td>60%</td><td>3.47</td></tr>
          <tr><th data-editable>In Vogue (Females)</th><td>21.8%</td><td>26.76</td><td>70%</td><td>75%</td><td>3.52</td></tr>
          <tr><th data-editable>Older Metropolitans</th><td>46.1%</td><td>40.73</td><td>51%</td><td>45%</td><td>3.06</td></tr>
        </tbody>
      </table>
      <div class="smartwatch-target-prompt">
        <h2 data-editable>Discussion</h2>
        <p data-editable>Which segment could Intel plausibly serve better than rivals? What would we need to learn about willingness to pay, margins, and partner fit before choosing?</p>
      </div>
      <p class="smartwatch-bottom-note" data-editable>Prime and female values are proportions. Income is a coded category, not an amount in dollars.</p>
      ${credit}
    `, "smartwatch-descriptors-slide")
  };

  revisions["smartwatch-hierarchy"] = {
    html: slide("Hierarchical Clustering: An Additional View", `
      <div class="smartwatch-chart-split">
        ${figure("dendrogram", "Truncated Ward-linkage dendrogram showing the final 25 merges")}
        <div class="smartwatch-chart-copy">
          <h2 data-editable>How to read the tree</h2>
          <p data-editable>Nearby branches merge first; higher merges connect less similar groups.</p>
          <p data-editable>The notebook standardizes all 12 variables before Ward linkage and shows only the final 25 merges for readability.</p>
          <p class="smartwatch-method-note" data-editable>This tree explores structure. It is not the same assignment as the raw-data K-means result.</p>
        </div>
      </div>
      ${credit}
    `, "smartwatch-hierarchy-slide")
  };

  revisions["smartwatch-sensitivity"] = {
    html: slide("Workshop Takeaway: Method Choices Change the Segments", `
      <table class="smartwatch-sensitivity-table">
        <thead><tr><th>Input to K-means</th><th>Cluster sizes</th><th>Agreement with R-style result</th></tr></thead>
        <tbody>
          <tr><th data-editable>Raw values · all 12 variables</th><td>218, 321, 461</td><td>ARI = 1.000</td></tr>
          <tr><th data-editable>Standardized · all 12 variables</th><td>219, 384, 397</td><td>ARI = 0.285</td></tr>
          <tr><th data-editable>Standardized · seven needs only</th><td>205, 365, 430</td><td>ARI = 0.198</td></tr>
        </tbody>
      </table>
      <div class="smartwatch-takeaway">
        <p data-editable><strong>Why the differences?</strong> Raw age spans 24–47, while each need rating spans 1–7. Scale and variable selection affect distance and therefore membership.</p>
        <p data-editable><strong>What to carry forward:</strong> Define segments for the business question, profile them, and check whether the result survives reasonable analytic choices.</p>
      </div>
      ${credit}
    `, "smartwatch-sensitivity-slide")
  };
})();
