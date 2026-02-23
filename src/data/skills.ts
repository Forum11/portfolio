export interface Skill {
  name: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
}

export const skillCategories = [
  "All",
  "Languages & Databases",
  "ETL & Cloud",
  "Visualization",
  "Data Modeling",
  "Other Tools",
] as const;

export const skills: Skill[] = [
  // Languages & Databases
  { name: "SQL", level: "Advanced", category: "Languages & Databases" },
  { name: "Python", level: "Advanced", category: "Languages & Databases" },
  { name: "Snowflake SQL", level: "Intermediate", category: "Languages & Databases" },
  { name: "PostgreSQL", level: "Advanced", category: "Languages & Databases" },
  { name: "MySQL", level: "Advanced", category: "Languages & Databases" },
  { name: "MongoDB", level: "Intermediate", category: "Languages & Databases" },
  { name: "T-SQL", level: "Advanced", category: "Languages & Databases" },

  // ETL & Cloud
  { name: "SSIS", level: "Advanced", category: "ETL & Cloud" },
  { name: "Azure Data Factory", level: "Intermediate", category: "ETL & Cloud" },
  { name: "dbt", level: "Advanced", category: "ETL & Cloud" },
  { name: "AWS", level: "Intermediate", category: "ETL & Cloud" },
  { name: "Azure", level: "Intermediate", category: "ETL & Cloud" },
  { name: "ETL Pipelines", level: "Advanced", category: "ETL & Cloud" },
  { name: "Airflow", level: "Intermediate", category: "ETL & Cloud" },

  // Visualization
  { name: "Power BI", level: "Advanced", category: "Visualization" },
  { name: "Tableau", level: "Intermediate", category: "Visualization" },
  { name: "Excel", level: "Advanced", category: "Visualization" },
  { name: "DAX", level: "Advanced", category: "Visualization" },
  { name: "Power Query", level: "Advanced", category: "Visualization" },

  // Data Modeling
  { name: "Star Schema", level: "Advanced", category: "Data Modeling" },
  { name: "ERD Design", level: "Advanced", category: "Data Modeling" },
  { name: "Data Warehousing", level: "Advanced", category: "Data Modeling" },
  { name: "Dimensional Modeling", level: "Advanced", category: "Data Modeling" },
  { name: "Normalization", level: "Advanced", category: "Data Modeling" },

  // Other Tools
  { name: "Git", level: "Intermediate", category: "Other Tools" },
  { name: "JIRA", level: "Intermediate", category: "Other Tools" },
  { name: "Agile/Scrum", level: "Intermediate", category: "Other Tools" },
  { name: "MS Office Suite", level: "Advanced", category: "Other Tools" },
  { name: "VS Code", level: "Advanced", category: "Other Tools" },
];
