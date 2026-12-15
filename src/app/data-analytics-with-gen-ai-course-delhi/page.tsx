"use client";

import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Award,
  CheckCircle,
  ChevronDown,
  Clock,
  IndianRupee,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import axios from "axios";
import { Navigation } from "../../old_app/components/Navigation";
import { Footer } from "../../old_app/components/Footer";
import { BASE_URL } from "../../../utils/baseUrl";
import FullWidthMap from "../../old_app/components/FullWidthMap";
import TestimonialsSlider from "../../old_app/components/TestimonialSlider";
import CertificateSection from "../../old_app/components/ui/CertificateSection";
import FemaleMentorProfile from "../../old_app/components/FemaleMentorProfile";
import HomePlacementsSlider from "../../old_app/components/HomePlacementsSlider";

interface Course {
  _id: string;
  slug?: string;
  name: string;
  price: string;
  description: string;
  image: string | null;
}

const slug = "data-analytics-with-gen-ai-course-delhi";
const title = "Data Analytics with Gen AI Courses in Delhi";
const heroImage =
  "https://res.cloudinary.com/df5l1kxpf/image/upload/v1784788643/lonestar_academy/ynkxwnhw7b5kfr0n3ysh.jpg";
const siteUrl = "https://www.lonestaracademy.in/";
const phoneUrl = "tel:9711709644";
const whatsAppUrl = "https://wa.me/919711709644";

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: title, item: `${siteUrl}${slug}/` },
  ],
};

const heroDetails = [
  { icon: MapPin, label: "Janakpuri, Delhi" },
//   { icon: Award, label: "Course completion certificate" },
   { icon: Star, label: "4.5" },
  { icon: Clock, label: "8 Months" },
  { icon: IndianRupee, label: "35,000" },
];

const curriculum = [
  {
    title: "1. Fundamentals of Data Analytics",
    points: [
      "Introduction to Data Analytics and its applications.",
      "Data collection, cleaning, and transformation.",
      "Understanding structured and unstructured data.",
      "Exploratory Data Analysis (EDA).",
      "Basic statistical concepts and analytical thinking.",
    ],
  },
  {
    title: "2. Advanced Excel for Data Analysis",
    points: [
      "Advanced Excel functions and formulas.",
      "Pivot Tables and data summarisation.",
      "Data organisation and visualisation.",
      "AI-assisted spreadsheet analysis.",
    ],
  },
  {
    title: "3. SQL for Data Analytics",
    points: [
      "SQL fundamentals and database concepts.",
      "Data filtering, sorting, and joining.",
      "Subqueries and advanced SQL queries.",
      "Using Generative AI to assist with SQL query writing and debugging.",
    ],
  },
  {
    title: "4. Python for Data Analytics",
    points: [
      "Python fundamentals.",
      "Pandas and NumPy for data manipulation.",
      "Data analysis and visualisation.",
      "AI-assisted Python code generation and debugging.",
    ],
  },
  {
    title: "5. Power BI and Business Intelligence",
    points: [
      "Data modelling and transformation.",
      "Interactive dashboard development.",
      "Data visualisation and reporting.",
      "Understanding business insights through dashboards.",
    ],
  },
  {
    title: "6. Generative AI for Data Analysts",
    points: [
      "Introduction to Generative AI.",
      "ChatGPT for data analysis.",
      "Prompt engineering for analytical tasks.",
      "AI-assisted data cleaning and interpretation.",
      "Generating SQL and Python code with AI assistance.",
      "Automated reporting and insight generation.",
    ],
  },
  {
    title: "7. Advanced Data Analytics with Gen AI",
    points: [
      "AI-assisted analytical workflows.",
      "Predictive analytics concepts.",
      "Business intelligence applications.",
      "Advanced data interpretation.",
      "Practical business-oriented analytical projects.",
    ],
  },
];

