// "use client";


// import { motion, AnimatePresence } from "motion/react";
// import Link from "next/link";
// // Warning: unhandled react-router-dom imports: Links
// ;
// import {
//   Phone,
//   Menu,
//   ChevronDown,
//   X,
//   Facebook,
//   Instagram,
//   Linkedin,
// } from "lucide-react";
// import { useState, type ChangeEvent, type FormEvent } from "react";
// import emailjs from "@emailjs/browser";

// type FormData = {
//   name: string;
//   email: string;
//   phone: string;
//   branch: string;
//   course: string;
//   dob: string;
//   address: string;
//   country: string;
//   message: string;
// };

// const branches = ["New Delhi", "Noida", "Gurgaon"];

// const courses = [
//   "Business Analytics",
//   "Data Analytics",
//   "Data Science",
//   "Digital Marketing",
//   "Cloud Computing",
//   "Financial Modelling",
// ];

// const initialFormData: FormData = {
//   name: "",
//   email: "",
//   phone: "",
//   branch: "",
//   course: "",
//   dob: "",
//   address: "",
//   country: "",
//   message: "",
// };

// export function Navigation() {
//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

//   const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [formData, setFormData] = useState<FormData>(initialFormData);
//   const [idProof, setIdProof] = useState<File | null>(null);
//   const [photo, setPhoto] = useState<File | null>(null);



//   const menuItems = [
//   {
//     label: "Courses",
//     submenu: [
//       {
//         label: "Business Analytics",
//         href: "/business-analytics-course-delhi",
//       },
//       {
//         label: "Data Analytics",
//         href: "/data-analytics-courses-online-delhi",
//       },
//       {
//         label: "Data Science",
//         href: "/data-science-course-online-with-placement-delhi",
//       },
//       {
//         label: "Digital Marketing",
//         href: "/best-online-digital-marketing-courses-delhi",
//       },
//       {
//         label: "Cloud Computing",
//         href: "/cloud-computing-online-courses-delhi",
//       },
//       {
//         label: "Financial Modelling",
//         href: "/financial-modelling-course-delhi",
//       },
//       // {
//       //   label: "All Courses",
//       //   href: "/courses",
//       // },
//     ],
//   },
//   { label: "About Us", href: "/about" },
//   { label: "Our Placement", href: "/our-placement" },
//   { label: "Testimonials", href: "/testimonials" },
//   { label: "Blog", href: "/blog" },
//   { label: "Contact Us", href: "/contact" },
// ];
//   const toggleMobileDropdown = (label: string) => {
//     setMobileDropdown((prev) => (prev === label ? null : label));
//   };

//   const openAdmissionModal = () => {
//     setIsAdmissionOpen(true);
//     setMobileMenuOpen(false);
//   };

//   const closeAdmissionModal = () => {
//     setIsAdmissionOpen(false);
//   };

//   const handleChange = (
//     e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;

//     if (name === "phone") {
//       const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
//       setFormData((prev) => ({ ...prev, [name]: digitsOnly }));
//       return;
//     }

//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const validateForm = () => {
//     if (!formData.name.trim()) {
//       alert("Please enter your name.");
//       return false;
//     }

//     if (!formData.email.trim()) {
//       alert("Please enter your email.");
//       return false;
//     }

//     const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
//     if (!emailValid) {
//       alert("Please enter a valid email address.");
//       return false;
//     }

//     if (!/^\d{10}$/.test(formData.phone)) {
//       alert("Please enter a valid 10-digit phone number.");
//       return false;
//     }

//     if (!formData.branch) {
//       alert("Please select a branch.");
//       return false;
//     }

//     if (!formData.course) {
//       alert("Please select a course.");
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!validateForm()) return;

//     try {
//       setIsSubmitting(true);

//       await emailjs.send(
//         // "service_9wy2qne",
//         "service_zhc3cgb",
//         // "template_zhft31g",
//         "template_v5ztv1g",
//         {
//           name: formData.name,
//           email: formData.email,
//           phone: `+91 ${formData.phone}`,
//           branch: formData.branch,
//           course: formData.course,
//           dob: formData.dob || "Not provided",
//           address: formData.address || "Not provided",
//           country: formData.country || "Not provided",
//           message: formData.message || "No message",
//         },
//         // "XKdZzbPy_lEgV5QfF"
//         "n7XPQ7McCeA3-ALs9"
//       );

