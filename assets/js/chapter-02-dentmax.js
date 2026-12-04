(() => {
  "use strict";

  const revisions = window.chapter2Revisions;
  const image = name => `../../assets/images/cases/dentmax/${name}.png`;
  const slide = (title, body, extra = "") => `
    <article class="custom-layout dentmax-slide ${extra}">
      <h1 class="custom-title" data-editable>${title}</h1>
      <div class="custom-body">${body}</div>
    </article>`;
  const credit = `<p class="slide-source" data-editable>Source: Palmatier &amp; Sridhar, <em>Marketing Strategy Based on First Principles and Data Analytics</em>, 2nd ed., Ch. 2; figures: instructor’s DentMax notebook run.</p>`;
  const code = lines => `<pre class="dentmax-code" data-editable><code>${lines}</code></pre>`;
  const figure = (name, alt, caption) => `<figure class="dentmax-figure"><img src="${image(name)}" alt="${alt}"><figcaption data-editable>${caption}</figcaption></figure>`;

  revisions["2"].html = revisions["2"].html.replace("the MBA case", "the DentMax case");

  revisions["18"] = {
    html: slide("DentMax: Segmenting the Dental Sensor Market", `
      <div class="dentmax-intro">
        <div class="dentmax-story">
          <p data-editable>DentMax sells premium digital intraoral X-ray sensors. Despite strong ratings for image quality and diagnostic flexibility, it lost share to competitors. Management needs to learn whether dentists value different combinations of quality, integration, service, and price.</p>
          <div class="dentmax-data-line"><strong data-editable>2,300 dentists</strong><span data-editable>Trade-show observations, purchase history, and ten survey ratings of product needs and media trust.</span></div>
          <p class="dentmax-question" data-editable><strong>Business question</strong><br>Which distinct groups of dentists exist, and how can DentMax identify them later?</p>
        </div>
        <div class="dentmax-process">
          <h2 data-editable>Three steps in one case</h2>
          <section><b>01</b><div><strong data-editable>Factor analysis</strong><p data-editable>Reduce ten related survey responses to two scores.</p></div></section>
          <section><b>02</b><div><strong data-editable>Cluster analysis</strong><p data-editable>Group dentists with similar scores and profile them.</p></div></section>
          <section><b>03</b><div><strong data-editable>Classification</strong><p data-editable>Predict a group from observable booth behavior.</p></div></section>
        </div>
      </div>
      ${credit}
    `, "dentmax-intro-slide")
  };

  revisions["19"] = {
    html: slide("Factor Analysis: The Intuition", `
      <div class="dentmax-theory">
        <div>
          <h2 data-editable>Group questions that move together</h2>
          <p data-editable>If dentists who value image quality also value diagnostic flexibility, the two answers may reflect one underlying priority. Counting both at full weight can overemphasize that priority when we later group dentists.</p>
          <p data-editable>The model separates each answer into variation shared with other answers and variation specific to that item. A <strong>loading</strong> measures the shared link; a <strong>score</strong> locates each dentist on the factor.</p>
          <p class="dentmax-take-line" data-editable><strong>Input:</strong> ten survey ratings · <strong>Output:</strong> two scores per dentist</p>
        </div>
        <div class="dentmax-factor-idea" aria-label="Survey items summarized into common factors">
          <section><span data-editable>Image quality</span><span data-editable>Diagnostic flexibility</span><i>→</i><strong data-editable>Quality versus price</strong></section>
          <section><span data-editable>Software integration</span><span data-editable>Internet-ad trust</span><i>→</i><strong data-editable>Integration and online trust</strong></section>
          <small data-editable>These labels are interpretations of the data. A factor’s sign can be reversed without changing the analysis.</small>
        </div>
      </div>
      ${credit}
    `, "dentmax-theory-slide")
  };

  revisions["20"] = {
    html: slide("DentMax Factor Analysis: Choose the Dimensions", `
      <div class="dentmax-result-grid">
        <div class="dentmax-explain">
          <h2 data-editable>From ten ratings to candidate factors</h2>
          <p data-editable>Standardize the ten survey items, then inspect the correlation-matrix eigenvalues. The first two are 5.365 and 2.182; the third is only 1.024.</p>
          ${code(`survey_z = StandardScaler().fit_transform(raw[survey_cols])
eigenvalues = np.linalg.eigvalsh(
    np.corrcoef(survey_z, rowvar=False)
)[::-1]
fa = FactorAnalysis(n_components=2,
                    rotation='varimax',
                    random_state=42)`)}
          <p class="dentmax-take-line" data-editable><strong>Decision:</strong> retain two factors for an interpretable classroom model. The third factor is borderline, so the choice is not automatic.</p>
        </div>
        ${figure("scree", "Scree plot from the instructor’s executed DentMax notebook", "Executed notebook result · correlation-matrix eigenvalues")}
      </div>
      ${credit}
    `, "dentmax-result-slide")
  };

  revisions["dentmax-factor-result"] = {
    html: slide("DentMax Factor Analysis: Interpret the Loadings", `
      <div class="dentmax-result-grid">
        <div class="dentmax-explain">
          <h2 data-editable>What do the two factors mean?</h2>
          <p data-editable><strong>Factor 1:</strong> image quality and diagnostic flexibility load positively; price and technical assistance load negatively. We call it “quality versus price.”</p>
          <p data-editable><strong>Factor 2:</strong> software integration, Internet-ad trust, and peer trust load strongly. We call it “integration and online trust.”</p>
          ${code(`factor_scores = fa.fit_transform(survey_z)
loadings = fa.components_.T
# Orient factor signs for interpretation.`)}
          <p class="dentmax-take-line" data-editable>Each dentist now has two factor scores. We use those two numbers as the inputs to clustering.</p>
        </div>
        ${figure("factor-loadings", "Heatmap of rotated factor loadings from the executed DentMax notebook", "Executed notebook result · rotated loadings; signs oriented for display")}
      </div>
      ${credit}
    `, "dentmax-result-slide")
  };

  revisions["21"] = {
    html: slide("Cluster Analysis: The Intuition", `
      <div class="dentmax-theory">
        <div>
          <h2 data-editable>Now group dentists, not questions</h2>
          <p data-editable>Each dentist is a point in a two-dimensional factor space. K-means assigns each point to a nearby center, updates the centers, and repeats. Its objective is to reduce the sum of squared distances within groups.</p>
          <p data-editable>Standardize factor scores before measuring distance. Compare several values of <em>k</em>, then inspect whether the resulting groups are distinct, large enough, and useful to DentMax.</p>
          <p class="dentmax-take-line" data-editable><strong>Input:</strong> two factor scores · <strong>Output:</strong> one segment label per dentist</p>
        </div>
        <div class="dentmax-cluster-idea" aria-label="Four groups in factor space">
          <span class="dentmax-dot-group a"></span><span class="dentmax-dot-group b"></span>
          <span class="dentmax-dot-group c"></span><span class="dentmax-dot-group d"></span>
          <div class="dentmax-axis horizontal"></div><div class="dentmax-axis vertical"></div>
          <small data-editable>Within-group similarity ↑<br>Between-group differences ↑</small>
        </div>
      </div>
      ${credit}
    `, "dentmax-theory-slide")
  };

  revisions["22"] = {
    html: slide("DentMax Clustering: Why Four Groups?", `
      <div class="dentmax-result-grid">
        <div class="dentmax-explain">
          <h2 data-editable>Compare candidate solutions</h2>
          <p data-editable>For each <em>k</em>, k-means measures variation left within groups. A silhouette score also rewards clear separation. In this run, the four-group solution has the highest silhouette score: <strong>0.884</strong>.</p>
          ${code(`factor_z = StandardScaler().fit_transform(
    factor_scores)
for k in range(2, 9):
    model = KMeans(n_clusters=k, n_init=20,
                   random_state=42).fit(factor_z)
    print(k, silhouette_score(
        factor_z, model.labels_))`)}
          <p class="dentmax-take-line" data-editable>Four groups also match the DentMax case and the supplied R analysis.</p>
        </div>
        ${figure("cluster-selection", "Elbow and silhouette plots from the executed DentMax notebook", "Executed notebook result · four clusters offer the clearest separation")}
      </div>
      ${credit}
    `, "dentmax-result-slide")
  };

  revisions["23"] = {
    html: slide("DentMax Clustering: Locate the Segments", `
      <div class="dentmax-result-grid">
        <div class="dentmax-explain">
          <h2 data-editable>Fit and inspect four clusters</h2>
          <p data-editable>The two factor scores place every dentist on this map. K-means returns four numeric IDs; we name the groups only after examining their booth behavior, purchase history, and stated needs.</p>
          ${code(`km = KMeans(n_clusters=4, n_init=20,
            random_state=42)
cluster_id = km.fit_predict(factor_z)
segmented = raw.copy()
segmented['Cluster ID'] = cluster_id`)}
          <p class="dentmax-take-line" data-editable>Group size: Loyalists 276; Switchables 506; Generalists 1,127; Apathetics 391.</p>
        </div>
        ${figure("segments", "Two-factor scatter plot with four named DentMax segments", "Executed notebook result · one point per dentist; X marks cluster centers")}
      </div>
      ${credit}
    `, "dentmax-result-slide")
  };

  revisions["dentmax-cluster-profile"] = {
    html: slide("DentMax Segments: Read the Profiles", `
      <div class="dentmax-profiles">
        <table aria-label="Mean values for four DentMax segments">
          <thead><tr><th>Measure</th><th>Loyalists</th><th>Switchables</th><th>Generalists</th><th>Apathetics</th></tr></thead>
          <tbody data-editable>
            <tr><th>Share of dentists</th><td>12%</td><td>22%</td><td>49%</td><td>17%</td></tr>
            <tr><th>DentMax booth, min.</th><td>45.0</td><td>36.0</td><td>12.0</td><td>6.0</td></tr>
            <tr><th>Competitor booths, min.</th><td>26.0</td><td>78.0</td><td>21.0</td><td>11.0</td></tr>
            <tr><th>Historical sales index</th><td>58.0</td><td>64.0</td><td>21.0</td><td>9.0</td></tr>
            <tr><th>Image quality rating</th><td>6.74</td><td>6.01</td><td>5.00</td><td>3.98</td></tr>
            <tr><th>Software integration</th><td>4.21</td><td>6.23</td><td>4.99</td><td>4.01</td></tr>
            <tr><th>Price importance</th><td>4.30</td><td>6.00</td><td>6.90</td><td>7.00</td></tr>
          </tbody>
        </table>
        <div class="dentmax-profile-insight">
          <p data-editable><strong>Loyalists</strong> spend the most time with DentMax and value image quality.</p>
          <p data-editable><strong>Switchables</strong> have high sales but spend far more time at competitor booths; integration matters to them.</p>
          <p data-editable><strong>Generalists</strong> form the largest group and are more price-sensitive. <strong>Apathetics</strong> show little booth engagement.</p>
        </div>
      </div>
      ${credit}
    `, "dentmax-profile-slide")
  };

  revisions["24"] = {
    html: slide("Classification: The Intuition", `
      <div class="dentmax-theory">
        <div>
          <h2 data-editable>Learn to recognize the discovered groups</h2>
          <p data-editable>Clustering has assigned a segment label to each dentist. Linear discriminant analysis (LDA) compares group means with within-group variation to learn linear boundaries. It uses three observable booth times—not the survey answers that created the labels.</p>
          <p data-editable>Fit the classifier on 75% of dentists; test it on the remaining 25%. A confusion matrix compares the predicted and survey-based segment labels.</p>
          <p class="dentmax-take-line" data-editable><strong>Input:</strong> three booth times · <strong>Output:</strong> predicted segment and probability</p>
        </div>
        <div class="dentmax-classify-idea">
          <div data-editable>Booth visits<br><strong>DentMax · Competitors · Show</strong></div>
          <i>→</i>
          <div data-editable>Learn boundaries from<br><strong>known cluster labels</strong></div>
          <i>→</i>
          <div data-editable>Predict the segment<br><strong>of a new visitor</strong></div>
        </div>
      </div>
      ${credit}
    `, "dentmax-theory-slide")
  };

  revisions["25"] = {
    html: slide("DentMax Classification: Test the Rule", `
      <div class="dentmax-result-grid">
        <div class="dentmax-explain">
          <h2 data-editable>Predict segment from booth time</h2>
          ${code(`X = segmented[booth_cols]
y = segmented['Segment']
X_train, X_test, y_train, y_test = (
    train_test_split(X, y, test_size=.25,
                     stratify=y, random_state=42))
classifier = make_pipeline(
    StandardScaler(), LinearDiscriminantAnalysis())
classifier.fit(X_train, y_train)
predicted = classifier.predict(X_test)`)}
          <p data-editable><strong>Result:</strong> 575 held-out dentists; accuracy = 1.000. All four groups lie on the diagonal of the confusion matrix.</p>
          <p class="dentmax-caution" data-editable>This highly structured teaching file separates unusually cleanly. The model recovers constructed segment labels; it does not predict sales or prove future-market accuracy.</p>
        </div>
        ${figure("confusion-matrix", "Four-by-four confusion matrix from the executed DentMax notebook with all observations on the diagonal", "Executed notebook result · observed versus predicted segment")}
      </div>
      ${credit}
    `, "dentmax-result-slide dentmax-classification-slide")
  };

  revisions["26"] = {
    html: slide("DentMax Case: Three Methods, One Segmentation", `
      <div class="dentmax-summary">
        <section><span>01</span><h2 data-editable>Factor analysis</h2><p data-editable>Ten correlated survey ratings → two interpretable factor scores for each dentist.</p></section>
        <section><span>02</span><h2 data-editable>Cluster analysis</h2><p data-editable>Similar scores → four named groups, with distinct needs and commercial profiles.</p></section>
        <section><span>03</span><h2 data-editable>Classification</h2><p data-editable>Three observable booth times → a rule for recognizing those groups later.</p></section>
      </div>
      <p class="dentmax-summary-close" data-editable>Segmentation tells DentMax <strong>who differs</strong>. Targeting and positioning ask <strong>which groups to serve</strong> and <strong>how to win them</strong>.</p>
      ${credit}
    `, "dentmax-summary-slide")
  };

  revisions["27"] = {
    html: slide("From Segmentation to Targeting", `
      <div class="dentmax-transition">
        <p class="lead" data-editable>The DentMax exercise identified four groups with different preferences and behaviors. A usable segment must be distinct, meaningful, reachable, and large or valuable enough to serve.</p>
        <div><strong data-editable>Next decision</strong><p data-editable>Which segments should a firm prioritize, and what position should it build for them?</p></div>
        <p data-editable>We now use a separate MBA program example to practice the targeting and positioning decisions.</p>
      </div>
    `, "dentmax-transition-slide")
  };
})();