const courseDetails = [
  ["Course Name", "Data Analytics with Gen AI"],
  ["Course Duration", "8 Months"],
  ["Course Fees", "₹35,000"],
  ["Training Location", "Janakpuri, Delhi"],
  ["Mentorship", "Experienced mentor guidance"],
  ["Certification", "Course completion certificate"],
];

const faqs = [
  {
    question: "What is the fee for Data Analytics with Gen AI Courses in Delhi?",
    answer: "The course fee at Lone Star Academy is ₹35,000 for the eight-month training program.",
  },
  {
    question: "What is the duration of the course?",
    answer: "The Data Analytics with Gen AI course has a duration of eight months.",
  },
  {
    question: "Does Lone Star Academy provide a certificate?",
    answer: "Yes. Students receive a course completion certificate after successfully completing the program.",
  },
  {
    question: "Where is Lone Star Academy located?",
    answer: "Lone Star Academy is located in Janakpuri, Delhi.",
  },
  {
    question: "Can beginners join the Data Analytics course with Gen AI?",
    answer:
      "Yes. Beginners interested in data analytics can start by learning the fundamentals and gradually develop their technical and Generative AI skills.",
  },
  {
    question: "What tools are covered in the course?",
    answer:
      "The learning structure includes data analytics technologies such as Excel, SQL, Python, and Power BI, along with Generative AI applications involving tools such as ChatGPT, Gemini, and Microsoft Copilot, subject to the actual course curriculum.",
  },
];

const cardClass = "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8";
const headingClass = "mb-4 text-2xl font-bold text-slate-900";
const paragraphClass = "mt-4 leading-8 text-slate-600 first:mt-0";
const textLinkClass = "font-medium text-blue-700 underline";
const callButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white px-6 py-3 font-semibold text-orange-500 transition hover:text-slate-900";
const whatsAppButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-[#20BD5A]";

function Copy({ children }: { children: ReactNode }) {
  return <p className={paragraphClass}>{children}</p>;
}

function ContentCard({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cardClass}
    >
      <h2 className={headingClass}>{heading}</h2>
      {children}
    </motion.div>
  );
}

function Checklist({ points }: { points: string[] }) {
  return (
    <ul className="mt-4 grid gap-4 sm:grid-cols-2">
      {points.map((point) => (
        <li
          key={point}
          className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
        >
          <CheckCircle size={20} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
          <span className="font-medium text-slate-700">{point}</span>
        </li>
      ))}
    </ul>
  );
}