//       alert("Your enquiry has been submitted successfully.");
//       setFormData(initialFormData);
//       setIdProof(null);
//       setPhoto(null);
//       closeAdmissionModal();
//     } catch (error) {
//       console.error("EmailJS Error:", error);
//       alert("Something went wrong while sending the form. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
//         <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
//           <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-2 sm:flex-row sm:items-center sm:justify-between">
//   {/* Phone Number */}
//   <div className="flex items-center justify-center gap-2 text-xs sm:justify-start sm:text-sm">
//     <Phone size={14} />
//     <a
//       href="tel:9711709644"
//       className="transition-colors hover:text-blue-200"
//     >
//       For Enquiry: 9711709644
//     </a>
//   </div>

//   {/* Pay Now Button */}
//   <div className="flex justify-center sm:justify-center">
//     <a
//       href="https://forms.eduqfix.com/lsaof/add"
//       target="_blank"
//       rel="noopener noreferrer"
//       className="
//         inline-flex items-center justify-center
//         w-full max-w-[220px] sm:w-auto
//         bg-orange-500
//         px-6 py-2.5
//         rounded-md
//         font-semibold text-white text-sm
//         shadow-[0_0_15px_rgba(249,115,22,0.5)]
//         hover:shadow-[0_0_25px_rgba(249,115,22,0.8)]
//         transition-all duration-300
//         transform hover:-translate-y-0.5
//       "
//     >
//       Pay Now!
//     </a>
//   </div>

//   {/* Social Icons */}
//   <div className="hidden items-center justify-center gap-3 sm:flex sm:justify-end sm:gap-4">
//     {[
//       {
//         href: "https://www.facebook.com/people/Lone-Star-Academy/100087175243517/",
//         Icon: Facebook,
//         label: "Facebook",
//       },
//       {
//         href: "https://www.instagram.com/lonestaracademy_india?igshid=MDE2OWE1N2Q%3D",
//         Icon: Instagram,
//         label: "Instagram",
//       },
//       {
//         href: "https://www.linkedin.com/company/lonestaracademy-in/?viewAsMember=true",
//         Icon: Linkedin,
//         label: "LinkedIn",
//       },
//       {
//         href: "https://www.linkedin.com/company/lonestaracademy-in/?viewAsMember=true",
//         Icon: X,
//         label: "X",
//       },
//     ].map(({ href, Icon, label }) => (
//       <a
//         key={label}
//         href={href}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="rounded-full bg-white/10 p-1.5 transition-all hover:scale-105 hover:bg-white/20"
//         aria-label={label}
//       >
//         <Icon size={16} />
//       </a>
//     ))}
//   </div>
// </div>
//         </div>

   
//         <div className="mx-auto max-w-7xl px-4">
//   <div className="flex min-h-[72px] items-center justify-between gap-4 py-3">
//     <div className="flex items-center gap-6 lg:gap-12">
    
//       <Link href="/" className="flex shrink-0 items-center">
//         <img
//           src="/logo.jpeg"
//           alt="Lone Star Academy"
//           className="h-16 w-auto object-contain sm:h-20 md:h-24 lg:h-28"
//         />
//       </Link>

//       <div className="hidden items-center gap-6 lg:flex xl:gap-8">
//         {menuItems.map((item) => (
//           <div
//             key={item.label}
//             className="relative"
//             onMouseEnter={() =>
//               item.submenu && setActiveDropdown(item.label)
//             }
//             onMouseLeave={() => setActiveDropdown(null)}
//           >
//             {item.submenu ? (
//               <>
//                 <button
//                   type="button"
//                   onClick={() =>
//                     setActiveDropdown((prev) =>
//                       prev === item.label ? null : item.label
//                     )
//                   }
//                   className={`flex items-center gap-2 transition-all ${
//                     item.label === "Courses"
//                       ? "rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:from-orange-600 hover:to-orange-700 hover:shadow-lg"
//                       : "text-sm font-medium text-gray-800 hover:text-blue-600 xl:text-base"
//                   }`}
//                 >
//                   {item.label}
//                   <ChevronDown
//                     size={16}
//                     className={`transition-transform ${
//                       activeDropdown === item.label ? "rotate-180" : ""
//                     }`}
//                   />
//                 </button>

