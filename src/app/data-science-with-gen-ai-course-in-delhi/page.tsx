"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  CheckCircle,
  Star,
  Users,
  Phone,
  ArrowRight,
  Sparkles,
  ChevronDown,
  X,
  MessageCircle,
  Clock,
  IndianRupee,
} from "lucide-react";
import axios from "axios";
import { Navigation } from "../../old_app/components/Navigation";
import { Footer } from "../../old_app/components/Footer";
import { BASE_URL } from "../../../utils/baseUrl";
import FullWidthMap from "../../old_app/components/FullWidthMap";
import { PlacedStudents } from "../../old_app/components/PlacedStudents";
import TestimonialsSlider from "../../old_app/components/TestimonialSlider";
import CertificateSection from "../../old_app/components/ui/CertificateSection";
import FemaleMentorProfile from "../../old_app/components/FemaleMentorProfile";
import Link from "next/link";
import HomePlacementsSlider from "../../old_app/components/HomePlacementsSlider";

interface Course {
  _id: string;
  slug?: string;
  name: string;
  price: string;
  description: string;
  image: string | null;
}



const SLUG = "data-science-with-gen-ai-course-in-delhi";
const course = {
  "name": "Data Science with Gen AI Course in Delhi - Build Practical AI and Data Science Skills",
  "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_3ajqtT_rxs7FKGFi0MCNQcxGAefB6bpyRXZI__QKqxflQIDyZ4MaPv0&s=10"
};
const about = "With data driving crucial business decisions, Generative AI is being used in companies to transform the way they process, analyse and create intelligent applications. By gaining knowledge of both Data Science and Generative AI, professionals will have more opportunities to tackle a variety of business and technical challenges. Lone Star Academy offers practical and career focused training for students, graduates and professionals in Delhi.\n\nOur Data Science with Gen AI Course in Delhi covers all the necessary foundational concepts for those wishing to get into Data Science, including Python, Statistics, Data Analytics, Machine Learning, Deep Learning and Generative AI. Our courses aim to provide learners with the necessary knowledge to understand the theory behind data collection.\n\nWhether you are looking to begin your career or want to improve your technical skills, this learning pathway will equip you with the necessary knowledge for opportunities in Data Science, Data Analytics or Artificial Intelligence.";
type Section = { title: string; before?: string; table?: { label: string; value: string }[]; pointsTitle?: string; points?: string[]; steps?: { title: string; text: string }[]; after?: string };
const sections: Section[] = [
  {
    "title": "Why Choose Lone Star Academy for Data Science with Gen AI Training in Delhi?",
    "before": "Choosing the right training institute to learn Data Science with Gen AI can be overwhelming. It is therefore important to consider the quality of training, hands-on experience, course content and career advice.\n\nLone Star Academy has been established since 2013 and offers professional training to students in Delhi. We are a National Career Service (Ministry of Labour & Employment) accredited institute specialising in providing practical and career focused training in Data Science, Data Analytics, Business Analytics and many more.\n\nLearners will benefit from:",
    "after": "Learners can attend a free demo lesson to see how we teach.",
    "points": [
      "Practical learning: Understand concepts through assignments, datasets, and project-based exercises.",
      "Industry-experienced trainers: Learn from instructors with practical industry knowledge.",
      "Structured curriculum: Progress from programming and analytics fundamentals to advanced AI concepts.",
      "Project exposure: Apply technical concepts to business problems and real-world use cases.",
      "Career guidance: Access support with resume preparation, LinkedIn profile development, and interview practice.",
      "Flexible learning: Explore classroom and online training options."
    ]
  },
  {
    "title": "What Is Data Science with Generative AI?",
    "before": "Data Science involves using statistics, programming, maths and analytical techniques to extract useful insights from structured and unstructured data. Generative AI uses advanced models, such as Large Language Models (LLMs) to help generate content, understand natural language and create intelligent applications.\n\nBy combining these two disciplines, professionals can analyse business data, create predictive models, design AI assistants and automate information intensive processes.\n\nFor example, a traditional machine learning model may be used to predict customer churn. With Generative AI we can provide explanations in natural language to help users understand why the predictions were made."
  },
  {
    "title": "Data Science with Gen AI Course Syllabus in Delhi",
    "before": "The course will provide learners with progressive knowledge, beginning with programming fundamentals and ending with machine learning and Generative AI.",
    "steps": [
      {
        "title": "Module 1: Data Science Fundamentals",
        "text": "Introduction to Data Science and its lifecycle\nData collection, cleaning, and preprocessing\nStructured and unstructured data\nExploratory Data Analysis (EDA)\nData-driven decision-making"
      },
      {
        "title": "Module 2: Python Programming for Data Science",
        "text": "Python fundamentals and programming logic\nVariables, functions, loops, and data structures\nNumPy and Pandas\nData manipulation and analysis\nMatplotlib and Seaborn for visualization"
      },
      {
        "title": "Module 3: SQL, Statistics and Mathematics",
        "text": "SQL queries, joins, and subqueries\nDatabase management fundamentals\nDescriptive and inferential statistics\nProbability and hypothesis testing\nCorrelation and regression"
      },
      {
        "title": "Module 4: Machine Learning",
        "text": "Supervised and unsupervised learning\nLinear and logistic regression\nDecision trees and random forests\nClassification and clustering\nModel evaluation and performance optimization"
      },
      {
        "title": "Module 5: Deep Learning",
        "text": "Neural networks and their applications\nDeep learning fundamentals\nIntroduction to TensorFlow and PyTorch\nNatural Language Processing fundamentals"
      },
      {
        "title": "Module 6: Generative AI and Large Language Models",
        "text": "Generative AI concepts and applications\nUnderstanding Large Language Models\nTransformer architecture fundamentals\nPrompt engineering techniques\nWorking with AI models and APIs"
      },
      {
        "title": "Module 7: Advanced Generative AI Applications",
        "text": "Retrieval-Augmented Generation (RAG)\nVector databases and embeddings\nLangChain fundamentals\nAI-powered chatbot development\nIntroduction to AI agents and workflow automation\nLLM integration and application development"
      },
      {
        "title": "Module 8: Practical Projects and Deployment",
        "text": "Predictive analytics applications\nCustomer segmentation and churn prediction\nAI-powered question-answering applications\nDocument-based chatbot development\nModel deployment fundamentals"
      }
    ]
  },
  {
    "title": "What Will You Learn in Our Advanced Data Science Course in Delhi with Gen AI?",
    "before": "This advanced learning pathway will give learners a greater understanding of not only each discipline but how they work together.\n\nBy completing the relevant modules and hands-on activities, learners will be able to:",
    "after": "This will give learners the knowledge to solve analytical and automation challenges.",
    "points": [
      "Analyse datasets using Python, SQL, and statistical techniques.",
      "Prepare and visualize data for business reporting.",
      "Develop and evaluate machine learning models.",
      "Understand neural networks and deep learning workflows.",
      "Work with LLMs, prompt engineering, and AI APIs.",
      "Understand RAG pipelines and vector search.",
      "Develop AI-powered applications for practical use cases."
    ]
  },
  {
    "title": "Hands-On Projects Included in Data Science Course with Gen AI in Delhi",
    "before": "Learners will benefit from hands-on projects to help them understand how to apply technical concepts. Suggested projects include:",
    "after": "Learners will develop problem solving skills and create a portfolio to help with technical interviews.",
    "points": [
      "Sales Forecasting: Use historical sales data to identify trends and predict future demand.",
      "Customer Churn Prediction: Apply machine learning to identify customers who may discontinue a service.",
      "Sentiment Analysis: Analyse customer feedback using natural language processing.",
      "AI-Powered Chatbot: Develop a conversational application using an LLM API.",
      "RAG-Based Document Assistant: Build a system that retrieves relevant information from uploaded documents.",
      "Customer Segmentation: Group customers according to behavioural and purchasing patterns."
    ]
  },
  {
    "title": "Who Can Join This Course?",
    "before": "This course is ideal for:",
    "after": "Having some basic computer knowledge will help. Beginners can start with programming fundamentals and progress to advanced modules.",
    "points": [
      "College students and fresh graduates interested in technology careers.",
      "Working professionals planning to upgrade their technical knowledge.",
      "Data analysts interested in machine learning and Generative AI.",
      "IT professionals exploring AI and data-driven applications.",
      "Business analysts interested in advanced analytics.",
      "Career switchers entering the data and AI domain."
    ]
  },
  {
    "title": "Career Opportunities After Data Science and Gen AI Training",
    "before": "Having knowledge in Data Science and Generative AI will help advance your career within many sectors, including technology, finance, healthcare, e-commerce, consulting and many more.\n\nPossible career roles include:",
    "after": "Depending on your practical experience, technical ability, education and employer, you may be eligible for these roles.",
    "points": [
      "Data Scientist",
      "Data Analyst",
      "Machine Learning Engineer",
      "Generative AI Engineer",
      "AI Engineer",
      "Business Intelligence Analyst",
      "NLP Engineer",
      "Data Science Consultant"
    ]
  },
  {
    "title": "Course Details, Fees and Learning Options",
    "before": "Lone Star Academy offers professional training in Delhi. The course can be completed via:",
    "after": "Please contact us directly for the most up to date information regarding course length, batches, syllabus & fees.",
    "table": [
      {
        "label": "Course",
        "value": "Data Science with Generative AI"
      },
      {
        "label": "Institute",
        "value": "Lone Star Academy"
      },
      {
        "label": "Location",
        "value": "Janakpuri, New Delhi"
      },
      {
        "label": "Learning Level",
        "value": "Beginner to Advanced"
      },
      {
        "label": "Learning Approach",
        "value": "Practical and Project-Based"
      },
      {
        "label": "Training Mode",
        "value": "Classroom and Online"
      },
      {
        "label": "Certification",
        "value": "Subject to course completion criteria"
      },
      {
        "label": "Career Support",
        "value": "Resume and interview guidance"
      }
    ]
  },
  {
    "title": "Explore Other Professional Courses at Lone Star Academy",
    "before": "Along with Data Science, Lone Star Academy offers many professional courses. If you are interested in Data Analytics, take a look at our [Data Analytics Courses in Delhi](https://www.lonestaracademy.in/data-analytics-courses-online-delhi/) which will teach you how to use Excel, SQL, Reporting & Business Intelligence.\n\nIf you are interested in Marketing, then our [Digital Marketing Course in Delhi](https://www.lonestaracademy.in/best-online-digital-marketing-courses-delhi/) will cover SEO, Social Media Marketing, Paid Marketing & Campaign Analysis.\n\nOr if you want to become a Business Analyst, then our [Business Analyst Course in Delhi](https://www.lonestaracademy.in/business-analytics-course-delhi/) will provide a learning pathway.\n\nThese programs cater to different career interests while maintaining a focus on practical, industry-relevant skills."
  }
];
const faqs = [
  {
    "question": "Can beginners join a Data Science course with Gen AI in Delhi?",
    "answer": "Yes. Beginners can start with Python programming, mathematics, and statistics before progressing to machine learning and Generative AI concepts."
  },
  {
    "question": "What is covered in advanced Data Science and Gen AI training?",
    "answer": "Advanced topics may include deep learning, LLMs, prompt engineering, embeddings, vector databases, RAG applications, and AI-powered chatbot development."
  },
  {
    "question": "What are the career opportunities after completing this course?",
    "answer": "Learners can work towards roles such as Data Scientist, Data Analyst, Machine Learning Engineer, AI Engineer, and Generative AI Engineer, depending on their skills and qualifications."
  },
  {
    "question": "Does Lone Star Academy provide practical training?",
    "answer": "Yes, Lone Star Academy provides hands-on learning, live projects, case studies, and practical assignments as part of its training approach."
  },
  {
    "question": "How can I enquire about course fees and admission?",
    "answer": "You can contact the academy by phone or request a free demo class to discuss course details, available batches, fees, and admission requirements."
  }
];
const journey = {
  "title": "Start Learning Data Science and Generative AI with Lone Star Academy",
  "desc": "Acquire knowledge in Data Analytics, Machine Learning, Python Programming and Generative AI. Develop your technical skills with Lone Star Academy in Janakpuri, Delhi.\n\nBook a free Demo Class and interact with our counselling team to know more about the course curriculum, training options and new batches."
};
const schemas = [
  {
    "@context": "https://schema.org/",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.lonestaracademy.in/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Data Science with Gen AI Course in Delhi",
        "item": "https://www.lonestaracademy.in/data-science-with-gen-ai-course-in-delhi/"
      }
    ]
  }
];
function contentText(text: string) {
  return text.split(/(\[[^\]]+\]\(https:\/\/[^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/);
    return match ? <Link key={index} href={match[2]} className="text-blue-600 underline">{match[1]}</Link> : part;
  });
}

