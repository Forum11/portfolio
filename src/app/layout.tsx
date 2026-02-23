import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Forum Mathuria | Data Analyst Portfolio",
  description:
    "Portfolio of Forum Mathuria - Data Analyst specializing in SQL, Python, Power BI, and data pipeline development. Turning data into actionable insights.",
  keywords: [
    "Data Analyst",
    "Business Analyst",
    "SQL",
    "Python",
    "Power BI",
    "dbt",
    "ETL",
    "Data Visualization",
    "Portfolio",
  ],
  authors: [{ name: "Forum Mathuria" }],
  openGraph: {
    title: "Forum Mathuria | Data Analyst Portfolio",
    description:
      "Data Analyst specializing in SQL, Python, Power BI, and data pipeline development.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Forum Mathuria | Data Analyst Portfolio",
    description:
      "Data Analyst specializing in SQL, Python, Power BI, and data pipeline development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-slate-50 text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        {children}
      </body>
    </html>
  );
}
