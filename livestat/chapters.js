/* The one list that runs the whole website.
   - To rename a chapter, change its title.
   - To reorder chapters, move its line. Numbers, buttons and Previous/Next links follow by themselves.
   - To open a finished chapter, build its page in its folder, then add  ready: true
   - To mark a chapter that a course may skip, add  optional: true
   - Never change a "slug" once the book is printed. It is the web address in the QR codes. */
const SITE = {
  title: "LiveStat",
  subtitle: "A Visual Introduction to Statistics",
  author: "Dr. Surender Kumar",
  parts: [
    { name: "See", question: "What do these data show?", chapters: [
      { slug: "data", title: "Data and statistics", topics: "Population, sample, variables, levels of measurement", ready: true },
      { slug: "graphs", title: "Graphs", topics: "Frequency tables, histograms, bar and pie charts, time plots, misleading graphs", ready: true },
      { slug: "summary", title: "Summary measures", topics: "Mean, median, quartiles, standard deviation, coefficient of variation, shape, box plots", ready: true },
      { slug: "relationships", title: "Two variables together", topics: "Scatter plots, correlation, a fitted line, Simpson’s paradox", ready: true } ] },
    { name: "Collect", question: "Can I trust where they came from?", chapters: [
      { slug: "collecting", title: "Where data come from", topics: "Random sampling, bias, surveys, experiments, A/B tests", ready: true } ] },
    { name: "Chance", question: "Could this happen by luck?", chapters: [
      { slug: "probability", title: "Probability", topics: "Rules, conditional probability, Bayes’ theorem", ready: true },
      { slug: "counts", title: "Counting chances", topics: "Discrete distributions: binomial, Poisson, hypergeometric", ready: true },
      { slug: "curves", title: "Curves of chance", topics: "Uniform, normal and exponential distributions", ready: true },
      { slug: "samples", title: "What samples do", topics: "Sampling distributions, central limit theorem", ready: true } ] },
    { name: "Judge", question: "What can a sample tell me about everyone?", chapters: [
      { slug: "estimating", title: "Estimating", topics: "Confidence intervals, sample size", ready: true },
      { slug: "testing", title: "Testing a claim", topics: "Hypothesis tests, errors, power", ready: true },
      { slug: "two-groups", title: "Comparing two groups", topics: "Means, matched pairs, proportions, variances", ready: true },
      { slug: "categories", title: "Comparing categories", topics: "Chi-square tests", ready: true },
      { slug: "many-groups", title: "Comparing many groups", topics: "Analysis of variance, designed experiments", ready: true },
      { slug: "nonparametric", title: "When the usual conditions fail", topics: "Nonparametric tests", ready: true } ] },
    { name: "Predict", question: "What is likely to happen next?", chapters: [
      { slug: "regression", title: "Prediction with one variable", topics: "Simple regression, residuals, tests, prediction intervals", ready: true },
      { slug: "multiple-regression", title: "Prediction with many variables", topics: "Multiple regression", ready: true },
      { slug: "models", title: "Building a better model", topics: "Categorical predictors, curves, multicollinearity, choosing variables", ready: true } ] }
  ]
};