export default function DataScienceGenAIPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showMobileForm, setShowMobileForm] = useState(false);
  const [allCourses, setAllCourses] = useState<Course[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "" });

  useEffect(() => {
    window.scrollTo(0, 0);
    (async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${BASE_URL}/api/courses`);
        setAllCourses(response.data);
      } catch (err) {
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   alert("Your enquiry has been submitted successfully.");
  //   setFormData({ name: "", phone: "" });
  //   setShowMobileForm(false);
  // };

  const WHATSAPP_NUMBER = "919711709644";

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const text =
    `*New Course Enquiry*\n\n` +
    `*Name:* ${formData.name}\n` +
    `*Phone:* ${formData.phone}\n` +
    `*Course:* ${course.name}\n` +
    `*Page:* ${window.location.href}`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank", "noopener,noreferrer");

  setFormData({ name: "", phone: "" });
  setShowMobileForm(false);
};

  const openEnquiry = () => {
    if (window.innerWidth < 768) setShowMobileForm(true);
    else
      document
        .getElementById("enquiry-form")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const otherCourses = (allCourses || []).filter((c) => {
    const s = c.slug || c.name.toLowerCase().replace(/\s+/g, "-");
    return s !== SLUG;
  });

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}

      <Navigation />

      <main className="bg-white">

        <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 py-14 text-white md:py-20">
          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="container mx-auto px-4">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10"
              >
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-100 backdrop-blur-md">
                  <Sparkles size={14} />
                  Lone Star Academy
                </span>

                <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl">
                  {course.name}
                </h1>

                <div className="mb-8 flex flex-wrap gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <Users size={18} className="text-cyan-300" />
                      <span className="text-sm">500+ Students</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <Star size={18} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">4.5</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <Clock size={18} className=" text-yellow-400" />
                      <span className="text-sm">10 Months</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <IndianRupee size={18} className=" text-yellow-400" />
                      <span className="text-sm">45000</span>
                    </div>
                  </div>


                </div>

                <a
                  href="tel:9711709644"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 px-6 py-3 font-semibold text-orange-500 transition bg-white hover:text-slate-900"
                >
                  <Phone size={18} />
                  Call Now
                </a>

                <a
                  href="https://wa.me/919711709644"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-3 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3 font-semibold text-white shadow-lg shadow-[#25D366]/20 transition hover:bg-[#20BD5A] hover:-translate-y-0.5"
                >
                  <MessageCircle size={18} />
                  WhatsApp Now
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="relative z-10"
              >
                <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
                  <img
                    src={course.image}
                    alt={course.name}
                    className="h-[260px] w-full rounded-[22px] object-cover sm:h-[360px] lg:h-[460px]"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>


        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg md:hidden">
          <div className="flex items-center gap-3 p-3">
            <a
              href="tel:9711709644"
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 font-semibold text-white transition active:scale-95 hover:bg-green-700"
            >
              <Phone size={18} />
              Call Now
            </a>
            <button
              onClick={() => setShowMobileForm(true)}
              className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-orange-600 py-3.5 font-semibold text-white transition active:scale-95 hover:bg-orange-700"
            >
              <MessageCircle size={18} />
              Enquiry
            </button>
          </div>
        </div>


        {showMobileForm && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 md:hidden">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-md rounded-t-3xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 p-5">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Course Enquiry</h3>
                  <p className="text-sm text-slate-500">Fill details to get more info</p>
                </div>
                <button
                  onClick={() => setShowMobileForm(false)}
                  className="rounded-full p-2 transition hover:bg-slate-100"
                >
                  <X size={24} className="text-slate-500" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-5 space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                    required
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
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
                  <div className="h-px flex-1 bg-slate-200"></div>
                  <span className="text-xs font-medium text-slate-400">OR</span>
                  <div className="h-px flex-1 bg-slate-200"></div>
                </div>

                <div className="flex gap-3">
                  <a
                    href="tel:9711709644"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-100"
                  >
                    <Phone size={16} />
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/919711709644"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
                  >
                    WhatsApp
                  </a>
                </div>
              </form>
            </motion.div>
          </div>
        )}


        <section className="py-12 md:py-16 pb-20 md:pb-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="min-w-0 space-y-8">

                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                  <p className="leading-8 whitespace-pre-line text-slate-600">{about}</p>
                </div>


                {sections.map((section, index) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
                  >
                    <h2 className="mb-4 text-2xl font-bold text-slate-900">
                      {section.title}
                    </h2>

                    {section.before && (
                      <p className="leading-8 whitespace-pre-line text-slate-600">
                        {contentText(section.before)}
                      </p>
                    )}

                    {section.table && (
                      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
                        <table className="w-full text-left text-sm md:text-base">
                          <thead className="bg-slate-50 text-slate-900">
                            <tr>
                              <th className="px-4 py-3 font-semibold">Course Information</th>
                              <th className="px-4 py-3 font-semibold">Details</th>
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.map((row) => (
                              <tr key={row.label} className="border-t border-slate-200">
                                <td className="px-4 py-3 font-medium text-slate-800">{row.label}</td>
                                <td className="px-4 py-3 text-slate-600">{row.value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {section.pointsTitle && (
                      <h3 className="mt-8 text-xl font-semibold text-slate-900">
                        {section.pointsTitle}
                      </h3>
                    )}

                    {section.points && (
                      <div
                        className={`${
                          section.pointsTitle ? "mt-4" : "mt-6"
                        } grid gap-4 sm:grid-cols-2`}
                      >
                        {section.points.map((point) => (
                          <div
                            key={point}
                            className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
                          >
                            <CheckCircle
                              size={20}
                              className="mt-0.5 shrink-0 text-green-500"
                            />
                            <span className="font-medium text-slate-700">{point}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.steps && (
                      <div className="mt-6 space-y-6">
                        {section.steps.map((step) => (
                          <div key={step.title}>
                            <h3 className="mb-2 text-lg font-semibold text-slate-900">
                              {step.title}
                            </h3>
                            <p className="leading-8 whitespace-pre-line text-slate-600">{step.text}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.after && (
                      <p
                        className={`leading-8 whitespace-pre-line text-slate-600 ${
                          section.points || section.table || section.steps ? "mt-6" : "mt-4"
                        }`}
                      >
                        {contentText(section.after)}
                      </p>
                    )}
                  </motion.div>
                ))}


                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                  <h2 className="mb-6 text-2xl font-bold text-slate-900">
                    Frequently Asked Questions
                  </h2>

                  <div className="space-y-4">
                    {faqs.map((faq, index) => (
                      <div
                        key={index}
                        className="overflow-hidden rounded-2xl border border-slate-200"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(openFaq === index ? null : index)}
                          className="flex w-full items-center justify-between gap-4 bg-white px-5 py-4 text-left transition hover:bg-slate-50"
                        >
                          <span className="font-semibold text-slate-800">{faq.question}</span>
                          <ChevronDown
                            size={20}
                            className={`shrink-0 text-slate-500 transition-transform ${
                              openFaq === index ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {openFaq === index && (
                          <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
                            <p className="leading-7 text-slate-600">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>


                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="overflow-hidden rounded-[32px] bg-gradient-to-r from-blue-700 via-indigo-700 to-cyan-600 p-8 text-white shadow-xl"
                >
                  <h2 className="text-2xl font-bold md:text-3xl">{journey.title}</h2>

                  <p className="mt-3 max-w-3xl whitespace-pre-line leading-8 text-slate-100">
                    {journey.desc}
                  </p>

                  <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                    <Link
                      type="button"
                      // onClick={openEnquiry}
                      href='/admission-form'
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-orange-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-orange-700"
                    >
                      Book a Free Demo Class
                    </Link>


                    <Link
                      type="button"
                      // onClick={openEnquiry}
                      href="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
                    >
                      Enquire Now
                    </Link>
                    <a
                      href="tel:9711709644"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
                    >
                      <Phone size={18} />
                      Talk to a Career Advisor
                    </a>
                  </div>
                </motion.div>
              </div>


              <aside className="hidden lg:block min-w-0">
                <div className="lg:sticky lg:top-39">
                  <div
                    id="enquiry-form"
                    className="rounded-[28px] border border-orange-100 bg-gradient-to-r from-blue-900 to-blue-800 p-6 shadow-2xl md:p-7"
                  >
                    <div className="mb-6">
                      <span className="inline-block rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                        Enquiry Form
                      </span>
                      <h3 className="mt-3 text-2xl font-bold text-white">Course Enquiry</h3>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="mb-2 block text-sm font-medium text-white">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className="w-full rounded-2xl border border-white bg-white/10 px-4 py-3 text-white placeholder:text-white/60 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                          required
                        />
                      </div>
                      <div>
                        <label className="mb-2 block text-sm font-medium text-white">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone number"
                          className="w-full rounded-2xl border border-white bg-white/10 px-4 py-3 text-white placeholder:text-white/60 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-600 px-5 py-3.5 font-semibold text-white shadow-md transition hover:scale-[1.02]"
                      >
                        Submit Enquiry <ArrowRight size={18} />
                      </button>

                      <div className="flex items-center gap-3 py-2">
                        <div className="h-px flex-1 bg-slate-200"></div>
                        <span className="text-xs font-medium text-slate-400">OR</span>
                        <div className="h-px flex-1 bg-slate-200"></div>
                      </div>

                      <div className="flex gap-3">
                        <a
                          href="tel:9711709644"
                          className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-sm font-semibold text-orange-600 transition hover:bg-orange-100"
                        >
                          <Phone size={16} />
                          Call
                        </a>
                        <a
                          href="https://wa.me/919711709644"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-green-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-green-600"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </form>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>


        <section className="py-12 md:py-16 bg-slate-50 border-t border-slate-200">
          <div className="container mx-auto px-4">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
                Explore Our Other Courses
              </h2>
              <p className="mt-3 text-slate-600">
                Discover more industry-relevant programs to accelerate your career.
              </p>
            </div>

            {loading ? (
              <div className="flex justify-center py-12">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {otherCourses.slice(0, 8).map((c) => {
                  const courseImage = c.image
                    ? c.image.startsWith("http")
                      ? c.image
                      : `${BASE_URL}${c.image}`
                    : "/images/default-course.jpg";
                  const courseSlug = c.slug || c.name.toLowerCase().replace(/\s+/g, "-");

                  return (
                    <motion.a
                      key={c._id}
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
                          alt={c.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/images/default-course.jpg";
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                        {c.price && (
                          <div className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                            {c.price}
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-blue-600">
                          {c.name}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500 line-clamp-2">
                          {c.description?.slice(0, 80)}...
                        </p>
                        <div className="mt-4 flex items-center text-sm font-semibold text-blue-600">
                          Learn More
                          <ArrowRight size={16} className="ml-2 transition group-hover:translate-x-1" />
                        </div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            )}

            {!loading && allCourses && otherCourses.length === 0 && (
              <p className="text-center text-slate-500">No other courses available.</p>
            )}
          </div>
        </section>

        <CertificateSection />
        <FemaleMentorProfile/>
        <HomePlacementsSlider/>
        <TestimonialsSlider />
        <FullWidthMap />
        <Footer />
      </main>
    </>
  );
}