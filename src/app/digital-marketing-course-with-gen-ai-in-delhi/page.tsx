"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  CheckCircle,
  Phone,
  ArrowRight,
  Sparkles,
  ChevronDown,
  X,
  MessageCircle,
  Users,
  Star,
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
import HomePlacementsSlider from "../../old_app/components/HomePlacementsSlider";

interface Course {
  _id: string;
  slug?: string;
  name: string;
  price: string;
  description: string;
  image: string | null;
}

/* ===================== HARDCODED CONTENT ===================== */

const SLUG = "digital-marketing-course-with-gen-ai-in-delhi";

const course = {
  name: "Digital Marketing Course with Gen AI in Delhi",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVJSqiL4NP2sR6EiFtzqMDfre87NY5E5EQ48Djx88Qb50DNyzGAIG8tVo&s=10",
};

const about = `Digital marketing is changing rapidly as businesses increasingly use artificial intelligence to plan campaigns, create content, understand customers and improve marketing performance. Learning traditional marketing techniques alone is no longer enough; understanding how to use Generative AI alongside digital marketing skills can give aspiring professionals a valuable advantage.

At Lone Star Academy, our Digital Marketing Course with Gen AI in Delhi is designed to help students, freshers, graduates and working professionals develop practical marketing skills with modern AI technologies. The six-month training program combines essential digital marketing concepts, hands-on learning, AI-powered marketing techniques and career preparation.

Located in Janakpuri, Delhi, Lone Star Academy focuses on practical training, expert mentorship and career-oriented learning. With a course fee of ₹35,000, students receive structured training, a course completion certificate, resume-building support, interview preparation and job assistance.`;

type Section = {
  title: string;
  before?: string;
  tableHeader?: string;
  table?: { label: string; value: string }[];
  pointsTitle?: string;
  points?: string[];
  steps?: { title: string; text: string }[];
  after?: string;
};