//                 <AnimatePresence>
//                   {activeDropdown === item.label && (
//                     <motion.div
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: 10 }}
//                       transition={{ duration: 0.2 }}
//                       className="absolute left-0 top-full z-50 mt-3 min-w-[240px] rounded-xl border border-gray-100 bg-white py-2 shadow-xl"
//                     >
//                       {item.submenu.map((sub) => (
//                         <Link
//                           key={sub.label}
//                           href={sub.href}
//                           className={`block px-4 py-2.5 text-sm transition-colors hover:bg-blue-50 hover:text-blue-600 ${
//                             sub.label === "All Courses"
//                               ? "border-t border-gray-100 font-semibold text-orange-600"
//                               : "text-gray-700"
//                           }`}
//                         >
//                           {sub.label}
//                         </Link>
//                       ))}
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </>
//             ) : (
//               <Link
//                 href={item.href || "/"}
//                 className="flex items-center gap-1 text-sm font-medium text-gray-800 transition-colors hover:text-blue-600 xl:text-base"
//               >
//                 {item.label}
//               </Link>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>

//     <div className="flex items-center gap-3">
//       <Link href="/admission-form">
//       <button
//         type="button"
//         // onClick={openAdmissionModal}
//         className="hidden rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:from-orange-600 hover:to-orange-700 hover:shadow-lg sm:inline-flex lg:px-5"
//       >
//         Admission Form
//       </button>
//       </Link>

//       <button
//         type="button"
//         className="inline-flex items-center justify-center rounded-lg p-2 text-gray-800 transition hover:bg-gray-100 lg:hidden"
//         onClick={() => setMobileMenuOpen((prev) => !prev)}
//         aria-label="Toggle menu"
//       >
//         {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//       </button>
//     </div>
//   </div>
// </div>
//         <AnimatePresence>
//           {mobileMenuOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: "auto" }}
//               exit={{ opacity: 0, height: 0 }}
//               transition={{ duration: 0.25 }}
//               className="overflow-hidden border-t border-gray-200 bg-white lg:hidden"
//             >
//               <div className="mx-auto max-w-7xl px-4 py-4">
//                 <div className="flex flex-col gap-2">
//                   {menuItems.map((item) => (
//                     <div
//                       key={item.label}
//                       className="overflow-hidden rounded-lg border border-gray-100"
//                     >
//                       {item.submenu ? (
//                         <>
//                           <button
//                             type="button"
//                             onClick={() => toggleMobileDropdown(item.label)}
//                             className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium ${
//                               item.label === "Courses"
//                                 ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
//                                 : "text-gray-800"
//                             }`}
//                           >
//                             <span>{item.label}</span>
//                             <ChevronDown
//                               size={18}
//                               className={`transition-transform ${
//                                 mobileDropdown === item.label ? "rotate-180" : ""
//                               }`}
//                             />
//                           </button>

//                           <AnimatePresence>
//                             {mobileDropdown === item.label && (
//                               <motion.div
//                                 initial={{ opacity: 0, height: 0 }}
//                                 animate={{ opacity: 1, height: "auto" }}
//                                 exit={{ opacity: 0, height: 0 }}
//                                 transition={{ duration: 0.25 }}
//                                 className="overflow-hidden border-t border-gray-100 bg-gray-50"
//                               >
//                                 {item.submenu.map((sub) => (
//                                   <Link
//                                     key={sub.label}
//                                     href={sub.href}
//                                     onClick={() => setMobileMenuOpen(false)}
//                                     className={`block px-4 py-3 text-sm transition-colors hover:bg-blue-50 hover:text-blue-600 ${
//                                       sub.label === "All Courses"
//                                         ? "font-semibold text-orange-600"
//                                         : "text-gray-600"
//                                     }`}
//                                   >
//                                     {sub.label}
//                                   </Link>
//                                 ))}
//                               </motion.div>
//                             )}
//                           </AnimatePresence>
//                         </>
//                       ) : (
//                         <Link
//                           href={item.href || "/"}
//                           onClick={() => setMobileMenuOpen(false)}
//                           className="block px-4 py-3 text-sm font-medium text-gray-800 transition-colors hover:bg-blue-50 hover:text-blue-600"
//                         >
//                           {item.label}
//                         </Link>
//                       )}
//                     </div>
//                   ))}

//                   <button
//                     type="button"
//                     onClick={openAdmissionModal}
//                     className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition-all hover:from-orange-600 hover:to-orange-700"
//                   >
//                     Quick Enquiry
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </nav>

