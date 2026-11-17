import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  "title": "Data Science with Gen AI Course in Delhi | Lone Star Academy",
  "description": "Join the Data Science with Gen AI Course in Delhi at Lone Star Academy. Learn Python, Machine Learning, Generative AI and practical skills through hands-on training.",
  "keywords": [
    "data science with gen ai course in delhi",
    "best data science with gen ai course in delhi",
    "best data science with gen ai training in delhi",
    "advanced data science course in delhi with gen ai",
    "data science course with gen ai in delhi"
  ],
  "alternates": {
    "canonical": "https://www.lonestaracademy.in/data-science-with-gen-ai-course-in-delhi/"
  }
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