const sections: Section[] = [
  {
    title: "Advanced Digital Marketing Course with Gen AI in Delhi",
    before: `Our advanced digital marketing training focuses on the skills businesses use to attract audiences, generate leads and build their online presence. Students learn how different digital marketing channels work together and how Generative AI can support everyday marketing activities.

The training covers fundamental and advanced marketing concepts, helping learners understand campaign planning, audience targeting, content development, search engine visibility and performance measurement.

Whether you are starting from scratch or upgrading your existing marketing knowledge, this program helps you develop a practical understanding of the digital marketing industry.`,
  },
  {
    title: "What Will You Learn in Our Digital Marketing Course in Delhi with Gen AI?",
    before:
      "The course covers important digital marketing disciplines along with the practical application of AI tools.",
    points: [
      "Search Engine Optimization (SEO): Learn keyword research, competitor analysis, on-page SEO, off-page SEO, technical SEO and local SEO. Understand how search engines discover, evaluate and rank website content.",
      "Google Ads and PPC Marketing: Understand paid advertising, search campaigns, display advertising, audience targeting, campaign optimization and conversion tracking.",
      "Social Media Marketing: Learn how to plan social media campaigns, create engaging content, manage business profiles and understand advertising on platforms such as Facebook and Instagram.",
      "Generative AI for Digital Marketing: Understand how tools such as ChatGPT and other Generative AI platforms can assist with marketing activities, including content ideas, copywriting, keyword research, campaign planning and creative development.",
      "Content Marketing and Email Marketing: Learn content strategy, blog planning, email campaigns, lead generation and marketing communication to attract and engage potential customers.",
      "Web Analytics and Performance Marketing: Understand website performance, campaign reports, traffic analysis and marketing metrics to evaluate campaign effectiveness and make informed decisions.",
    ],
  },
  {
    title: "Learn Digital Marketing with Gen AI Through Practical Training",
    before: `Digital marketing becomes easier to understand when students apply concepts to actual marketing activities. That's why practical learning is an important part of our training approach.

Students get opportunities to work on assignments, marketing exercises and project-based activities related to SEO, social media, paid advertising and AI-assisted content creation.

Instead of focusing only on theoretical concepts, the training emphasizes how marketing strategies are implemented, monitored and improved. Students also develop an understanding of marketing tools, campaign performance and digital business objectives.`,
  },
  {
    title: "Why Choose Lone Star Academy for the Best Digital Marketing Course in Delhi With Gen AI?",
    before:
      "Choosing a training institute is an important decision, particularly when you want to develop skills for a professional career. Lone Star Academy combines structured learning with practical guidance and career preparation.",
    points: [
      "Practical Training: Develop your understanding through assignments, hands-on exercises and marketing projects.",
      "Expert Mentorship: Learn with experienced trainers who guide students through digital marketing concepts and practical applications.",
      "AI-Focused Learning: Understand how Generative AI tools can support content creation, SEO activities and marketing workflows.",
      "Resume Building: Get guidance on preparing a professional resume that presents your skills and learning effectively.",
      "Interview Preparation: Develop interview confidence through preparation and career guidance.",
      "Job Assistance: Receive support in exploring job opportunities and preparing for digital marketing roles.",
      "Course Completion Certificate: Receive a certificate from Lone Star Academy after successfully completing the course.",
    ],
  },
  {
    title: "Digital Marketing Course with Gen AI: Duration and Fees",
    before:
      "Lone Star Academy offers a structured six-month training program for learners who want to build digital marketing knowledge and understand the practical applications of Generative AI.",
    tableHeader: "Course Details",
    table: [
      { label: "Course Name", value: "Digital Marketing with Gen AI" },
      { label: "Duration", value: "6 Months" },
      { label: "Course Fee", value: "₹35,000" },
      { label: "Location", value: "Janakpuri, New Delhi" },
      { label: "Training Focus", value: "Digital Marketing and Generative AI" },
      { label: "Certification", value: "Course Completion Certificate" },
      { label: "Career Support", value: "Job Assistance" },
      { label: "Additional Support", value: "Resume Building and Interview Preparation" },
    ],
    after:
      "Students can contact the academy to understand the complete syllabus, upcoming batches and enrolment process before joining.",
  },
  {
    title: "Career Opportunities After a Digital Marketing with Gen AI Course in Delhi",
    before:
      "Digital marketing skills are relevant across industries because businesses need professionals who can manage their online presence, reach potential customers and measure marketing performance.\n\nAfter developing relevant skills, learners can explore entry-level and growth opportunities in roles such as:",
    points: [
      "Digital Marketing Executive",
      "SEO Executive",
      "Social Media Marketing Executive",
      "PPC Executive",
      "Content Marketing Executive",
      "Performance Marketing Associate",
      "Digital Marketing Analyst",
    ],
    after:
      "Career opportunities depend on individual skills, practical experience, interview performance and employer requirements. The academy provides job assistance and preparation support to help students take the next step.",
  },
  {
    title: "Who Can Join This Digital Marketing Training Program?",
    before: `The course is suitable for students, fresh graduates, working professionals, entrepreneurs, freelancers and individuals interested in developing digital marketing skills.

No advanced technical background is necessary to understand the fundamentals. Beginners can start with core marketing concepts and gradually learn how AI tools can support different marketing activities.`,
  },
  {
    title: "Visit Lone Star Academy - Digital Marketing Training in Janakpuri, Delhi",
    before: `Lone Star Academy is located at B-1/1, 2nd Floor, Janakpuri, New Delhi – 110058. Students from nearby areas such as Uttam Nagar, Vikaspuri, Tilak Nagar, Dwarka, Hari Nagar, Subhash Nagar and Rajouri Garden can explore the academy's classroom training options.

The academy also offers professional learning programs in other career-focused domains. Students interested in a [data analytics institute in Delhi](https://www.lonestaracademy.in/), [data science institute in Delhi](https://www.lonestaracademy.in/), or a [business analyst course in Delhi](https://www.lonestaracademy.in/business-analytics-course-delhi/) can explore the relevant programs separately.

You can also explore the academy's [data analytics courses in Delhi](https://www.lonestaracademy.in/data-analytics-courses-online-delhi/), [data science course in Delhi](https://www.lonestaracademy.in/data-science-course-online-with-placement-delhi/) and digital marketing training options to identify a program aligned with your career interests.`,
  },
];

