
"use client";

import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import {
  Phone,
  Menu,
  ChevronDown,
  ChevronRight,
  X,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

type FormData = {
  name: string;
  email: string;
  phone: string;
  branch: string;
  course: string;
  dob: string;
  address: string;
  country: string;
  message: string;
};

const branches = ["New Delhi", "Noida", "Gurgaon"];

// Hardcoded courses (series wise)
const courses = [
  { label: "Data Science", href: "/data-science-course-online-with-placement-delhi/" },
  { label: "Data Analytics", href: "/data-analytics-courses-online-delhi/" },
  { label: "Business Analytics", href: "/business-analytics-course-delhi/" },
  { label: "Digital Marketing", href: "/best-online-digital-marketing-courses-delhi/" },
  { label: "Cloud Computing", href: "/cloud-computing-online-courses-delhi/" },
  { label: "Financial Modelling", href: "/financial-modelling-course-delhi/" },
];

// Generative AI courses (hover dropdown)
const GEN_AI_LABEL = "Generative AI Courses";
const genAiCourses = [
  { label: "Data Science with Gen AI", href: "/data-science-with-gen-ai-course-in-delhi/" },
  { label: "Data Analytics with Gen AI", href: "/data-analytics-with-gen-ai-course-delhi/" },
  { label: "Business Analytics with Gen AI", href: "/business-analytics-with-gen-ai-course-in-delhi/" },
  { label: "Digital Marketing with Gen AI", href: "/digital-marketing-course-with-gen-ai-in-delhi/" },
];

const menuLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Placement", href: "/our-placement" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

const socialLinks = [
  { label: "Facebook", Icon: Facebook, href: "https://www.facebook.com/people/Lone-Star-Academy/100087175243517/" },
  { label: "Instagram", Icon: Instagram, href: "https://www.instagram.com/lonestaracademy_india?igshid=MDE2OWE1N2Q%3D" },
  { label: "LinkedIn", Icon: Linkedin, href: "https://www.linkedin.com/company/lonestaracademy/home" },
  { label: "X", Icon: X, href: "https://x.com/AcademyLon37830" },
];

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  branch: "",
  course: "",
  dob: "",
  address: "",
  country: "",
  message: "",
};

const inputClass =
  "w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0";

const dropdownLink =
  "block px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-600";

const mobileLink =
  "block py-3 text-sm text-gray-600 transition-colors hover:bg-blue-50 hover:text-blue-600";

