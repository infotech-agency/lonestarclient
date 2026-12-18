import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Marketing Course with Gen AI in Delhi | Lone Star Academy",
  description:
    "Join Lone Star Academy's Digital Marketing Course with Gen AI in Delhi. Learn practical digital marketing, AI tools, SEO and advertising with expert mentors. 6-month course at ₹35,000.",
  keywords: [
    "Digital Marketing Course with Gen AI in Delhi",
    "AI Digital Marketing Course in Delhi",
    "Advanced Digital Marketing Course with Gen AI in Delhi",
    "Digital Marketing Course in Delhi with Gen AI",
    "Digital Marketing with Gen AI Course in Delhi",
    "Digital Marketing Course with AI Tools",
  ],
  alternates: {
    canonical:
      "https://www.lonestaracademy.in/digital-marketing-course-with-gen-ai-in-delhi/",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}