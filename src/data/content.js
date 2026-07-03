// ─────────────────────────────────────────────────────────
// Real content for Adetunji Adewale Henry
// GitHub: adewalehenry14 · Lagos, Nigeria
// ─────────────────────────────────────────────────────────

export const profile = {
  name:      'Adetunji Adewale Henry',
  title:     'Data Analyst',
  focus:     'Power BI · SQL · Python · Excel',
  photo:     '/profile.jpg',    // ← drop your photo in /public as profile.jpg
  email:     'adewalehenry14@gmail.com',
  resumeUrl: '#',     // ← drop your resume in /public as resume.pdf
  social: [
    { label: 'LinkedIn',  url: 'https://linkedin.com/in/adewale-adetunji-4257b32b0' },
    { label: 'GitHub',    url: 'https://github.com/adewalehenry14' },
    { label: 'Twitter',   url: 'https://x.com/adewalehenry14' },
    { label: 'Instagram', url: 'https://www.instagram.com/the_adewalehenry' },
  ],
}

export const hero = {
  eyebrow: 'data analyst · based in Lagos, Nigeria',
  headline: 'I turn raw data into decisions that matter.',
  body: "I'm Adewale — a data analyst based in Lagos who specialises in Power BI, SQL, Python, and Excel. I build dashboards, automate reports, and surface the insights that help teams stop guessing and start acting.",
  metrics: [
    { value: '7+',    label: 'projects delivered' },
    { value: 'Power BI', label: 'primary BI tool' },
    { value: '4',     label: 'tools mastered' },
    { value: 'Lagos', label: 'based in Nigeria' },
  ],
}

