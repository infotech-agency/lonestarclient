"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  { name: "Aman Gupta", course: "Data Science", company: "Amazon", rating: 5, text: "Lone Star Academy transformed my career. Within 3 months of completing the Data Science course, I landed a job at Amazon with a 3x salary hike.", avatar: "AG" },
  { name: "Sneha Patel", course: "Digital Marketing", company: "Flipkart", rating: 5, text: "The digital marketing course was comprehensive and practical. The trainers have real industry experience and the placement support was excellent.", avatar: "SP" },
  { name: "Rahul Mehra", course: "Business Analytics", company: "Deloitte", rating: 5, text: "Best analytics institute in Delhi. The Power BI and Tableau training was world-class. Got placed in Deloitte thanks to their interview prep sessions.", avatar: "RM" },
  { name: "Priya Sharma", course: "Cloud Computing", company: "TCS", rating: 5, text: "I had zero cloud knowledge before joining. After 80 days of training, I passed my AWS Solutions Architect exam and got a great job in TCS.", avatar: "PS" },
  { name: "Vikas Kumar", course: "Data Analytics", company: "Infosys", rating: 4, text: "Quality training with practical projects. The SQL and Python modules were exceptional. Highly recommend to anyone looking to enter data analytics.", avatar: "VK" },
  { name: "Ankita Singh", course: "Data Science", company: "Wipro", rating: 5, text: "The machine learning project experience helped me crack interviews at 3 top companies. I chose Wipro and I'm loving every day of my new career.", avatar: "AS" },
  { name: "Mohit Verma", course: "Digital Marketing", company: "Publicis", rating: 5, text: "From a fresher to a Digital Marketing Executive in 2 months. The Google certification training and agency internship were game changers.", avatar: "MV" },
  { name: "Ritika Jain", course: "Business Analytics", company: "EY", rating: 5, text: "Amazing trainers and curriculum. Lone Star Academy's placement team worked tirelessly to get me interviews. Now working at EY as a Business Analyst.", avatar: "RJ" },

    // New Testimonials
  { name: "Karan Malhotra", course: "Cloud Computing", company: "Accenture", rating: 5, text: "The Cloud Computing program gave me strong hands-on experience with AWS, Docker and real deployment projects. The mock interviews helped me confidently prepare for my first cloud role.", avatar: "KM" },

  { name: "Neha Kapoor", course: "Data Analytics", company: "HCLTech", rating: 5, text: "The practical approach made learning SQL, Excel and Power BI much easier. Working on real-world dashboards helped me build a strong portfolio for data analyst interviews.", avatar: "NK" },

  { name: "Arjun Bansal", course: "Data Science", company: "Capgemini", rating: 5, text: "The Data Science course covered Python, machine learning and projects in a very structured way. The mentors were always available to clear doubts and guide me during interview preparation.", avatar: "AB" },

  { name: "Simran Kaur", course: "Digital Marketing", company: "Dentsu", rating: 5, text: "I learned SEO, Google Ads, social media marketing and analytics through practical assignments. The agency-style projects gave me the confidence to start my career in digital marketing.", avatar: "SK" },

  // More Testimonials
{
  name: "Rahul Sharma",
  course: "Full Stack Development",
  company: "TCS",
  rating: 5,
  text: "The Full Stack Development program helped me master React, Node.js and MongoDB through hands-on projects. The structured curriculum and mentor guidance helped me prepare for real-world development challenges.",
  avatar: "RS"
},

{
  name: "Priya Verma",
  course: "Python Programming",
  company: "Infosys",
  rating: 5,
  text: "The practical Python sessions made complex concepts easy to understand. Working on real projects and receiving personalized feedback helped me improve my coding skills and build confidence for technical interviews.",
  avatar: "PV"
},

{
  name: "Rohit Mehta",
  course: "Financial Modeling",
  company: "Wipro",
  rating: 5,
  text: "The cybersecurity training provided hands-on exposure to network security, ethical hacking and vulnerability assessment. The practical labs and expert mentorship helped me understand industry practices and prepare for my career.",
  avatar: "RM"
},

{
  name: "Ananya Singh",
  course: "Data Analyst",
  company: "Accenture",
  rating: 5,
  text: "The UI/UX course helped me understand user research, wireframing and prototyping using Figma. Working on real design projects helped me create a professional portfolio and approach design challenges with confidence.",
  avatar: "AS"
},
{
  name: "Arjun Sharma",
  course: "Digital Marketing",
  company: "TCS",
  rating: 5,
  text: "The full stack development course provided a strong foundation in frontend and backend technologies. Building real-world projects helped me understand application development and improve my problem-solving skills.",
  avatar: "AS"
},

