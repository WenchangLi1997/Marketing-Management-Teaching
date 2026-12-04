window.courseData = {
  title: "Marketing Management",
  introduction:
    "Marketing Management equips students to use marketing data and reports to make informed, critical decisions. The course begins with data collection, visualization, and analysis, then applies these skills to four fundamental marketing problems: customers differ, customers change, competitors react, and resources are limited. Through cases, analytical workshops, machine learning methods, and unstructured data such as customer text, students learn to develop marketing strategies that create customer value and improve business performance.",

  weeks: [
    {
      number: 1,
      date: "11-Jan-2027",
      title: "Introduction, syllabus, Four Principles, and Python warm-up",
      description:
        "Course orientation and an overview of the four recurring marketing problems. The session also introduces the role of analytics and provides a short Python warm-up in Google Colab.",
      ai: "Brief overview of AI in marketing",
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
      title: "Principle 1 · Part 1: Customer heterogeneity",
      description:
        "Customer heterogeneity, the evolution of approaches for managing it, and the STP and customer-centric approaches. Cases include Macy’s versus TJ Maxx, the U.S. OTC hearing-aid market, Spotify, DentMax, and Sainsbury’s.",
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
      title: "Principle 1 · Part 2: Framework, case workshop, and AI Frontier",
      description:
        "The inputs, outputs, and process of the customer heterogeneity framework, followed by an INSEAD Boats case workshop in SPSS and an AI Frontier on semantic clustering of Amazon Fine Food Reviews.",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-03-clustering-ai.html" },
          { label: "PDF", url: "./materials/slides/week-03-clustering-ai.pdf" },
        ],
        data: [
          { label: "Boats dataset", url: "./materials/data/week-03-boats.csv" },
          { label: "Amazon Fine Food Reviews (1k)", url: "./materials/data/week-03-fine-food-reviews-1k.csv" },
        ],
        code: [
          { label: "Amazon review clustering notebook", url: "./materials/code/Week03_AI_Frontier_Amazon_Review_Clustering.ipynb" },
        ],
        other: [
          { label: "INSEAD segmentation guide", url: "https://inseaddataanalytics.github.io/INSEADAnalytics/CourseSessions/InClassProcess/MarketSegmentationProcessInClass.html" },
          { label: "Executed Amazon notebook", url: "./materials/code/Week03_AI_Frontier_Amazon_Review_Clustering.html" },
          { label: "Open Amazon notebook in Colab", url: "https://colab.research.google.com/github/wenchangli1997/Marketing-Management-Teaching/blob/main/materials/code/Week03_AI_Frontier_Amazon_Review_Clustering.ipynb" },
        ],
      },
    },
    {
      number: 4,
      date: "1-Feb-2027",
      title: "Principle 2: Customer dynamics",
      description:
        "Customer dynamics in one session: introduction, lifecycle and AER logic, hidden Markov models, customer lifetime value, RFM, choice models, the managing customer dynamics framework, and the Madrigal case workshop. Cases also include Nike versus HOKA and Blue Apron.",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-04-customer-dynamics.html" },
        ],
        other: [
          { label: "Blue Apron case access", url: "https://store.hbr.org/product/blue-apron-turning-around-the-struggling-meal-kit-market-leader/W73C09" },
          { label: "Madrigal case access", url: "https://store.hbr.org/product/madrigal-conducting-a-customer-base-audit/524046" },
          { label: "Customer-Base Audit discussion guide", url: "https://dhjhkxawhe8q4.cloudfront.net/penn-university-press/wp-content/uploads/2023/12/04095250/The-Customer-Base-Audit-Discussion-Guide.pdf" },
        ],
      },
    },
    {
      number: 5,
      date: "8-Feb-2027",
      title: "Holiday · No class",
      description: "No class is scheduled this week.",
      noClass: true,
      resources: {},
    },
    {
      number: 6,
      date: "15-Feb-2027",
      title: "Principle 3 · Part 1: Sustainable competitive advantage",
      description:
        "Why competitor reactions make sustainable advantage essential, followed by market-based sources of advantage, brand–offering–relationship equity, and marketing experiments for measuring incremental impact.",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-06-sustainable-competitive-advantage.html" },
          { label: "PDF", url: "./materials/slides/week-06-sustainable-competitive-advantage.pdf" },
        ],
      },
    },
    {
      number: 7,
      date: "22-Feb-2027",
      title: "Principle 3 · Part 2: Framework and AI Frontier",
      description:
        "The sustainable-advantage framework connects market and competitor inputs to brand, offering, and relationship outcomes. The AI Frontier uses social-engagement embeddings to discover dynamic market structure beyond predefined categories.",
      ai: "AI Frontier 3: Embedding-based market structure from social engagement",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-07-sca-ai-frontier.html" },
          { label: "PDF", url: "./materials/slides/week-07-sca-ai-frontier.pdf" },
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
      title: "Principle 4: Resource trade-offs",
      description:
        "Resource trade-offs in one session: introduction, attribution and response models, optimization, marketing metrics, the resource-allocation framework, and the Double Machine Learning case workshop.",
      resources: {
        slides: [
          { label: "Web", url: "./materials/slides/week-08-resource-tradeoffs.html" },
        ],
        data: [
          { label: "SkyLink workshop dataset", url: "./materials/data/week-09-dml-marketing-allocation.csv" },
        ],
        code: [
          { label: "Python DML workshop", url: "./materials/code/week-09-dml-workshop.py" },
        ],
        other: [
          { label: "DoubleML documentation", url: "https://docs.doubleml.org/" },
          { label: "Chernozhukov et al. (2018)", url: "https://academic.oup.com/ectj/article/21/1/C1/5056401" },
        ],
      },
    },
    {
      number: 9,
      date: "15-Mar-2027",
      title: "Interesting topics",
      description: "Topics and materials will be announced later.",
      resources: {},
    },
    {
      number: 10,
      date: "22-Mar-2027",
      title: "Exam practice",
      description: "Practice applying the course principles and analytical frameworks to exam-style questions.",
      resources: {},
    },
  ],
};