export const work = [
  {
    id: 'customer-churn',
    name: 'E-Commerce Customer Churn Dashboard',
    blurb: 'Power BI dashboard analysing 18,000 e-commerce customers — tracking a 27.4% churn rate, purchase behaviour, and customer lifetime value to help the retention team act on the right segments.',
    tags: ['Power BI', 'DAX', 'Data Modelling'],
    year: '2026',
    status: 'Delivered',
    details: {
      overview:
        'An e-commerce business was losing nearly 1 in 3 customers with no clear visibility into who was churning, why, or what their value was. I built a Power BI dashboard that consolidated customer demographics, purchase history, churn status, and customer value segments into a single interactive report — giving the retention team a live view of where to focus.',
      approach: [
        'Ingested and cleaned customer data covering demographics (age group), purchase history, churn status, and customer value tier (Low/Medium/High) — standardising field types and resolving nulls before modelling.',
        'Built a star-schema data model in Power BI with a central fact table and supporting dimension tables for customers, segments, and time.',
        'Wrote DAX measures for churn rate by segment, average purchases (13.6), average order value ($122.4), and average customer lifetime value ($1,496) — making each KPI filterable by age group, value tier, and time period.',
        'Designed the report layout for a non-technical audience: headline KPIs up front, drill-through to individual customer segments, and conditional formatting to surface the highest-risk cohorts.',
      ],
      stack: {
        'BI Tool':     ['Power BI', 'Power Query'],
        'Expressions': ['DAX'],
        'Data':        ['CSV / Excel (source)', 'Power BI Data Model'],
      },
      challenges: [
        'Customer value segments were not pre-defined in the source data — had to derive Low/Medium/High tiers from lifetime value distributions, which required judgement calls on the thresholds rather than a straightforward clean.',
        'A 27.4% overall churn rate masked significant variation across age groups and value tiers; the first version of the dashboard buried this — redesigned the visual hierarchy so the segment-level breakdown was the first thing a viewer saw.',
      ],
      outcome:
        'A live Power BI dashboard surfacing churn rate, purchase patterns, and lifetime value across 18,000 customers, with segment-level drill-through that lets the retention team identify and prioritise at-risk high-value customers without writing a single query.',
    },
  },
  {
    id: 'hr-dashboard',
    name: 'HR Analytics Dashboard',
    blurb: 'Power BI report tracking headcount, salary bands, and employee performance across departments — giving HR leadership a single view of the workforce instead of scattered spreadsheets.',
    tags: ['Power BI', 'DAX', 'HR Analytics'],
    year: '2026',
    status: 'Delivered',
    details: {
      overview:
        'HR leadership had no centralised view of their workforce — headcount, compensation bands, and performance data lived in separate systems. I built a Power BI dashboard that brought all three together, with page-level views for departmental headcount, salary distribution, and performance ratings.',
      approach: [
        'Sourced and consolidated HR data across headcount, salary, and performance — standardised department codes and employee ID formats before loading into the data model.',
        'Built a report tracking headcount by department, salary bands across roles and levels, and employee performance distributions — structured so each page answered a distinct HR leadership question.',
        'Added a "Final Worth by Gender" breakdown with a pie chart and clustered bar to surface compensation equity signals across the organisation.',
        'Stored the report in Power BI Project (.pbip) format — human-readable JSON files — so the HR team could version-control the report and track changes over time.',
      ],
      stack: {
        'BI Tool':     ['Power BI Desktop', 'Power BI Cloud'],
        'Expressions': ['DAX'],
        'Format':      ['Power BI Project (.pbip)'],
      },
      challenges: [
        'The source data had no consistent performance rating scale across departments — some used 1–5, others used qualitative labels. Had to map them to a common numeric scale before any cross-department comparison was valid.',
        'Storing as .pbip (rather than .pbix) was a deliberate choice for version control, but required the HR team to use Power BI Desktop 2024.11 or later — coordinated a version check before handing over.',
      ],
      outcome:
        'A multi-page Power BI report giving HR leadership an on-demand view of workforce headcount, compensation equity, and performance distribution — replacing a manual monthly collation that previously took days.',
    },
  },
  {
    id: 'hr-analytics',
    name: 'HR Workforce Metrics Report',
    blurb: 'A focused Power BI report tracking key workforce metrics by gender and department — built to answer specific equity and headcount questions for HR decision-makers.',
    tags: ['Power BI', 'Workforce Analytics', 'DAX'],
    year: '2026',
    status: 'Delivered',
    details: {
      overview:
        'A supplementary HR analytics report built to answer specific workforce composition questions: how headcount and key metrics are distributed by gender across departments. Designed to be self-service — HR managers can filter by department without needing analyst support.',
      approach: [
        'Designed the report around two core questions HR leadership needed answered: gender distribution of headcount, and departmental breakdowns of key workforce metrics.',
        'Built a table and clustered bar chart layout for the main data page, with a pie chart for gender-based final worth distribution — keeping visual complexity low so non-technical HR staff could read it immediately.',
        'Wrote DAX measures for department-level headcount and filtered views so each department head sees their own data on the same report.',
      ],
      stack: {
        'BI Tool':     ['Power BI'],
        'Expressions': ['DAX'],
        'Version':     ['Power BI report format 1.28'],
      },
      challenges: [
        'Gender data had a significant null rate in the source — decided to surface this explicitly in the report rather than drop or impute, so HR could see where data collection needed to improve.',
      ],
      outcome:
        'A focused, self-service Power BI report that HR managers use directly to track workforce composition — no analyst intermediary needed for routine department-level questions.',
    },
  },
  {
    id: 'mental-wellness',
    name: 'Work Mode & Mental Wellness Analysis',
    blurb: 'Power BI dashboard analysing the impact of remote, hybrid, and in-office work modes on employee mental wellness indicators — a timely study as Nigerian businesses navigate post-pandemic work policy.',
    tags: ['Power BI', 'HR Analytics', 'DAX'],
    year: '2026',
    status: 'Delivered',
    details: {
      overview:
        'As businesses debated return-to-office mandates, I built a Power BI dashboard that analysed the relationship between work mode (remote, hybrid, in-office) and employee mental wellness indicators — giving people and culture teams data to back their policy decisions instead of relying on anecdote.',
      approach: [
        'Sourced a dataset capturing employee work mode, stress indicators, reported wellness scores, and demographic breakdowns — cleaned and categorised work modes consistently before modelling.',
        'Built Power BI visuals comparing wellness scores across work modes, broken down by department and demographics, to identify which groups showed the strongest correlations.',
        'Designed the dashboard to be narrative-driven: a top-level summary of the key finding first, then supporting breakdowns for teams that wanted to dig deeper.',
      ],
      stack: {
        'BI Tool':     ['Power BI'],
        'Expressions': ['DAX', 'Power Query'],
      },
      challenges: [
        'Wellness is a self-reported metric — built in a clear caveat page in the report noting the data\'s limitations so stakeholders didn\'t over-index on the findings when making policy decisions.',
        'The dataset had uneven sample sizes across work modes, making direct comparison misleading without normalisation — added weighted averages alongside raw figures.',
      ],
      outcome:
        'An interactive Power BI dashboard used by people and culture teams to understand the wellness impact of work mode policies — with data-backed talking points for leadership discussions on hybrid vs. in-office mandates.',
    },
  },
  {
    id: 'billionaires-sql',
    name: 'Global Billionaires SQL Analysis',
    blurb: 'MySQL deep-dive into a global billionaires dataset — exploring net worth, self-made status, industry concentration, gender gaps, and the relationship between national tax rates, GDP, and wealth creation.',
    tags: ['MySQL', 'SQL', 'Data Analysis'],
    year: '2026',
    status: 'Delivered',
    details: {
      overview:
        'A structured SQL analysis project exploring a dataset of the world\'s billionaires — using MySQL to answer business-style questions about how wealth is distributed across industries, countries, genders, and self-made vs. inherited status. The project demonstrates fluency in aggregations, filters, subqueries, groupings, and derived metrics.',
      approach: [
        'Wrote aggregation queries to rank billionaires by net worth and identify top wealth concentrations by industry, country, and gender.',
        'Used subqueries and GROUP BY logic to compare average net worth of self-made vs. inherited billionaires across industries and regions.',
        'Joined billionaire records with country-level data (tax rates, life expectancy, GDP) to explore macro-level patterns — does a lower tax rate actually correlate with more billionaires? Does higher GDP per capita?',
        'Applied filters and HAVING clauses to isolate specific cohorts (e.g. self-made female billionaires under 50, or countries with 10+ billionaires and above-median tax rates).',
      ],
      stack: {
        'Database':  ['MySQL'],
        'Language':  ['SQL'],
        'Techniques':['Aggregations', 'Subqueries', 'GROUP BY / HAVING', 'JOINs', 'Window functions'],
      },
      challenges: [
        'Country-level economic data (GDP, tax rates, life expectancy) had inconsistent year references — wrote normalisation queries to align everything to the most recent available year before joining.',
        'Net worth figures were stored as strings with currency symbols in the raw dataset — required a cleaning step to cast to numeric before any aggregation was valid.',
      ],
      outcome:
        'A comprehensive SQL analysis portfolio piece demonstrating real querying depth — covering everything from simple aggregations to multi-table JOINs and macro-economic correlations across a rich, real-world dataset.',
    },
  },
  {
    id: 'ultramarathon',
    name: 'Ultramarathon Race Analysis',
    blurb: 'Python/Jupyter analysis of 7.4 million ultramarathon race records spanning 1798–2022 — exploring performance trends by gender, nationality, age group, distance, and race conditions.',
    tags: ['Python', 'Pandas', 'Jupyter Notebook', 'EDA'],
    year: '2026',
    status: 'Delivered',
    details: {
      overview:
        'Using the Kaggle "Big Dataset of Ultra-Marathon Running" — 7.4 million race records from 1.6 million unique athletes across over two centuries — I conducted an exploratory data analysis in Python to surface performance patterns by gender, age group, nationality, distance category, and race conditions. The project demonstrates Python-based data wrangling and EDA at scale.',
      approach: [
        'Loaded and profiled a 7.4M-record dataset in Pandas — identified structural issues (inconsistent event name formats, country codes embedded in event strings, non-standard distance labels) before any analysis.',
        'Extracted derived columns: country from event name strings, season from event date, distance category (50K / 50mi / 100K / 100mi / multi-day) from the distance field.',
        'Ran group-level performance comparisons by gender, age group (MU23 through M70+), and nationality — analysed average speed distributions and finish rates by cohort.',
        'Filtered to specific race types (USA 50mi and 50K) to control for course variation and surface cleaner performance trends.',
      ],
      stack: {
        'Language':  ['Python'],
        'Libraries': ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
        'Environment':['Jupyter Notebook'],
        'Data':      ['Kaggle — The Big Dataset of Ultra-Marathon Running'],
      },
      challenges: [
        'A dataset spanning 1798 to 2022 has significant structural inconsistency — early records had minimal fields, modern records had full athlete profiles. Had to scope the analysis to the post-1990 period where data quality was sufficient for meaningful comparison.',
        'The event name column embedded country and location information as free text — wrote regex extraction logic to parse it into structured fields, handling dozens of format variations.',
        'With 7.4M rows, naive Pandas operations on the full dataset were slow — used dtype optimisation and vectorised operations throughout to keep the notebook responsive.',
      ],
      outcome:
        'A clean, well-documented Jupyter notebook EDA across 7.4 million records — demonstrating Python data wrangling at scale, from messy raw text to structured, group-level performance insights.',
    },
  },
  {
    id: 'billionaires-dataset',
    name: 'Global Billionaires Dataset Analysis',
    blurb: 'Exploratory analysis of the global billionaires dataset — profiling wealth distribution, industry concentration, and demographic patterns among the world\'s wealthiest individuals.',
    tags: ['Data Analysis', 'EDA', 'Power BI'],
    year: '2026',
    status: 'Delivered',
    details: {
      overview:
        'A comprehensive profile of the global billionaires dataset — exploring how wealth is distributed across industries, countries, and demographics, and what patterns emerge when you look at net worth alongside factors like self-made status and gender.',
      approach: [
        'Profiled the dataset structure, identified key fields (net worth, industry, country, gender, self-made status, age), and cleaned inconsistencies before analysis.',
        'Analysed industry concentration — which sectors produce the most billionaires, and which produce the highest average net worth.',
        'Broke down self-made vs. inherited wealth by industry, gender, and country to surface where entrepreneurship is most strongly correlated with extreme wealth creation.',
        'Visualised geographic distribution — country-level billionaire counts vs. GDP and population to contextualise wealth concentration.',
      ],
      stack: {
        'Tools': ['Power BI', 'Excel'],
        'Data':  ['Global Billionaires Dataset (Kaggle)'],
      },
      challenges: [
        'Net worth data spanned multiple currencies and years — standardised to USD at a single reference point to make cross-country comparisons valid.',
        'Self-made classification was binary in the raw data but nuanced in reality — flagged this as a limitation in the analysis rather than treating the binary as ground truth.',
      ],
      outcome:
        'A complete exploratory analysis of global billionaire wealth patterns — covering industry concentration, geographic distribution, gender gaps, and the self-made vs. inherited wealth divide.',
    },
  },
]

export const about = {
  paragraphs: [
    "My work is about closing the gap between data that exists and decisions that need to be made. Most organisations are sitting on more data than they know what to do with — my job is to make that data legible: clean it, model it, and put it in front of the right person in a form they can actually act on.",
    "I came into analytics through genuine curiosity about why things happen — not just what the numbers say. That means I spend as much time understanding the business question as I do building the dashboard. The best analysis is useless if nobody knows what to do with it.",
  ],
  stack: {
    'Visualisation': ['Power BI', 'DAX', 'Power Query'],
    'Languages':     ['SQL', 'MySQL', 'Python'],
    'Python libs':   ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    'Productivity':  ['Excel', 'Jupyter Notebook'],
  },
}

export const experience = [
  {
    role:    'Data Analyst',
    org:     'Independent / Portfolio Projects',
    period:  '2025 — Present',
    summary: 'Building end-to-end data projects across Power BI, SQL, and Python — covering HR analytics, customer behaviour, workforce wellness, and large-scale EDA on public datasets.',
  },
]

export const contact = {
  heading: "Let's talk about your data problem.",
  body:    "Based in Lagos, Nigeria. Open to data analyst roles, freelance dashboard projects, and collaborations. Email is the fastest way to reach me.",
}