function EnquiryForm({
  mobile = false,
  details,
  onChange,
  onSubmit,
}: {
  mobile?: boolean;
  details: { name: string; phone: string };
  onChange: (field: "name" | "phone", value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const labelClass = mobile ? "text-slate-700" : "text-white";
  const inputClass = mobile
    ? "rounded-xl border-slate-300 text-slate-900 focus:border-orange-500 focus:ring-orange-200"
    : "rounded-2xl border-white bg-white/10 text-white placeholder:text-white/60 focus:border-orange-500 focus:ring-orange-200";
  const formPrefix = mobile ? "mobile-enquiry" : "desktop-enquiry";

  return (
    <form onSubmit={onSubmit} className={mobile ? "space-y-4 p-5" : "space-y-4"}>
      <div>
        <label htmlFor={`${formPrefix}-name`} className={`mb-2 block text-sm font-medium ${labelClass}`}>
          Full Name{mobile && " *"}
        </label>
        <input
          id={`${formPrefix}-name`}
          name="name"
          autoComplete="name"
          value={details.name}
          onChange={(event) => onChange("name", event.target.value)}
          placeholder="Enter your full name"
          className={`w-full border px-4 py-3 outline-none transition focus:ring-2 ${inputClass}`}
          required
        />
      </div>
      <div>
        <label htmlFor={`${formPrefix}-phone`} className={`mb-2 block text-sm font-medium ${labelClass}`}>
          Phone Number{mobile && " *"}
        </label>
        <input
          id={`${formPrefix}-phone`}
          type="tel"
          name="phone"
          autoComplete="tel"
          value={details.phone}
          onChange={(event) => onChange("phone", event.target.value)}
          placeholder="Enter your phone number"
          className={`w-full border px-4 py-3 outline-none transition focus:ring-2 ${inputClass}`}
          required
        />
      </div>
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3.5 font-semibold text-white shadow-md transition hover:bg-orange-700"
      >
        Submit Enquiry <ArrowRight size={18} />
      </button>
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium text-slate-400">OR</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>
      <div className="flex gap-3">
        <a
          href={phoneUrl}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-100"
        >
          <Phone size={16} /> {mobile ? "Call Now" : "Call"}
        </a>
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-500 px-3 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
        >
          <MessageCircle size={16} /> WhatsApp
        </a>
      </div>
    </form>
  );
}

export default function DataAnalyticsWithGenAiPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showMobileForm, setShowMobileForm] = useState(false);
  const [courses, setCourses] = useState<Course[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState({ name: "", phone: "" });

  useEffect(() => {
    window.scrollTo(0, 0);

    const controller = new AbortController();

    async function loadCourses() {
      try {
        const response = await axios.get<Course[]>(`${BASE_URL}/api/courses`, {
          signal: controller.signal,
        });
        setCourses(response.data);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Error fetching courses:", error);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadCourses();
    return () => controller.abort();
  }, []);

  function updateDetails(field: "name" | "phone", value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
  }

  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message =
      `*New Course Enquiry*\n\n` +
      `*Name:* ${details.name}\n` +
      `*Phone:* ${details.phone}\n` +
      `*Course:* ${title}\n` +
      `*Page:* ${window.location.href}`;

    window.open(
      `${whatsAppUrl}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );

    setDetails({ name: "", phone: "" });
    setShowMobileForm(false);
  }

  const formProps = { details, onChange: updateDetails, onSubmit: submitEnquiry };
  const otherCourses = (courses ?? [])
    .filter((course) => (course.slug || course.name.toLowerCase().replace(/\s+/g, "-")) !== slug)
    .slice(0, 8);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
      />
      <Navigation />

      <main className="bg-white">
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 py-14 text-white md:py-20">
          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-100 backdrop-blur-md">
                <Sparkles size={14} /> Lone Star Academy
              </span>

              <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>

              <div className="mb-8 flex flex-wrap gap-4">
                {heroDetails.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md"
                  >
                    <Icon size={18} className={label === "Janakpuri, Delhi" ? "text-cyan-300" : "text-yellow-400"} />
                    <span className="text-sm">{label}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <a href={phoneUrl} className={callButtonClass}><Phone size={18} /> Call Now</a>
                <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className={whatsAppButtonClass}>
                  <MessageCircle size={18} /> WhatsApp Now
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="relative z-10"
            >
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
                <img src={heroImage} alt={title} className="h-[260px] w-full rounded-[22px] object-cover sm:h-[360px] lg:h-[460px]" />
              </div>
            </motion.div>
          </div>
        </section>

        <div className="fixed inset-x-0 bottom-0 z-50 flex gap-3 border-t border-gray-200 bg-white p-3 shadow-lg md:hidden">
          <a href={phoneUrl} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 font-semibold text-white">
            <Phone size={18} /> Call Now
          </a>
          <button
            type="button"
            onClick={() => setShowMobileForm(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-600 py-3.5 font-semibold text-white"
          >
            <MessageCircle size={18} /> Enquiry
          </button>
        </div>

        {showMobileForm && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 md:hidden">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-enquiry-title"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 p-5">
                <div>
                  <h3 id="mobile-enquiry-title" className="text-xl font-bold text-slate-900">Course Enquiry</h3>
                  <p className="text-sm text-slate-500">Fill details to get more info</p>
                </div>
                <button
                  type="button"
                  aria-label="Close enquiry form"
                  onClick={() => setShowMobileForm(false)}
                  className="rounded-full p-2 transition hover:bg-slate-100"
                >
                  <X size={24} className="text-slate-500" />
                </button>
              </div>
              <EnquiryForm mobile {...formProps} />
            </motion.div>
          </div>
        )}

        <section className="py-12 pb-20 md:py-16">
          <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div className="min-w-0 space-y-8">
              <div className={cardClass}>
                <Copy>
                  Data analytics is changing rapidly as businesses adopt Generative AI to understand information, automate repetitive tasks, and make better decisions. Modern data analysts need more than traditional spreadsheet and reporting skills. They also need to understand how AI tools can support data exploration, analysis, and business intelligence.
                </Copy>
                <Copy>
                  At <strong>Lone Star Academy</strong>, our <strong>Data Analytics with Gen AI Courses in Delhi</strong> are designed to help learners develop practical analytical skills alongside Generative AI knowledge. The eight-month training program combines data analytics concepts, technical tools, AI-assisted workflows, and practical learning under mentor guidance.
                </Copy>
                <Copy>
                  Located in Janakpuri, Delhi, Lone Star Academy provides a structured learning environment for students, fresh graduates, and working professionals who want to build or upgrade their data analytics skills.
                </Copy>
              </div>

              <ContentCard heading="Why Learn Data Analytics with Generative AI?">
                <Copy>
                  Traditional data analytics involves collecting, cleaning, processing, and interpreting data to identify meaningful patterns. Generative AI adds another layer by helping analysts generate queries, write code, explore datasets, summarize findings, and prepare analytical reports.
                </Copy>
                <Copy>
                  For example, an analyst can use ChatGPT to generate SQL queries, understand Python errors, explore data patterns, or prepare an initial summary of business performance. These tools support analytical work, but understanding data, validating results, and interpreting business requirements remain essential skills.
                </Copy>
                <Copy>
                  Our <strong>Data Analytics Course with Gen AI in Delhi</strong> focuses on developing this combination of technical knowledge and practical AI usage.
                </Copy>
              </ContentCard>

              <ContentCard heading="Data Analytics with Gen AI Course Curriculum">
                <Copy>
                  The course structure brings together traditional analytics technologies and modern AI-assisted methods. Learners develop an understanding of how different tools work together in real analytical workflows.
                </Copy>
                {curriculum.map((module) => (
                  <div key={module.title} className="mt-6">
                    <h3 className="text-lg font-semibold text-slate-900">{module.title}</h3>
                    <Checklist points={module.points} />
                  </div>
                ))}
              </ContentCard>

              <ContentCard heading="Generative AI Tools Used in Data Analytics">
                <Copy>
                  Generative AI tools can help analysts work more efficiently when used with proper technical understanding. The training approach introduces practical applications of tools such as ChatGPT, Google Gemini, and Microsoft Copilot, depending on the course modules.
                </Copy>
                <Copy>
                  Students can understand how AI assists with SQL queries, Python programming, data summarisation, report preparation, and analytical problem-solving. The focus is not simply on using AI-generated answers but on checking their accuracy and applying them to actual data requirements.
                </Copy>
              </ContentCard>

              <ContentCard heading="Practical Projects and Hands-On Learning">
                <Copy>
                  Understanding concepts is important, but applying them to real datasets helps develop stronger analytical skills. Practical exercises allow learners to connect different technologies and understand how data analytics supports business decisions.
                </Copy>
                <Copy>Potential project areas include:</Copy>
                <Checklist points={[
                  "Sales performance analysis using Excel.",
                  "Customer data analysis using Python.",
                  "SQL-based business reporting.",
                  "Interactive Power BI dashboards.",
                  "AI-assisted data cleaning and reporting.",
                  "Generative AI-supported business data interpretation.",
                ]} />
                <Copy>
                  These exercises help learners understand the complete analytical process, from working with raw data to presenting meaningful findings.
                </Copy>
              </ContentCard>

              <ContentCard heading="Why Choose Lone Star Academy for Data Analytics with Gen AI Training in Delhi?">
                <Copy>
                  Choosing a training institute involves more than comparing course names. The curriculum, mentor guidance, practical exposure, and learning support all influence the overall experience.
                </Copy>
                <Copy>
                  At <strong>Lone Star Academy</strong>, the Data Analytics with Gen AI training program focuses on:
                </Copy>
                <Checklist points={[
                  "An eight-month structured learning program.",
                  "Guidance from experienced mentors.",
                  "A combination of traditional analytics and Generative AI concepts.",
                  "Practical assignments and analytical exercises.",
                  "Learning across important data analytics technologies.",
                  "Course completion certification.",
                ]} />
                <Copy>
                  The academy is located in <strong>Janakpuri, Delhi</strong>, making it a local training option for learners from Janakpuri and nearby areas of West Delhi.
                </Copy>
              </ContentCard>

              <ContentCard heading="Course Duration, Fees and Certification">
                <Copy>Here are the key details of the Data Analytics with Gen AI program at Lone Star Academy:</Copy>
                <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-sm md:text-base">
                    <thead className="bg-slate-50 text-slate-900">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">Course Details</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Information</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courseDetails.map(([label, value]) => (
                        <tr key={label} className="border-t border-slate-200">
                          <th scope="row" className="px-4 py-3 font-medium text-slate-800">{label}</th>
                          <td className="px-4 py-3 text-slate-600">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Copy>
                  Students receive a course completion certificate from Lone Star Academy after successfully completing the program.
                </Copy>
              </ContentCard>

              <ContentCard heading="Who Can Join This Data Analyst Course with Generative AI in Delhi?">
                <Copy>
                  The program is suitable for students, fresh graduates, and working professionals interested in developing analytical and AI-related skills.
                </Copy>
                <Copy>It can be particularly useful for:</Copy>
                <Checklist points={[
                  "Graduates planning to enter the data analytics field.",
                  "Professionals looking to upgrade their Excel, SQL, Python, and Power BI skills.",
                  "Beginners interested in business data analysis.",
                  "Working professionals exploring AI-assisted analytical workflows.",
                  "Individuals planning a career transition into data analytics.",
                ]} />
                <Copy>
                  Prior programming experience can be helpful, but beginners can start by building their foundational knowledge.
                </Copy>
              </ContentCard>

              <ContentCard heading="Career Opportunities After Learning Data Analytics with Gen AI">
                <Copy>
                  Data analytics skills are relevant across industries such as finance, retail, healthcare, e-commerce, consulting, and technology. Depending on their knowledge and practical abilities, learners can explore roles such as Data Analyst, Business Analyst, MIS Analyst, Reporting Analyst, and Business Intelligence Analyst.
                </Copy>
                <Copy>
                  Students comparing a{" "}
                  <a className={textLinkClass} href={siteUrl}><strong>data analytics institute in Delhi</strong></a>
                  {", a "}
                  <a className={textLinkClass} href={siteUrl}><strong>data science institute in Delhi</strong></a>
                  {", or a "}
                  <a className={textLinkClass} href={`${siteUrl}business-analytics-course-delhi/`}><strong>business analyst course in Delhi</strong></a>
                  {" should understand the difference between these learning paths. Data analytics focuses on interpreting data and generating insights, while data science generally involves broader statistical, programming, and machine learning concepts. A "}
                  <a className={textLinkClass} href={`${siteUrl}best-online-digital-marketing-courses-delhi/`}>digital marketing course in Delhi</a>
                  {", on the other hand, focuses on online marketing channels rather than analytical programming and business intelligence."}
                </Copy>
              </ContentCard>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-[32px] bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 p-8 text-white shadow-xl"
              >
                <h2 className="text-2xl font-bold md:text-3xl">Enrol in Data Analytics with Gen AI Courses in Delhi at Lone Star Academy</h2>
                <p className="mt-3 max-w-3xl leading-8 text-slate-100">
                  Build your understanding of data analytics and Generative AI through structured training, practical learning, and mentor guidance. With an eight-month course duration, a fee of ₹35,000, and training at Janakpuri, Delhi, Lone Star Academy provides a learning pathway for individuals interested in developing modern analytical skills.
                </p>
                <p className="mt-3 max-w-3xl leading-8 text-slate-100">
                  <strong>Contact Lone Star Academy to learn more about the course curriculum, upcoming batches, and admission process.</strong>
                </p>
                <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                  <a
                    href={phoneUrl}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
                  >
                    <Phone size={18} /> Talk to Counselor
                  </a>
                  <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer" className={whatsAppButtonClass}>
                    <MessageCircle size={18} /> WhatsApp Now
                  </a>
                </div>
              </motion.div>

              <div className={cardClass}>
                <h2 className="mb-6 text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div key={faq.question} className="overflow-hidden rounded-2xl border border-slate-200">
                      <h3>
                        <button
                          type="button"
                          aria-expanded={openFaq === index}
                          aria-controls={`faq-answer-${index}`}
                          onClick={() => setOpenFaq(openFaq === index ? null : index)}
                          className="flex w-full items-center justify-between gap-4 bg-white px-5 py-4 text-left font-semibold text-slate-800 transition hover:bg-slate-50"
                        >
                          {faq.question}
                          <ChevronDown
                            size={20}
                            className={`shrink-0 text-slate-500 transition-transform ${openFaq === index ? "rotate-180" : ""}`}
                          />
                        </button>
                      </h3>
                      <div id={`faq-answer-${index}`} hidden={openFaq !== index} className="border-t border-slate-200 bg-slate-50 px-5 py-4">
                        <p className="leading-7 text-slate-600">{faq.answer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="hidden min-w-0 lg:block">
              <div className="sticky top-39">
                <div id="enquiry-form" className="rounded-[28px] border border-orange-100 bg-gradient-to-r from-blue-900 to-blue-800 p-6 shadow-2xl md:p-7">
                  <div className="mb-6">
                    <span className="inline-block rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                      Enquiry Form
                    </span>
                    <h3 className="mt-3 text-2xl font-bold text-white">Course Enquiry</h3>
                  </div>
                  <EnquiryForm {...formProps} />
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">Explore Our Other Courses</h2>
              <p className="mt-3 text-slate-600">Discover more industry-relevant programs to accelerate your career.</p>
            </div>

            {loading ? (
              <div className="flex justify-center py-12" role="status" aria-label="Loading courses">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {otherCourses.map((course) => {
                  const courseSlug = course.slug || course.name.toLowerCase().replace(/\s+/g, "-");
                  const fallbackImage = "/images/default-course.jpg";
                  const courseImage = course.image
                    ? course.image.startsWith("http") ? course.image : `${BASE_URL}${course.image}`
                    : fallbackImage;

                  return (
                    <motion.a
                      key={course._id}
                      href={`/${courseSlug}/`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={courseImage}
                          alt={course.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          onError={(event) => {
                            if (event.currentTarget.getAttribute("src") !== fallbackImage) {
                              event.currentTarget.src = fallbackImage;
                            }
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                        {course.price && (
                          <div className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                            {course.price}
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-blue-600">{course.name}</h3>
                        <p className="mt-1 line-clamp-2 text-sm text-slate-500">{course.description?.slice(0, 80)}...</p>
                        <div className="mt-4 flex items-center text-sm font-semibold text-blue-600">
                          Learn More <ArrowRight size={16} className="ml-2 transition group-hover:translate-x-1" />
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            )}

            {!loading && courses && otherCourses.length === 0 && (
              <p className="text-center text-slate-500">No other courses available.</p>
            )}
          </div>
        </section>

        <CertificateSection />
        <FemaleMentorProfile />
        <HomePlacementsSlider />
        <TestimonialsSlider />
        <FullWidthMap />
        <Footer />
      </main>
    </>
  );
}