export interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  category: string;
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  powerBiEmbed?: string;
  keyFindings: string[];
  architecture?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "E-commerce Sales Analytics",
    slug: "ecommerce-analytics",
    shortDescription:
      "Built an end-to-end data pipeline for e-commerce sales analysis using Python, dbt, PostgreSQL, and Power BI.",
    fullDescription:
      "Designed and implemented a complete analytics solution for an e-commerce platform. The project involved extracting raw sales data, transforming it through a dbt pipeline with PostgreSQL as the data warehouse, and creating interactive Power BI dashboards for business stakeholders. The pipeline processes daily transactions, customer behavior, and product performance metrics.",
    technologies: ["Python", "dbt", "PostgreSQL", "Power BI", "SQL", "DAX"],
    category: "Data Engineering",
    image: "/images/projects/ecommerce-dashboard.png",
    githubUrl: "https://github.com/forummathuria",
    liveUrl: "",
    powerBiEmbed: "",
    keyFindings: [
      "Identified top 20% of products driving 80% of revenue through Pareto analysis",
      "Discovered seasonal purchase patterns leading to optimized inventory management",
      "Reduced data processing time by 60% through optimized dbt models",
      "Created automated daily reporting saving 10+ hours of manual work per week",
    ],
    featured: true,
  },
  {
    id: "2",
    title: "F1 Race Performance Analysis",
    slug: "f1-analysis",
    shortDescription:
      "Analyzed Formula 1 race data to uncover performance trends, driver statistics, and team strategies using SQL and visualization tools.",
    fullDescription:
      "A comprehensive analysis of Formula 1 racing data spanning multiple seasons. The project leverages SQL for complex queries, Python for data processing, and Tableau/Power BI for visualization. Key analyses include driver performance comparisons, pit stop strategy effectiveness, weather impact on race outcomes, and constructor championship predictions.",
    technologies: ["SQL", "Python", "Tableau", "Power BI", "Data Modeling"],
    category: "Data Analysis",
    image: "/images/projects/f1-analysis.png",
    githubUrl: "https://github.com/forummathuria",
    liveUrl: "",
    keyFindings: [
      "Mapped correlation between qualifying positions and race outcomes across 5 seasons",
      "Analyzed pit stop strategies revealing optimal timing windows for tire changes",
      "Built predictive model for race positions with 78% accuracy",
      "Visualized weather impact on lap times across different circuits",
    ],
    featured: true,
  },
  {
    id: "3",
    title: "Data Warehouse Design",
    slug: "data-warehouse",
    shortDescription:
      "Designed a star schema data warehouse for retail analytics with automated ETL pipelines using SSIS.",
    fullDescription:
      "Architected and implemented a data warehouse solution for retail analytics. The project includes dimensional modeling using star schema design, ETL pipeline development with SSIS, and creation of OLAP cubes for multi-dimensional analysis. The warehouse consolidates data from multiple source systems into a unified analytics platform.",
    technologies: ["SSIS", "T-SQL", "Star Schema", "Data Warehousing", "ERD Design", "SQL Server"],
    category: "Data Engineering",
    image: "/images/projects/data-warehouse.png",
    githubUrl: "",
    liveUrl: "",
    keyFindings: [
      "Consolidated 5+ data sources into a unified star schema model",
      "Achieved 99.9% data accuracy through comprehensive validation checks",
      "Reduced query response time by 70% with optimized indexing strategies",
      "Automated nightly ETL jobs processing 100K+ records",
    ],
    featured: false,
  },
];

export const projectCategories = ["All", "Data Engineering", "Data Analysis"] as const;
