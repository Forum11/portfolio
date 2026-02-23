export interface Experience {
  id: number;
  title: string;
  company: string;
  location: string;
  period: string;
  type: "work" | "education";
  description: string[];
  technologies?: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Technical Support Engineer",
    company: "GateStone Inc.",
    location: "Canada",
    period: "2024 - Present",
    type: "work",
    description: [
      "Diagnosed and resolved complex technical issues, reducing ticket resolution time by 30%",
      "Analyzed support data to identify recurring issues and proposed process improvements",
      "Collaborated with development teams to document bugs and verify fixes",
      "Maintained detailed records using ticketing systems and generated weekly performance reports",
    ],
    technologies: ["SQL", "Excel", "JIRA", "Data Analysis"],
  },
  {
    id: 2,
    title: "Post Graduate Diploma - Business Analytics",
    company: "Conestoga College",
    location: "Waterloo, ON, Canada",
    period: "2022 - 2024",
    type: "education",
    description: [
      "Specialized in Business Analytics with focus on data warehousing, ETL processes, and BI reporting",
      "Completed hands-on projects using Python, SQL, Power BI, and cloud technologies",
      "Gained expertise in statistical analysis, data modeling, and machine learning fundamentals",
    ],
    technologies: ["Python", "SQL", "Power BI", "Tableau", "Azure", "dbt"],
  },
  {
    id: 3,
    title: "Business Analyst",
    company: "Hexaware Technologies",
    location: "India",
    period: "2018 - 2022",
    type: "work",
    description: [
      "Led data analysis initiatives that improved operational efficiency by 50% through process automation",
      "Designed and maintained ETL pipelines using SSIS, processing 100K+ records daily",
      "Created interactive Power BI dashboards that reduced reporting time by 30%",
      "Developed star schema data models for enterprise data warehouse supporting 5+ business units",
      "Collaborated with cross-functional teams to gather requirements and translate business needs into technical solutions",
    ],
    technologies: [
      "SQL",
      "Python",
      "SSIS",
      "Power BI",
      "T-SQL",
      "Star Schema",
      "Data Warehousing",
      "Excel",
    ],
  },
];
