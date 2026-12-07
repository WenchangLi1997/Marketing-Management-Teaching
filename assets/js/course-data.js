window.courseData = {
  title: "Marketing Management",
  introduction:
    "Marketing Management equips students to use marketing data and reports to make informed, critical decisions. The course begins with data collection, visualization, and analysis, then applies these skills to four fundamental marketing problems: customers differ, customers change, competitors react, and resources are limited. Through cases, analytical workshops, machine learning methods, and unstructured data such as customer text, students learn to develop marketing strategies that create customer value and improve business performance.",

  weeks: [
    {
      number: 1,
      date: "11-Jan-2027",
      title: "Introduction to Marketing Management",
      description:
        "A Ferrari boardroom case introduces evidence-based marketing decisions and the four First Principles. The week also covers the course syllabus and an optional customer satisfaction analysis using Python in Google Colab.",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-01-introduction.html" },
          { label: "PDF", url: "./materials/slides/week-01-introduction.pdf" },
        ],
        data: [
          { label: "Customer satisfaction survey (Excel)", url: "./materials/data/Mini-Example%20Data%20Regression%20Demo%20Satisfaction.xlsx" },
        ],
        code: [
          { label: "Customer satisfaction lab notebook", url: "./materials/code/Week_01_Customer_Satisfaction_Lab.ipynb" },
        ],
        other: [
          { label: "Executed customer satisfaction notebook", url: "./materials/code/Week_01_Customer_Satisfaction_Lab.html" },
          { label: "Introduction to Python", url: "https://colab.research.google.com/github/saigerutherford/introduction-to-python/blob/master/introduction-to-python.ipynb" },
          { label: "Jupyter Notebook and pandas", url: "https://colab.research.google.com/github/UI-Deloitte-business-analytics-center/notebooks/blob/main/analytics-open-learning/01-introduction-to-jupyter-and-pandas.ipynb" },
          { label: "Introduction to Google Colab", url: "https://colab.research.google.com/notebook#scrollTo=P-H6Lw1vyNNd" },
        ],
      },
    },
    {
      number: 2,
      date: "18-Jan-2027",
      title: "First Principle #1 · Part 1: All Customers Differ",
      description:
        "Why customers differ, how firms moved from mass marketing to STP and customer-centric approaches, and how DentMax applies factor analysis, clustering, classification, targeting, and positioning. Other examples include Macy’s versus TJ Maxx, OTC hearing aids, Spotify, and Sainsbury’s.",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-02-segmentation.html" },
          { label: "PDF", url: "./materials/slides/week-02-segmentation.pdf" },
        ],
        data: [
          { label: "DentMax case dataset (Excel)", url: "./materials/data/DENTMAX%20Case%20Data%20Set.xlsx" },
        ],
        code: [
          { label: "DentMax factor, cluster, and classification notebook", url: "./materials/code/Week_02_DentMax_Factor_Cluster_Classification.ipynb" },
        ],
      },
    },
    {
      number: 3,
      date: "25-Jan-2027",
      title: "First Principle #1 · Part 2: Framework, Case Workshop, and AI Frontier",
      description:
        "The framework for managing customer heterogeneity leads into a Smartwatch segmentation workshop using K-means in Python. The AI Frontier then uses text embeddings to cluster Amazon Fine Food Reviews.",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-03-clustering-ai.html" },
          { label: "PDF", url: "./materials/slides/week-03-clustering-ai.pdf" },
        ],
        data: [
          { label: "Smartwatch case dataset (Excel)", url: "./materials/data/SmartWatch%20Data%20File.xlsx" },
          { label: "Amazon Fine Food Reviews (1k)", url: "./materials/data/week-03-fine-food-reviews-1k.csv" },
        ],
        code: [
          { label: "Smartwatch segmentation notebook", url: "./materials/code/Week_03_SmartWatch_Market_Segmentation.ipynb" },
          { label: "Amazon review clustering notebook", url: "./materials/code/Week03_AI_Frontier_Amazon_Review_Clustering.ipynb" },
        ],
        other: [
          { label: "Executed Amazon notebook", url: "./materials/code/Week03_AI_Frontier_Amazon_Review_Clustering.html" },
          { label: "Open Amazon notebook in Colab", url: "https://colab.research.google.com/github/wenchangli1997/Marketing-Management-Teaching/blob/main/materials/code/Week03_AI_Frontier_Amazon_Review_Clustering.ipynb" },
        ],
      },
    },
    {
      number: 4,
      date: "1-Feb-2027",
      title: "First Principle #2: All Customers Change",
      description:
        "Why customers change and how lifecycle thinking, dynamic segmentation, customer lifetime value, and choice models guide acquisition, expansion, and retention. A TKL case workshop compares acquisition and expansion models before the framework brings the decisions together.",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-04-customer-dynamics.html" },
          { label: "PDF", url: "./materials/slides/week-04-customer-dynamics.pdf" },
        ],
        data: [
          { label: "TKL case dataset (Excel)", url: "./materials/data/TKL%20Case%20Data%20File_UPDATED.xlsx" },
        ],
        code: [
          { label: "TKL customer churn notebook", url: "./materials/code/Week_04_TKL_Customer_Churn_Choice_Models.ipynb" },
        ],
      },
    },
    {
      number: 5,
      date: "8-Feb-2027",
      title: "Holiday · No Class",
      description: "No class is scheduled this week.",
      noClass: true,
      resources: {},
    },
    {
      number: 6,
      date: "15-Feb-2027",
      title: "First Principle #3 · Part 1: All Competitors React",
      description:
        "Why competitors react and how brand, offering, and relationship equity can support a sustainable competitive advantage. Marketing experiments and an Exteriors Inc. conjoint analysis workshop connect those approaches to a competitive response.",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-06-sustainable-competitive-advantage.html" },
          { label: "PDF", url: "./materials/slides/week-06-sustainable-competitive-advantage.pdf" },
        ],
        data: [
          { label: "Exteriors Inc. case data (Excel)", url: "./materials/data/EINC%20Case%20Data%20File%20%281%29.xlsx" },
        ],
        code: [
          { label: "Exteriors Inc. conjoint notebook", url: "./materials/code/EINC_Conjoint_Analysis.ipynb" },
        ],
      },
    },
    {
      number: 7,
      date: "22-Feb-2027",
      title: "First Principle #3 · Part 2: Framework, Case Workshop, and AI Frontier",
      description:
        "The sustainable competitive advantage framework links inputs and decisions through AER and BOR grids. A MobilMax conjoint analysis workshop evaluates a new tablet, followed by an AI Frontier on market structure learned from social engagement.",
      ai: "AI Frontier 3: Embedding-Based Market Structure from Social Engagement",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-07-sca-ai-frontier.html" },
          { label: "PDF", url: "./materials/slides/week-07-sca-ai-frontier.pdf" },
        ],
        data: [
          { label: "MobilMax case data (Excel)", url: "./materials/data/MobilMax%20Case%20Data%20File%20%281%29.xlsx" },
        ],
        code: [
          { label: "MobilMax conjoint notebook", url: "./materials/code/Week_07_MobilMax_Conjoint_Analysis.ipynb" },
        ],
        other: [
          { label: "Yang, Zhang, and Kannan (2021)", url: "https://journals.sagepub.com/doi/10.1177/00222429211033585" },
        ],
      },
    },
    { recess: true, title: "Recess", date: "1-Mar-2027 to 7-Mar-2027" },
    {
      number: 8,
      date: "8-Mar-2027",
      title: "First Principle #4: All Resources Are Limited",
      description:
        "Why limited resources require trade-offs, how attribution and response models support allocation, and how BRT Tribune compares fixed-budget sales force allocations. Marketing metrics and the framework for managing resource trade-offs complete the week.",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-08-resource-tradeoffs.html" },
          { label: "PDF", url: "./materials/slides/week-08-resource-tradeoffs.pdf" },
        ],
        data: [
          { label: "BRT Tribune case data (Excel)", url: "./materials/data/BRT%20Case%20Data_jkim.xlsx" },
        ],
        code: [
          { label: "BRT Tribune allocation notebook", url: "./materials/code/Week_08_BRT_Tribune_Resource_Allocation.ipynb" },
        ],
      },
    },
    {
      number: 9,
      date: "15-Mar-2027",
      title: "Interesting Topics and Team Case Analysis Report",
      description:
        "Interesting topic: IKEA Alsulaiman’s 2026 Prompted Catalogue in Saudi Arabia and Bahrain turns a 992-word printed prompt and a room photo into AI-assisted room ideas and a list of IKEA products. We will discuss personalization, the journey from inspiration to purchase, and the limits of AI-generated product information. Team case analysis report details will follow.",
      resources: {
        other: [
          { label: "IKEA Prompted Catalogue (official site)", url: "https://promptedcatalogue.ikea.com.sa/" },
          { label: "Original IKEA prompt (PDF)", url: "https://promptedcatalogue.ikea.com.sa/assets/The-Prompted-Catalogue-EN.pdf?v=20261129" },
          { label: "Campaign background (IKEA statement)", url: "https://www.prnewswire.com/news-releases/ikea-alsulaiman-reimagines-the-iconic-catalogue-with-a-single-prompt-unlocking-endless-inspiration-for-every-home-302956876.html" },
          { label: "Industry coverage (Campaign Middle East)", url: "https://campaignme.com/ikea-alsulaiman-uses-ai-to-reimagine-its-traditional-catalogue/" },
        ],
      },
    },
    {
      number: 10,
      date: "22-Mar-2027",
      title: "Exam Practice",
      description: "Practice applying the course principles and analytical frameworks to exam-style questions.",
      resources: {},
    },
  ],
};