//       {/* ── Admission / Enquiry Modal ── */}
//       <AnimatePresence>
//         {isAdmissionOpen && (
//           <motion.div
//             className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 px-4 py-4 backdrop-blur-sm"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             onClick={closeAdmissionModal}
//           >
//             <motion.div
//               initial={{ opacity: 0, scale: 0.95, y: 20 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.95, y: 20 }}
//               transition={{ duration: 0.25 }}
//               onClick={(e) => e.stopPropagation()}
//               className="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-[30px] border-t-4 border-orange-500 bg-white px-6 pb-8 pt-7 shadow-2xl sm:px-10"
//             >
//               {/* Close button */}
//               <button
//                 type="button"
//                 onClick={closeAdmissionModal}
//                 className="absolute right-5 top-5 text-gray-400 transition hover:text-gray-700"
//                 aria-label="Close"
//               >
//                 <X size={28} />
//               </button>

//               {/* Title */}
//               <h2 className="mb-1 text-center text-xl font-bold text-[#1E3A8A] sm:text-2xl">
//                 Kindly Fill The Form And
//               </h2>
//               <h2 className="mb-8 text-center text-xl font-bold text-[#1E3A8A] sm:text-2xl">
//                 Attach Required Documents
//               </h2>

//               <form onSubmit={handleSubmit} className="divide-y divide-gray-200">

//                 {/* Name */}
//                 <div className="py-3">
//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Name*"
//                     value={formData.name}
//                     onChange={handleChange}
//                     className="w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
//                   />
//                 </div>

//                 {/* Phone */}
//                 <div className="grid grid-cols-[80px_1fr] items-center gap-2 py-3">
//                   <span className="text-base text-gray-500">+91</span>
//                   <input
//                     type="tel"
//                     name="phone"
//                     placeholder="Phone Number*"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     className="w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
//                   />
//                 </div>

//                 {/* Email */}
//                 <div className="py-3">
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="Email*"
//                     value={formData.email}
//                     onChange={handleChange}
//                     className="w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
//                   />
//                 </div>

//                 {/* Date of Birth */}
//                 <div className="py-3">
//                   <input
//                     type="date"
//                     name="dob"
//                     value={formData.dob}
//                     onChange={handleChange}
//                     className="w-full border-0 bg-transparent py-1 text-base text-gray-500 outline-none focus:ring-0"
//                   />
//                 </div>

//                 {/* Branch */}
//                 <div className="py-3">
//                   <select
//                     name="branch"
//                     value={formData.branch}
//                     onChange={handleChange}
//                     className="w-full border-0 bg-transparent py-1 text-base text-gray-500 outline-none focus:ring-0"
//                   >
//                     <option value="">Select Branch</option>
//                     {branches.map((b) => (
//                       <option key={b} value={b}>{b}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Course */}
//                 <div className="py-3">
//                   <select
//                     name="course"
//                     value={formData.course}
//                     onChange={handleChange}
//                     className="w-full border-0 bg-transparent py-1 text-base text-gray-500 outline-none focus:ring-0"
//                   >
//                     <option value="">Select Course*</option>
//                     {courses.map((c) => (
//                       <option key={c} value={c}>{c}</option>
//                     ))}
//                   </select>
//                 </div>

//                 {/* Address */}
//                 <div className="py-3">
//                   <input
//                     type="text"
//                     name="address"
//                     placeholder="Address"
//                     value={formData.address}
//                     onChange={handleChange}
//                     className="w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
//                   />
//                 </div>

//                 {/* Country */}
//                 <div className="py-3">
//                   <input
//                     type="text"
//                     name="country"
//                     placeholder="Country"
//                     value={formData.country}
//                     onChange={handleChange}
//                     className="w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
//                   />
//                 </div>

//                 {/* Upload ID Proof */}
//                 <div className="py-4">
//                   <p className="mb-2 text-sm text-gray-500">Upload ID Proof</p>
//                   <div className="flex items-center gap-3">
//                     <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-gray-300 bg-gray-50 px-3 py-1.5 text-sm text-gray-700 transition hover:bg-gray-100">
//                       Choose File
//                       <input
//                         type="file"
//                         className="hidden"
//                         onChange={(e) => setIdProof(e.target.files?.[0] ?? null)}
//                       />
//                     </label>
//                     <span className="text-sm text-gray-400">
//                       {idProof?.name ?? "No file chosen"}
//                     </span>
//                   </div>
//                 </div>

//                 {/* Upload Photo */}
//                 <div className="py-4">
//                   <p className="mb-2 text-sm text-gray-500">Upload Photo</p>
//                   <div className="flex items-center gap-3">
//                     <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-gray-300 bg-gray-50 px-3 py-1.5 text-sm text-gray-700 transition hover:bg-gray-100">
//                       Choose File
//                       <input
//                         type="file"
//                         accept="image/*"
//                         className="hidden"
//                         onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
//                       />
//                     </label>
//                     <span className="text-sm text-gray-400">
//                       {photo?.name ?? "No file chosen"}
//                     </span>
//                   </div>
//                 </div>