{
  name: "Neha Gupta",
  course: "Data Science",
  company: "Capgemini",
  rating: 5,
  text: "The data science training made Python, data analysis and machine learning concepts easy to understand. Practical assignments and project-based learning helped me gain confidence in working with real datasets.",
  avatar: "NG"
},

{
  name: "Vikram Patel",
  course: "Cloud Computing",
  company: "Accenture",
  rating: 5,
  text: "The cloud computing course offered valuable hands-on experience with cloud infrastructure, deployment and essential cloud services. The practical sessions helped me understand real-world cloud environments and strengthen my technical knowledge.",
  avatar: "VP"
},

{
  name: "Sneha Kapoor",
  course: "Python Programming",
  company: "Wipro",
  rating: 5,
  text: "The Java programming sessions explained core concepts, object-oriented programming and coding practices in a simple way. Regular coding exercises and instructor guidance helped me improve my programming skills and prepare for technical interviews.",
  avatar: "SK"
},

{
  name: "Aarav Sharma",
  course: "Data Analytics",
  company: "Deloitte",
  rating: 5,
  text: "The practical sessions helped me understand Excel, SQL and Power BI step by step. Building dashboards with real datasets improved my confidence in analysing data and explaining the findings clearly.",
  avatar: "AS"
},
{
  name: "Priya Mehta",
  course: "Full Stack Development",
  company: "Infosys",
  rating: 5,
  text: "Working on frontend and backend projects helped me understand how a complete web application works. The coding assignments and feedback from trainers made it easier to connect React, Node.js and databases.",
  avatar: "PM"
},
{
  name: "Rohan Verma",
  course: "Digital Marketing",
  company: "Cognizant",
  rating: 5,
  text: "The course helped me understand SEO, Google Ads and social media campaigns through practical tasks. Creating campaign plans and reviewing performance reports gave me a clearer understanding of how to measure marketing results.",
  avatar: "RV"
},
{
  name: "Ishita Singh",
  course: "Python Programming",
  company: "TCS",
  rating: 5,
  text: "I started with little coding experience, and the structured lessons helped me build a strong foundation in Python. Regular exercises and small projects made functions, data structures and problem-solving easier to understand.",
  avatar: "IS"
},
{
  name: "Aditya Malhotra",
  course: "Cybersecurity",
  company: "Tech Mahindra",
  rating: 5,
  text: "The cybersecurity training provided a great balance of theoretical knowledge and practical labs. Learning network security, ethical hacking and vulnerability assessment helped me develop the skills needed for real-world security challenges.",
  avatar: "AM"
},
{
  name: "Kavya Reddy",
  course: "UI/UX Design",
  company: "Accenture",
  rating: 5,
  text: "The UI/UX training was very practical and engaging. I learned Figma, wireframing, prototyping and user research by working on real design assignments. The portfolio guidance was especially helpful in preparing for design interviews.",
  avatar: "KR"
},
{
  name: "Sahil Arora",
  course: "Java Programming",
  company: "Cognizant",
  rating: 5,
  text: "The Java course helped me understand object-oriented programming, data structures and core programming concepts. Regular coding practice and mentor support improved my problem-solving abilities and technical interview preparation.",
  avatar: "SA"
},
{
  name: "Meera Joshi",
  course: "Financial Modeling",
  company: "Deloitte",
  rating: 5,
  text: "The financial modeling course gave me practical experience with Excel, financial statements, forecasting and valuation techniques. The hands-on assignments helped me understand how financial analysis is applied in professional business environments.",
  avatar: "MJ"
},
{
  name: "Rohan Mehta",
  course: "Full Stack Development",
  company: "Infosys",
  rating: 5,
  text: "The Full Stack Development program provided excellent hands-on experience with HTML, CSS, JavaScript, React and Node.js. Building real-world projects helped me strengthen my development skills and gain confidence in working on complete web applications.",
  avatar: "RM"
},
{
  name: "Ananya Sharma",
  course: "Data Science",
  company: "Wipro",
  rating: 5,
  text: "The Data Science training helped me develop a strong understanding of Python, data analysis, machine learning and visualization. Practical projects and mentor guidance made complex concepts easier to understand and apply.",
  avatar: "AS"
},
{
  name: "Arjun Kapoor",
  course: "Cloud Computing",
  company: "HCL Technologies",
  rating: 5,
  text: "The cloud computing course provided valuable knowledge of AWS, cloud architecture, deployment and infrastructure management. Working on practical assignments helped me understand how cloud technologies are used in modern IT environments.",
  avatar: "AK"
},
{
  name: "Priya Nair",
  course: "Digital Marketing",
  company: "Publicis Groupe",
  rating: 5,
  text: "The digital marketing program covered SEO, social media marketing, Google Ads and campaign analytics in detail. Practical exercises helped me understand campaign planning, audience targeting and performance optimization.",
  avatar: "PN"
},
{
  name: "Rohit Verma",
  course: "Full Stack Development",
  company: "TCS",
  rating: 5,
  text: "The full stack development course gave me hands-on experience with React, Node.js, Express and MongoDB. Building real-world projects improved my coding skills and confidence in developing complete web applications.",
  avatar: "RV"
},
{
  name: "Sneha Patel",
  course: "Artificial Intelligence",
  company: "Accenture",
  rating: 5,
  text: "The AI training program helped me understand machine learning algorithms, neural networks and model development. The practical sessions and supportive mentors made advanced topics easier to grasp.",
  avatar: "SP"
},
{
  name: "Vivek Singh",
  course: "DevOps Engineering",
  company: "Cognizant",
  rating: 5,
  text: "The DevOps course covered Git, Docker, Kubernetes and CI/CD pipelines in a practical and structured way. The deployment exercises helped me understand how development and operations work together.",
  avatar: "VS"
},
{
  name: "Meera Joshi",
  course: "UI/UX Design",
  company: "Infosys",
  rating: 5,
  text: "The UI/UX design program helped me strengthen my skills in Figma, wireframing, prototyping and user research. Working on design projects taught me how to create intuitive and user-friendly digital experiences.",
  avatar: "MJ"
}
];

