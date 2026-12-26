"use client";
import { motion } from "motion/react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { Star, Quote } from "lucide-react";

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

export default function TestimonialsPage() {
  return (
    <>
      <title>Student Testimonials | Lone Star Academy Success Stories</title>
      <meta name="description" content="Read success stories from our alumni. 1,00,000+ students trained with placement at Amazon, TCS, Wipro, Deloitte and more." />
      <Navigation />

      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold mb-4">
            Student <span className="text-orange-400">Success Stories</span>
          </motion.h1>
          <p className="text-blue-100 text-lg">Real experiences from our 1,00,000+ alumni</p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-100">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{t.name}</h3>
                    <p className="text-sm text-blue-600">{t.course}</p>
                    <p className="text-sm text-gray-500">Now at <strong>{t.company}</strong></p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} className={j < t.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"} />)}
                </div>
                <Quote size={20} className="text-blue-200 mb-2" />
                <p className="text-gray-600 text-sm leading-relaxed italic">"{t.text}"</p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Write Your Success Story?</h2>
            <p className="text-blue-100 mb-8 text-lg">Join 1,00,000+ students who transformed their careers with Lone Star Academy</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/courses" className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition">Explore Courses</a>
              <a href="/contact" className="px-8 py-3 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition">Talk to Counselor</a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
