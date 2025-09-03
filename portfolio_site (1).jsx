import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Portfolio() {
  const [active, setActive] = useState("home");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 shadow bg-white sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-blue-600">Sri Manikanta</h1>
        <ul className="flex gap-6">
          {["home", "about", "skills", "projects", "certificates", "contact"].map(
            (item) => (
              <li
                key={item}
                className={`capitalize cursor-pointer hover:text-blue-600 ${
                  active === item ? "text-blue-600" : ""
                }`}
                onClick={() =>
                  document.getElementById(item).scrollIntoView({ behavior: "smooth" })
                }
              >
                {item}
              </li>
            )
          )}
        </ul>
      </nav>

      {/* Home */}
      <section id="home" className="flex flex-col justify-center items-center text-center h-screen bg-gradient-to-r from-blue-50 to-blue-100">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold mb-4"
        >
          Hi, I'm Puppala Sri Manikanta 👋
        </motion.h2>
        <p className="max-w-2xl text-lg">
          DevOps Engineer passionate about Cloud, Automation, and building scalable systems.
        </p>
      </section>

      {/* About */}
      <section id="about" className="px-8 py-16 bg-white">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">About Me</h2>
        <p className="mb-4">
          As a DevOps Engineer, I specialize in automating deployments, managing cloud
          infrastructure, and streamlining CI/CD pipelines. I enjoy solving complex problems,
          improving system reliability, and enabling teams to deliver faster and safer.
        </p>
        <ul className="list-disc list-inside space-y-2">
          <li>📍 Hyderabad, India</li>
          <li>🎓 MCA @ Osmania University (CGPA: 8.2)</li>
          <li>🎓 BSc @ DBRAU (CGPA: 6.8)</li>
          <li>💡 Expertise in Cloud (AWS), Containers (Docker, Kubernetes), and CI/CD</li>
          <li>🚀 Strong problem-solving and automation-focused mindset</li>
          <li>🎯 Committed to continuous learning and productivity improvement</li>
        </ul>
      </section>

      {/* Skills */}
      <section id="skills" className="px-8 py-16 bg-gray-100">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="p-4 bg-white rounded-xl shadow">Java, C</div>
          <div className="p-4 bg-white rounded-xl shadow">Linux, Windows, Mac</div>
          <div className="p-4 bg-white rounded-xl shadow">Eclipse, VS Code, NetBeans</div>
          <div className="p-4 bg-white rounded-xl shadow">AWS (EC2, IAM, RDS, S3, CloudWatch, Elastic Beanstalk, EFS, SNS)</div>
          <div className="p-4 bg-white rounded-xl shadow">Git, Docker, Jenkins, Kubernetes</div>
          <div className="p-4 bg-white rounded-xl shadow">Maven, SonarQube, CI/CD Pipelines</div>
          <div className="p-4 bg-white rounded-xl shadow">SQL & Database Management</div>
          <div className="p-4 bg-white rounded-xl shadow">Cloud Monitoring & Automation</div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-8 py-16 bg-white">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">Projects</h2>
        <div className="space-y-6">
          <div className="p-6 bg-gray-50 rounded-xl shadow">
            <h3 className="text-xl font-semibold">Three-tier Architecture</h3>
            <p>
              Built with frontend, backend, and database layers. Deployed on AWS EC2,
              used RDS for DB, Git for version control, and Docker for containerization.
              Improved scalability, modularity, and simplified maintenance.
            </p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl shadow">
            <h3 className="text-xl font-semibold">Doctor-Patient Portal</h3>
            <p>
              Designed a secure portal enabling doctors and patients to manage
              appointments, health records, and prescriptions. Focused on role-based
              access control, real-time notifications, and cloud deployment. Enhanced
              doctor-patient communication and digitized healthcare processes.
            </p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl shadow">
            <h3 className="text-xl font-semibold">DevOps Tools Implementation</h3>
            <p>
              Built a complete DevOps pipeline integrating Git, Jenkins, Docker, Kubernetes,
              SonarQube, and AWS services. Automated build, test, and deployment workflows
              with Docker Compose and Kubernetes manifests. Improved CI/CD reliability,
              enabled infrastructure as code, and ensured scalable, cloud-ready deployments.
            </p>
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section id="certificates" className="px-8 py-16 bg-gray-100">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">Certificates</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>HP Life – Design Thinking</li>
          <li>TCS iON Career Edge – Artificial Intelligence (AI)</li>
          <li>AWS Cloud Practitioner – (In progress/target certification)</li>
          <li>Docker & Kubernetes Workshop – Hands-on training</li>
        </ul>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 py-16 bg-white text-center">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">Contact</h2>
        <p>Email: <a href="mailto:puppalasrimanikanta2@gmail.com" className="text-blue-600">puppalasrimanikanta2@gmail.com</a></p>
        <p>Phone: +91 9063409666</p>
        <div className="flex justify-center gap-6 mt-4">
          <a href="https://github.com/atsmanikanta" target="_blank" className="hover:text-blue-600"><Github size={28}/></a>
          <a href="https://www.linkedin.com/in/sri-manikanta-puppala-566602334/" target="_blank" className="hover:text-blue-600"><Linkedin size={28}/></a>
          <a href="mailto:puppalasrimanikanta2@gmail.com" className="hover:text-blue-600"><Mail size={28}/></a>
        </div>
      </section>

      <footer className="text-center py-6 bg-gray-200">
        <p>© {new Date().getFullYear()} Puppala Sri Manikanta</p>
      </footer>
    </div>
  );
}
