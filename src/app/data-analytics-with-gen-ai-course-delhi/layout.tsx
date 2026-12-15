import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Data Analytics with Gen AI Courses in Delhi | Lone Star Academy",
  description:
    "Join Data Analytics with Gen AI Courses in Delhi at Lone Star Academy. Learn Excel, SQL, Python, Power BI and Generative AI in an 8-month program.",
  keywords: [
    "Data Analytics with Gen AI Courses in Delhi",
    "Data Analyst Course with Generative AI in Delhi",
    "Best Data Analytics Course with Gen AI in Delhi",
    "Advanced Data Analytics Course with Gen AI in Delhi",
    "Data Analytics Course with Gen AI Training in Delhi",
    "Data Analytics Course with Gen AI in Delhi",
  ],
  alternates: {
    canonical: "https://www.lonestaracademy.in/data-analytics-with-gen-ai-course-delhi/",
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}