export function TestimonialsSlider() {
  const [current, setCurrent] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);

    return () => {
      window.removeEventListener("resize", updateItemsPerView);
    };
  }, []);

  const maxIndex = Math.max(
    0,
    testimonials.length - itemsPerView
  );

  useEffect(() => {
    if (current > maxIndex) {
      setCurrent(maxIndex);
    }
  }, [itemsPerView, current, maxIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [maxIndex]);

  const handlePrevious = () => {
    setCurrent((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">

        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-blue-600">
            Student Success Stories
          </span>

          <h2 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            Hear From Our{" "}
            <span className="text-orange-500">Students</span>
          </h2>

          <p className="text-base leading-relaxed text-gray-600 md:text-lg">
            Real experiences from students who built practical skills
            and progressed in their careers.
          </p>
        </div>

        {/* Slider */}
        <div className="relative mx-auto max-w-7xl">

          {/* Cards */}
          <div className="overflow-hidden">
            <motion.div
              className="flex"
              animate={{
                x: `-${current * (100 / itemsPerView)}%`,
              }}
              transition={{
                duration: 0.5,
                ease: "easeInOut",
              }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="min-w-0 shrink-0 px-3"
                  style={{
                    width: `${100 / itemsPerView}%`,
                  }}
                >
                  <div className="flex h-full min-h-[290px] flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg">

                    {/* Top */}
                    <div className="mb-5 flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                          {testimonial.avatar}
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-900">
                            {testimonial.name}
                          </h3>

                          <p className="text-sm text-blue-600">
                            {testimonial.course}
                          </p>
                        </div>
                      </div>

                      <Quote
                        size={28}
                        className="shrink-0 text-blue-100"
                      />
                    </div>

                    {/* Rating */}
                    <div className="mb-4 flex gap-1">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star
                          key={index}
                          size={16}
                          className={
                            index < testimonial.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-200"
                          }
                        />
                      ))}
                    </div>

                    {/* Testimonial */}
                    <p className="flex-1 text-sm leading-7 text-gray-600">
                      “{testimonial.text}”
                    </p>

                    {/* Company */}
                    <div className="mt-5 border-t border-gray-100 pt-4">
                      <p className="text-xs uppercase tracking-wide text-gray-400">
                        Currently working at
                      </p>

                      <p className="mt-1 font-semibold text-gray-900">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to testimonial slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    current === index
                      ? "w-7 bg-blue-600"
                      : "w-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <a
            href="/testimonials"
            className="inline-flex items-center font-semibold text-blue-600 transition hover:text-blue-800"
          >
            View all success stories
            <ChevronRight size={18} className="ml-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSlider;