export function Navigation() {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [genAiOpen, setGenAiOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [mobileGenAiOpen, setMobileGenAiOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [idProof, setIdProof] = useState<File | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeDesktopMenu = () => {
    setCoursesOpen(false);
    setGenAiOpen(false);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const openAdmissionModal = () => {
    setIsAdmissionOpen(true);
    setMobileMenuOpen(false);
  };

  const closeAdmissionModal = () => setIsAdmissionOpen(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const nextValue =
      name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setFormData((prev) => ({ ...prev, [name]: nextValue }));
  };

  const validateForm = () => {
    let error = "";

    if (!formData.name.trim()) error = "Please enter your name.";
    else if (!formData.email.trim()) error = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      error = "Please enter a valid email address.";
    else if (!/^\d{10}$/.test(formData.phone))
      error = "Please enter a valid 10-digit phone number.";
    else if (!formData.branch) error = "Please select a branch.";
    else if (!formData.course) error = "Please select a course.";

    if (error) alert(error);
    return !error;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setIsSubmitting(true);

      await emailjs.send(
        "service_zhc3cgb",
        "template_v5ztv1g",
        {
          name: formData.name,
          email: formData.email,
          phone: `+91 ${formData.phone}`,
          branch: formData.branch,
          course: formData.course,
          dob: formData.dob || "Not provided",
          address: formData.address || "Not provided",
          country: formData.country || "Not provided",
          message: formData.message || "No message",
        },
        "n7XPQ7McCeA3-ALs9"
      );

      alert("Your enquiry has been submitted successfully.");
      setFormData(initialFormData);
      setIdProof(null);
      setPhoto(null);
      closeAdmissionModal();
    } catch (error) {
      console.error("EmailJS Error:", error);
      alert("Something went wrong while sending the form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm transition-all duration-300">
        {/* Top bar */}
        <div className={`bg-gradient-to-r from-blue-900 to-blue-800 text-white transition-all duration-300 ${isScrolled ? "py-1" : ""}`}>
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-center gap-2 text-xs sm:justify-start sm:text-sm">
              <Phone size={14} />
              <a href="tel:9711709644" className="transition-colors hover:text-blue-200">
                For Enquiry: 9711709644
              </a>
            </div>

            <div className="flex justify-center">
              <a
                href="https://forms.eduqfix.com/lsaof/add"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex w-full max-w-[220px] transform items-center justify-center rounded-md bg-orange-500 text-sm font-semibold text-white shadow-[0_0_15px_rgba(249,115,22,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(249,115,22,0.8)] sm:w-auto ${
                  isScrolled ? "px-4 py-1.5" : "px-6 py-2.5"
                }`}
              >
                Pay Now!
              </a>
            </div>

            <div className="hidden items-center gap-4 sm:flex sm:justify-end">
              {socialLinks.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`rounded-full bg-white/10 transition-all hover:scale-105 hover:bg-white/20 ${isScrolled ? "p-1" : "p-1.5"}`}
                >
                  <Icon size={isScrolled ? 14 : 16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Main bar */}
        <div className="mx-auto max-w-7xl px-4">
          <div className={`flex items-center justify-between gap-4 transition-all duration-300 ${isScrolled ? "min-h-[60px] py-2" : "min-h-[72px] py-3"}`}>
            <div className="flex items-center gap-6 lg:gap-12">
              <Link href="/" className="flex shrink-0 items-center">
                <img
                  src="/logo.jpeg"
                  alt="Lone Star Academy"
                  className={`w-auto object-contain transition-all duration-300 ${
                    isScrolled ? "h-12 sm:h-14 md:h-16 lg:h-20" : "h-16 sm:h-20 md:h-24 lg:h-28"
                  }`}
                />
              </Link>

              <div className="hidden items-center gap-6 lg:flex xl:gap-8">
                {/* Courses dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setCoursesOpen(true)}
                  onMouseLeave={closeDesktopMenu}
                >
                  <button
                    type="button"
                    onClick={() => setCoursesOpen((prev) => !prev)}
                    className={`flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md transition-all hover:from-orange-600 hover:to-orange-700 hover:shadow-lg ${
                      isScrolled ? "px-3 py-1.5 text-xs" : "px-5 py-2.5 text-sm"
                    }`}
                  >
                    Courses
                    <ChevronDown
                      size={isScrolled ? 14 : 16}
                      className={`transition-transform ${coursesOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence>
                    {coursesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        // pt-3 (not mt-3) keeps hover active across the gap
                        className="absolute left-0 top-full z-50 pt-3"
                      >
                        <div className="min-w-[260px] rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                          {courses.map((course) => (
                            <Link key={course.href} href={course.href} onClick={closeDesktopMenu} className={dropdownLink}>
                              {course.label}
                            </Link>
                          ))}

                          {/* Generative AI flyout */}
                          <div
                            className="relative"
                            onMouseEnter={() => setGenAiOpen(true)}
                            onMouseLeave={() => setGenAiOpen(false)}
                          >
                            <button
                              type="button"
                              onClick={() => setGenAiOpen(true)}
                              aria-expanded={genAiOpen}
                              className={`flex w-full items-center justify-between gap-3 text-left ${dropdownLink}`}
                            >
                              {GEN_AI_LABEL}
                              <ChevronRight size={16} />
                            </button>

                            {genAiOpen && (
                              <div className="absolute left-full top-0 -mt-2 pl-1">
                                <div className="min-w-[280px] rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                                  {genAiCourses.map((course) => (
                                    <Link key={course.href} href={course.href} onClick={closeDesktopMenu} className={dropdownLink}>
                                      {course.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          <Link
                            href="/courses"
                            onClick={closeDesktopMenu}
                            className="block border-t border-gray-100 px-4 py-2.5 text-sm font-semibold text-orange-600 hover:bg-blue-50"
                          >
                            All Courses
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {menuLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`font-medium text-gray-800 transition-colors hover:text-blue-600 ${isScrolled ? "text-sm" : "text-sm xl:text-base"}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/admission-form"
                className={`hidden rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 font-semibold text-white shadow-md transition-all hover:from-orange-600 hover:to-orange-700 hover:shadow-lg sm:inline-flex ${
                  isScrolled ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm lg:px-5"
                }`}
              >
                Admission Form
              </Link>

              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg p-2 text-gray-800 transition hover:bg-gray-100 lg:hidden"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-gray-200 bg-white lg:hidden"
            >
              <div className="mx-auto flex max-h-[65vh] max-w-7xl flex-col gap-2 overflow-y-auto px-4 py-4">
                <div className="shrink-0 overflow-hidden rounded-lg border border-gray-100">
                  <button
                    type="button"
                    onClick={() => setMobileCoursesOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-sm font-medium text-white"
                  >
                    Courses
                    <ChevronDown size={18} className={`transition-transform ${mobileCoursesOpen ? "rotate-180" : ""}`} />
                  </button>

                  {mobileCoursesOpen && (
                    <div className="border-t border-gray-100 bg-gray-50">
                      {courses.map((course) => (
                        <Link key={course.href} href={course.href} onClick={closeMobileMenu} className={`px-4 ${mobileLink}`}>
                          {course.label}
                        </Link>
                      ))}

                      <button
                        type="button"
                        onClick={() => setMobileGenAiOpen((prev) => !prev)}
                        aria-expanded={mobileGenAiOpen}
                        className={`flex w-full items-center justify-between px-4 text-left ${mobileLink}`}
                      >
                        {GEN_AI_LABEL}
                        <ChevronDown size={16} className={`transition-transform ${mobileGenAiOpen ? "rotate-180" : ""}`} />
                      </button>

                      {mobileGenAiOpen &&
                        genAiCourses.map((course) => (
                          <Link key={course.href} href={course.href} onClick={closeMobileMenu} className={`bg-white pl-8 pr-4 ${mobileLink}`}>
                            {course.label}
                          </Link>
                        ))}

                      <Link href="/courses" onClick={closeMobileMenu} className="block px-4 py-3 text-sm font-semibold text-orange-600">
                        All Courses
                      </Link>
                    </div>
                  )}
                </div>

                {menuLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="block shrink-0 rounded-lg border border-gray-100 px-4 py-3 text-sm font-medium text-gray-800 hover:bg-blue-50 hover:text-blue-600"
                  >
                    {item.label}
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={openAdmissionModal}
                  className="mt-3 w-full shrink-0 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-md"
                >
                  Quick Enquiry
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Admission / Enquiry Modal */}
      <AnimatePresence>
        {isAdmissionOpen && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 px-4 py-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAdmissionModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-[30px] border-t-4 border-orange-500 bg-white px-6 pb-8 pt-7 shadow-2xl sm:px-10"
            >
              <button
                type="button"
                onClick={closeAdmissionModal}
                className="absolute right-5 top-5 text-gray-400 transition hover:text-gray-700"
                aria-label="Close"
              >
                <X size={28} />
              </button>

              <h2 className="mb-8 text-center text-xl font-bold text-[#1E3A8A] sm:text-2xl">
                Kindly Fill The Form And
                <br />
                Attach Required Documents
              </h2>

              <form onSubmit={handleSubmit} className="divide-y divide-gray-200">
                <div className="py-3">
                  <input type="text" name="name" placeholder="Name*" value={formData.name} onChange={handleChange} className={inputClass} />
                </div>

                <div className="grid grid-cols-[80px_1fr] items-center gap-2 py-3">
                  <span className="text-base text-gray-500">+91</span>
                  <input type="tel" name="phone" placeholder="Phone Number*" value={formData.phone} onChange={handleChange} className={inputClass} />
                </div>

                <div className="py-3">
                  <input type="email" name="email" placeholder="Email*" value={formData.email} onChange={handleChange} className={inputClass} />
                </div>

                <div className="py-3">
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} className={inputClass} />
                </div>

                <div className="py-3">
                  <select name="branch" value={formData.branch} onChange={handleChange} className={inputClass}>
                    <option value="">Select Branch*</option>
                    {branches.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="py-3">
                  <select name="course" value={formData.course} onChange={handleChange} className={inputClass}>
                    <option value="">Select Course*</option>
                    {courses.map((c) => (
                      <option key={c.href} value={c.label}>{c.label}</option>
                    ))}
                    <optgroup label={GEN_AI_LABEL}>
                      {genAiCourses.map((c) => (
                        <option key={c.href} value={c.label}>{c.label}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div className="py-3">
                  <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} className={inputClass} />
                </div>

                <div className="py-3">
                  <input type="text" name="country" placeholder="Country" value={formData.country} onChange={handleChange} className={inputClass} />
                </div>

                {[
                  { title: "Upload ID Proof", file: idProof, setFile: setIdProof, accept: undefined },
                  { title: "Upload Photo", file: photo, setFile: setPhoto, accept: "image/*" },
                ].map(({ title, file, setFile, accept }) => (
                  <div key={title} className="py-4">
                    <p className="mb-2 text-sm text-gray-500">{title}</p>
                    <div className="flex items-center gap-3">
                      <label className="inline-flex cursor-pointer items-center rounded-md border border-gray-300 bg-gray-50 px-3 py-1.5 text-sm text-gray-700 transition hover:bg-gray-100">
                        Choose File
                        <input
                          type="file"
                          accept={accept}
                          className="hidden"
                          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                        />
                      </label>
                      <span className="text-sm text-gray-400">{file?.name ?? "No file chosen"}</span>
                    </div>
                  </div>
                ))}

                <div className="py-3">
                  <textarea
                    name="message"
                    placeholder="Message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    className={`resize-y ${inputClass}`}
                  />
                </div>

                <div className="pt-6 text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-w-[200px] items-center justify-center rounded-full bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? "Submitting..." : "Apply Now!"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}