//                 {/* Message */}
//                 <div className="py-3">
//                   <textarea
//                     name="message"
//                     placeholder="Message"
//                     rows={3}
//                     value={formData.message}
//                     onChange={handleChange}
//                     className="w-full resize-y border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
//                   />
//                 </div>

//                 {/* Submit */}
//                 <div className="pt-6 text-center">
//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="inline-flex min-w-[200px] items-center justify-center rounded-full bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
//                   >
//                     {isSubmitting ? "Submitting..." : "Apply Now!"}
//                   </button>
//                 </div>

//               </form>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

"use client";

import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import {
  Phone,
  Menu,
  ChevronDown,
  X,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";
import { useState, type ChangeEvent, type FormEvent, useEffect } from "react";
import emailjs from "@emailjs/browser";
import axios from "axios";
import { BASE_URL } from "../../../utils/baseUrl";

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

// const courses = [
//   "Business Analytics",
//   "Data Analytics",
//   "Data Science",
//   "Digital Marketing",
//   "Cloud Computing",
//   "Financial Modelling",
// ];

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

export function Navigation() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [idProof, setIdProof] = useState<File | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  // const[courseTitle,setCourseTitle]=useState(null);
  // const[courses,setCourses]=useState(null);
  const [courses, setCourses] = useState<
  { title: string; slug: string }[]
>([]);
  const[courseSlug,setCourseSlug]=useState(null);



// const getAllCourses = async () => {
//   try {
//     const response = await axios.get(`${BASE_URL}/api/courses`);
//     console.log("slugs",response.data.map(
//       (course: { slug: string; name: string }) => ({
//         slug: course.slug,
//         title: course.name,
//       })
//     ));
//      setCourseTitle(response.data[0].name);
//     setCourseSlug(response.data[0].slug);
//     return response.data.map(
//       (course: { slug: string; name: string }) => ({
//         slug: course.slug,
//         title: course.name,
//       })
//     );
//   } catch (err) {
//     console.error("Error fetching courses:", err);
//     return [];
//   }
// };
const getCourses = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/api/courses`);
    console.log("resposne",response.data.map((course: any) => ({
        title: course.name,
        slug: course.slug,
      })))
    setCourses(
      response.data.map((course: any) => ({
        title: course.name,
        slug: course.slug,
      }))
    );
  } catch (err) {
    console.error(err);
  }
};

useEffect(() => {
  getCourses();
}, []);


  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getShortTitle = (title) => {
  let short = title.split("|")[0].trim();

  short = short
    .replace(/\s+in\s+.*$/i, "") // "in Delhi..." ke baad remove
    .replace(/\bCourses?\b.*$/i, "") // "Course/Courses" ke baad remove
    .replace(/\bTraining\b.*$/i, "") // "Training" ke baad remove
    .trim();

  // Agar title "Best Online" se start hota hai to remove kar do
  short = short.replace(/^Best\s+Online\s+/i, "");
  short = short.replace(/^Online\s+/i, "");
  short = short.replace(/^Best\s+/i, "");

  return short.trim();
};

  // const menuItems = [
  //   {
  //     label: "Courses",
  //     submenu: [
  //       {
  //         label: "Business Analytics",
  //         href: "/business-analytics-course-delhi",
  //       },
  //       {
  //         label: "Data Analytics",
  //         href: "/data-analytics-courses-online-delhi",
  //       },
  //       {
  //         label: "Data Science",
  //         href: "/data-science-course-online-with-placement-delhi",
  //       },
  //       {
  //         label: "Digital Marketing",
  //         href: "/best-online-digital-marketing-courses-delhi",
  //       },
  //       {
  //         label: "Cloud Computing",
  //         href: "/cloud-computing-online-courses-delhi",
  //       },
  //       {
  //         label: "Financial Modelling",
  //         href: "/financial-modelling-course-delhi",
  //       },
  //       {
  //         label:"All Courses",
  //         href:"/courses"
  //       },
        
  //     ],
  //   },
  //   { label: "About Us", href: "/about" },
  //   { label: "Our Placement", href: "/our-placement" },
  //   { label: "Testimonials", href: "/testimonials" },
  //   { label: "Blog", href: "/blog" },
  //   { label: "Contact Us", href: "/contact" },
  //   //  {
  //   //       label:"Careers",
  //   //       href:"/careers"
  //   //     }
  // ];
//   const menuItems = [
//   {
//     label: "Courses",
//     submenu: [
//       ...courses?.map((course) => ({
//         label: course.title,
//         href: `/${course.slug}`,
//       })),
//       {
//         label: "All Courses",
//         href: "/courses",
//       },
//     ],
//   },
//   { label: "About Us", href: "/about" },
//   { label: "Our Placement", href: "/our-placement" },
//   { label: "Testimonials", href: "/testimonials" },
//   { label: "Blog", href: "/blog" },
//   { label: "Contact Us", href: "/contact" },
// ];
//   const getShortTitle = (title) => {
//   let short = title.split("|")[0].trim();

//   // "Course", "Courses", "Training", "Online", "Certification" se pehle ka part le lo
//   short = short.split(
//     /\s+(Courses?|Course|Training|Online|Certification|Classes?)\b/i
//   )[0];

//   return short.trim();
// };
//   const menuItems = [
//   // {
//   //   label: "Courses",
//   //   submenu: [
//   //     ...(courses?.map((course) => ({
//   //       label:
//   //         course.title.length > 35
//   //           ? course.title.slice(0, 30) + ""
//   //           : course.title,
//   //       href: `/${course.slug}`,
//   //     })) || []),
//   //     {
//   //       label: "All Courses",
//   //       href: "/courses",
//   //     },
//   //   ],
//   // },
//   {
//     label: "Courses",
//     submenu: [
//       ...(courses?.map((course) => ({
//         label: getShortTitle(course.title),
//         href: `/${course.slug}`,
//       })) || []),
//       {
//         label: "All Courses",
//         href: "/courses",
//       },
//     ],
//   },
//   { label: "About Us", href: "/about" },
//   { label: "Our Placement", href: "/our-placement" },
//   { label: "Testimonials", href: "/testimonials" },
//   { label: "Blog", href: "/blog" },
//   { label: "Contact Us", href: "/contact" },
// ];


const menuItems = [
  {
    label: "Courses",
    submenu: [
      ...(courses?.map((course) => ({
        label: getShortTitle(course.title),
        href: `/${course.slug}`,
      })) || []),
       {
        label: "Data Science with Gen AI",
        href: "/data-science-with-gen-ai-course-in-delhi/",
      },
      {
        label: "Data Analytics with Gen AI",
        href: "/data-analytics-with-gen-ai-course-delhi/",
      },
       {
        label: "Business Analytics with Gen AI",
        href: "/business-analytics-with-gen-ai-course-in-delhi/",
      },
      {
        label: "Digital Marketing with Gen AI",
        href: "/digital-marketing-course-with-gen-ai-in-delhi/",
      },
      {
        label: "All Courses",
        href: "/courses",
      },
     
    ],
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Our Placement",
    href: "/our-placement",
  },
  {
    label: "Testimonials",
    href: "/testimonials",
  },
  {
    label: "Blog",
    href: "/blog",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
];

const toggleMobileDropdown = (label: string) => {
    setMobileDropdown((prev) => (prev === label ? null : label));
  };

  const openAdmissionModal = () => {
    setIsAdmissionOpen(true);
    setMobileMenuOpen(false);
  };

  const closeAdmissionModal = () => {
    setIsAdmissionOpen(false);
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setFormData((prev) => ({ ...prev, [name]: digitsOnly }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      alert("Please enter your name.");
      return false;
    }

    if (!formData.email.trim()) {
      alert("Please enter your email.");
      return false;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
    if (!emailValid) {
      alert("Please enter a valid email address.");
      return false;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return false;
    }

    if (!formData.branch) {
      alert("Please select a branch.");
      return false;
    }

    if (!formData.course) {
      alert("Please select a course.");
      return false;
    }

    return true;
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
      <nav className={`sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm transition-all duration-300 ${
        isScrolled ? "py-0" : ""
      }`}>
        <div className={`bg-gradient-to-r from-blue-900 to-blue-800 text-white transition-all duration-300 ${
          isScrolled ? "py-1" : ""
        }`}>
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-2 sm:flex-row sm:items-center sm:justify-between">
            {/* Phone Number */}
            <div className="flex items-center justify-center gap-2 text-xs sm:justify-start sm:text-sm">
              <Phone size={14} />
              <a
                href="tel:9711709644"
                className="transition-colors hover:text-blue-200"
              >
                For Enquiry: 9711709644
              </a>
            </div>

            {/* Pay Now Button */}
            <div className="flex justify-center sm:justify-center">
              <a
                href="https://forms.eduqfix.com/lsaof/add"
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  inline-flex items-center justify-center
                  w-full max-w-[220px] sm:w-auto
                  bg-orange-500
                  rounded-md
                  font-semibold text-white text-sm
                  shadow-[0_0_15px_rgba(249,115,22,0.5)]
                  hover:shadow-[0_0_25px_rgba(249,115,22,0.8)]
                  transition-all duration-300
                  transform hover:-translate-y-0.5
                  ${isScrolled ? "px-4 py-1.5" : "px-6 py-2.5"}
                `}
              >
                Pay Now!
              </a>
            </div>

            {/* Social Icons */}
            <div className="hidden items-center justify-center gap-3 sm:flex sm:justify-end sm:gap-4">
              {[
                {
                  href: "https://www.facebook.com/people/Lone-Star-Academy/100087175243517/",
                  Icon: Facebook,
                  label: "Facebook",
                },
                {
                  href: "https://www.instagram.com/lonestaracademy_india?igshid=MDE2OWE1N2Q%3D",
                  Icon: Instagram,
                  label: "Instagram",
                },
                {
                  href: "https://www.linkedin.com/company/lonestaracademy/home",
                  Icon: Linkedin,
                  label: "LinkedIn",
                },
                {
                  href: "https://x.com/AcademyLon37830",
                  Icon: X,
                  label: "X",
                },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`rounded-full bg-white/10 transition-all hover:scale-105 hover:bg-white/20 ${
                    isScrolled ? "p-1" : "p-1.5"
                  }`}
                  aria-label={label}
                >
                  <Icon size={isScrolled ? 14 : 16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4">
          <div className={`flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? "min-h-[60px] py-2" : "min-h-[72px] py-3"
          }`}>
            <div className="flex items-center gap-6 lg:gap-12">
              <Link href="/" className="flex shrink-0 items-center">
                <img
                  src="/logo.jpeg"
                  alt="Lone Star Academy"
                  className={`object-contain transition-all duration-300 ${
                    isScrolled 
                      ? "h-12 w-auto sm:h-14 md:h-16 lg:h-20" 
                      : "h-16 w-auto sm:h-20 md:h-24 lg:h-28"
                  }`}
                />
              </Link>

              <div className="hidden items-center gap-6 lg:flex xl:gap-8">
                {menuItems?.map((item) => (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() =>
                      item.submenu && setActiveDropdown(item.label)
                    }
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {item.submenu ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveDropdown((prev) =>
                              prev === item.label ? null : item.label
                            )
                          }
                          className={`flex items-center gap-2 transition-all ${
                            item.label === "Courses"
                              ? `rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md hover:from-orange-600 hover:to-orange-700 hover:shadow-lg ${
                                  isScrolled 
                                    ? "px-3 py-1.5 text-xs" 
                                    : "px-5 py-2.5 text-sm"
                                }`
                              : `font-medium text-gray-800 hover:text-blue-600 ${
                                  isScrolled ? "text-sm" : "text-sm xl:text-base"
                                }`
                          }`}
                        >
                          {item.label}
                          <ChevronDown
                            size={isScrolled ? 14 : 16}
                            className={`transition-transform ${
                              activeDropdown === item.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {activeDropdown === item.label && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute left-0 top-full z-50 mt-3 min-w-[240px] rounded-xl border border-gray-100 bg-white py-2 shadow-xl"
                            >
                              {item.submenu.map((sub) => (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  className={`block px-4 py-2.5 text-sm transition-colors hover:bg-blue-50 hover:text-blue-600 ${
                                    sub.label === "All Courses"
                                      ? "border-t border-gray-100 font-semibold text-orange-600"
                                      : "text-gray-700"
                                  }`}
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href || "/"}
                        className={`flex items-center gap-1 font-medium text-gray-800 transition-colors hover:text-blue-600 ${
                          isScrolled ? "text-sm" : "text-sm xl:text-base"
                        }`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/admission-form">
                <button
                  type="button"
                  className={`hidden rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 font-semibold text-white shadow-md transition-all hover:from-orange-600 hover:to-orange-700 hover:shadow-lg sm:inline-flex ${
                    isScrolled 
                      ? "px-3 py-1.5 text-xs" 
                      : "px-4 py-2.5 text-sm lg:px-5"
                  }`}
                >
                  Admission Form
                </button>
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

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-gray-200 bg-white lg:hidden"
            >
              <div className="mx-auto max-w-7xl px-4 py-4">
                <div className="flex flex-col gap-2">
                  {menuItems.map((item) => (
                    <div
                      key={item.label}
                      className="overflow-hidden rounded-lg border border-gray-100"
                    >
                      {item.submenu ? (
                        <>
                          <button
                            type="button"
                            onClick={() => toggleMobileDropdown(item.label)}
                            className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium ${
                              item.label === "Courses"
                                ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                                : "text-gray-800"
                            }`}
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              size={18}
                              className={`transition-transform ${
                                mobileDropdown === item.label ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <AnimatePresence>
                            {mobileDropdown === item.label && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden border-t border-gray-100 bg-gray-50"
                              >
                                {item.submenu.map((sub) => (
                                  <Link
                                    key={sub.label}
                                    href={sub.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`block px-4 py-3 text-sm transition-colors hover:bg-blue-50 hover:text-blue-600 ${
                                      sub.label === "All Courses"
                                        ? "font-semibold text-orange-600"
                                        : "text-gray-600"
                                    }`}
                                  >
                                    {sub.label}
                                  </Link>
                                ))}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={item.href || "/"}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-4 py-3 text-sm font-medium text-gray-800 transition-colors hover:bg-blue-50 hover:text-blue-600"
                        >
                          {item.label}
                        </Link>
                      )}
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={openAdmissionModal}
                    className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-3 text-sm font-semibold text-white shadow-md transition-all hover:from-orange-600 hover:to-orange-700"
                  >
                    Quick Enquiry
                  </button>
                </div>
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
              {/* Close button */}
              <button
                type="button"
                onClick={closeAdmissionModal}
                className="absolute right-5 top-5 text-gray-400 transition hover:text-gray-700"
                aria-label="Close"
              >
                <X size={28} />
              </button>

              {/* Title */}
              <h2 className="mb-1 text-center text-xl font-bold text-[#1E3A8A] sm:text-2xl">
                Kindly Fill The Form And
              </h2>
              <h2 className="mb-8 text-center text-xl font-bold text-[#1E3A8A] sm:text-2xl">
                Attach Required Documents
              </h2>

              <form onSubmit={handleSubmit} className="divide-y divide-gray-200">
                {/* Name */}
                <div className="py-3">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name*"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
                  />
                </div>

                {/* Phone */}
                <div className="grid grid-cols-[80px_1fr] items-center gap-2 py-3">
                  <span className="text-base text-gray-500">+91</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number*"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
                  />
                </div>

                {/* Email */}
                <div className="py-3">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email*"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
                  />
                </div>

                {/* Date of Birth */}
                <div className="py-3">
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="w-full border-0 bg-transparent py-1 text-base text-gray-500 outline-none focus:ring-0"
                  />
                </div>

                {/* Branch */}
                <div className="py-3">
                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    className="w-full border-0 bg-transparent py-1 text-base text-gray-500 outline-none focus:ring-0"
                  >
                    <option value="">Select Branch</option>
                    {branches.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                {/* Course */}
                <div className="py-3">
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="w-full border-0 bg-transparent py-1 text-base text-gray-500 outline-none focus:ring-0"
                  >
                    <option value="">Select Course*</option>
                    {courses.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Address */}
                <div className="py-3">
                  <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
                  />
                </div>

                {/* Country */}
                <div className="py-3">
                  <input
                    type="text"
                    name="country"
                    placeholder="Country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
                  />
                </div>

                {/* Upload ID Proof */}
                <div className="py-4">
                  <p className="mb-2 text-sm text-gray-500">Upload ID Proof</p>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-gray-300 bg-gray-50 px-3 py-1.5 text-sm text-gray-700 transition hover:bg-gray-100">
                      Choose File
                      <input
                        type="file"
                        className="hidden"
                        onChange={(e) => setIdProof(e.target.files?.[0] ?? null)}
                      />
                    </label>
                    <span className="text-sm text-gray-400">
                      {idProof?.name ?? "No file chosen"}
                    </span>
                  </div>
                </div>

                {/* Upload Photo */}
                <div className="py-4">
                  <p className="mb-2 text-sm text-gray-500">Upload Photo</p>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-gray-300 bg-gray-50 px-3 py-1.5 text-sm text-gray-700 transition hover:bg-gray-100">
                      Choose File
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
                      />
                    </label>
                    <span className="text-sm text-gray-400">
                      {photo?.name ?? "No file chosen"}
                    </span>
                  </div>
                </div>

                {/* Message */}
                <div className="py-3">
                  <textarea
                    name="message"
                    placeholder="Message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full resize-y border-0 bg-transparent py-1 text-base text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0"
                  />
                </div>

                {/* Submit */}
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