const faqs = [
  {
    question: "1. What is the fee for the Digital Marketing Course with Gen AI in Delhi?",
    answer: "The course fee at Lone Star Academy is ₹35,000 for the six-month training program.",
  },
  {
    question: "2. What is the duration of the digital marketing course?",
    answer:
      "The course duration is six months, covering digital marketing concepts and Generative AI applications.",
  },
  {
    question: "3. Does Lone Star Academy provide a certificate?",
    answer:
      "Yes. Students receive a course completion certificate after successfully completing the training program.",
  },
  {
    question: "4. Does the course include practical training?",
    answer:
      "Yes. The training approach includes practical assignments and project-based learning to help students understand real digital marketing activities.",
  },
  {
    question: "5. Will I receive job assistance after completing the course?",
    answer:
      "Yes. Lone Star Academy provides job assistance, resume-building guidance and interview preparation to support students in their career journey.",
  },
  {
    question: "6. Where is Lone Star Academy located?",
    answer: "Lone Star Academy is located at B-1/1, 2nd Floor, Janakpuri, New Delhi – 110058.",
  },
  {
    question: "7. Can beginners join the Digital Marketing Course with Gen AI?",
    answer:
      "Yes. Beginners, students, freshers and working professionals can join and develop their digital marketing knowledge through structured training.",
  },
  {
    question: "8. Which AI tools are useful for digital marketing?",
    answer:
      "Generative AI tools such as ChatGPT and other AI-powered content and creative platforms can assist with content planning, copywriting, marketing ideas and campaign workflows.",
  },
];

const journey = {
  title: "Enrol in the Digital Marketing Course with Gen AI in Delhi",
  desc: `Build practical marketing knowledge, understand modern AI applications and prepare for opportunities in the digital marketing industry with Lone Star Academy.

Our six-month program offers structured training, mentor guidance, practical assignments, resume-building assistance, interview preparation and job support at a course fee of ₹35,000.

Take the first step towards developing your digital marketing skills.

Contact Lone Star Academy to discuss the syllabus, upcoming batches and admission process.

Call: +91 9711709644
Email: info@lonestaracademy.in
Address: B-1/1, 2nd Floor, Janakpuri, New Delhi – 110058`,
};

// Doc me is course ka schema nahi diya gaya, isliye empty. Schema aaye to yahan add kar dena.
const schemas: object[] = [];

/* Renders [text](url) markdown-style links inside plain text */
const renderText = (text: string) =>
  text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? (
      <a key={i} href={m[2]} className="font-medium text-blue-600 underline hover:text-blue-800">
        {m[1]}
      </a>
    ) : (
      part
    );
  });

/* ===================== PAGE ===================== */

export default function DigitalMarketingGenAIPage() {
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
        {/* HERO SECTION */}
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
                      <span className="text-sm">10,000+ Students</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <Star size={18} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">4.5 Rating</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <Clock size={18} className=" text-yellow-400" />
                      <span className="text-sm">6 Months</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <IndianRupee size={18} className=" text-yellow-400" />
                      <span className="text-sm">35000</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4" />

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

        {/* Mobile Fixed Bottom Action Bar */}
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

        {/* Mobile Enquiry Form Modal */}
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

        {/* MAIN CONTENT SECTION */}
        <section className="py-12 md:py-16 pb-20 md:pb-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div className="min-w-0 space-y-8">
                {/* ABOUT SECTION */}
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                  <p className="leading-8 whitespace-pre-line text-slate-600">{about}</p>
                </div>

                {/* CONTENT SECTIONS */}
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
                        {renderText(section.before)}
                      </p>
                    )}

                    {section.table && (
                      <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
                        <table className="w-full text-left text-sm md:text-base">
                          <thead className="bg-slate-50 text-slate-900">
                            <tr>
                              <th className="px-4 py-3 font-semibold">{section.tableHeader || "Feature"}</th>
                              <th className="px-4 py-3 font-semibold">Information</th>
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
                            <p className="leading-8 text-slate-600">{step.text}</p>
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
                        {renderText(section.after)}
                      </p>
                    )}
                  </motion.div>
                ))}

                {/* CTA / JOURNEY */}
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
                    <a
                      href="tel:9711709644"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
                    >
                      <Phone size={18} />
                      Enquire Now
                    </a>
                    <a
                      href="https://wa.me/919711709644"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-[#20BD5A]"
                    >
                      <MessageCircle size={18} />
                      Book a Free Counselling Session
                    </a>
                    <a
                      href="tel:9711709644"
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
                    >
                      <Phone size={18} />
                      Call Us Today
                    </a>
                  </div>
                </motion.div>

                {/* FAQs */}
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
              </div>

              {/* DESKTOP ENQUIRY FORM */}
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

        {/* OTHER COURSES SECTION */}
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
        <HomePlacementsSlider />
        <TestimonialsSlider />
        <FullWidthMap />
        <Footer />
      </main>
    </>
  );
}