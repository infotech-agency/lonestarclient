import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Analytics with Gen AI Course in Delhi | Lone Star Academy",
  description:
    "Join the Business Analytics with Gen AI Course in Delhi at Lone Star Academy. Learn Excel, SQL, Power BI and ChatGPT with 4-month training, certification and job assistance.",
  keywords: [
    "Business Analytics with Gen AI Course in Delhi",
    "Business Analyst Course in Delhi with Gen AI",
    "Business Analytics Course with Gen AI in Delhi",
    "Generative AI for Business Analyst Training in Delhi",
    "Best Business Analytics with Gen AI Course in Delhi",
  ],
  alternates: {
    canonical:
      "https://www.lonestaracademy.in/business-analytics-with-gen-ai-course-in-delhi/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}