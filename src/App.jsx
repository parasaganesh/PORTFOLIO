import React, { useState, useEffect } from 'react';
import { Linkedin, Github, Menu, X, Download, Code, Globe, Brain, Hammer, GraduationCap, Briefcase, Award, ShieldCheck, CheckCircle, Database } from 'lucide-react';

const App = () => {
  // Define all sections and their corresponding navigation links
  const sections = [
    { id: 'summary', name: 'Summary' },
    { id: 'education', name: 'Education' },
    { id: 'experience', name: 'Experience' },
    { id: 'projects', name: 'Projects' },
    { id: 'skills', name: 'Skills' },
    { id: 'contact-and-resume', name: 'Contact & Resume' },
  ];

  // State to keep track of the current active section for navbar highlighting
  const [activeSection, setActiveSection] = useState('summary');
  // State for mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Hook to handle the active section based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Offset for better detection
      sections.forEach(section => {
        const element = document.getElementById(section.id);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section.id);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Function for smooth scrolling when a nav link is clicked
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false); // Close menu after clicking
  };

  return (
    <div className="bg-gray-900 text-gray-200">
      <style>{`
        body {
            font-family: 'Inter', sans-serif;
            background-color: #0d1117; /* GitHub dark theme background */
            color: #c9d1d9; /* Light text color */
        }
        .nav-link:hover {
            color: #58a6ff;
        }
        .card-hover:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 15px -3px rgba(34, 197, 94, 0.3), 0 4px 6px -2px rgba(34, 197, 94, 0.1);
        }
        .name-part-hover:hover {
            text-shadow: 0 0 5px #ffcc00, 0 0 10px #ffcc00;
            color: #ffcc00;
            cursor: pointer;
        }
      `}</style>
    
      {/* Navbar component */}
      <nav className="fixed top-0 w-full bg-gray-900 bg-opacity-90 backdrop-blur-md z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-teal-400">Parasa Ganesh</h1>
          {/* Mobile menu button */}
          <button
            className="sm:hidden text-teal-400 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          {/* Desktop and mobile menu */}
          <ul className={`sm:flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mt-4 sm:mt-0 ${isMenuOpen ? 'flex' : 'hidden'}`}>
            {sections.map(section => (
              <li key={section.id} className="w-full sm:w-auto text-center">
                <a
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(section.id);
                  }}
                  className={`nav-link text-sm font-medium transition-colors duration-300 ${activeSection === section.id ? 'text-teal-400' : 'text-gray-300'}`}
                >
                  {section.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="container mx-auto px-4 pt-24 pb-8">
        {/* Summary Section */}
        <section id="summary" className="py-16 md:py-24">
            <div className="bg-gray-800 p-8 rounded-lg shadow-xl border-l-4 border-teal-500">
                <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
                    Hello, I'm <span className="text-teal-400">
                        Parasa Gan<span className="name-part-hover transition-colors duration-300">esh</span>
                    </span>
                </h2>
                <p className="text-xl text-gray-400 mb-6">
                    Computer Science and Engineering student at Vignan University, passionate about applying emerging technologies to real-world problems. Strong interest in full-stack development, systems design, and solving technical challenges through continuous learning.
                </p>
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                    <a href="https://linkedin.com/in/parasaganesh" target="_blank" rel="noopener noreferrer"
                        className="bg-gray-700 text-teal-400 py-3 px-6 rounded-full font-semibold border border-teal-400 hover:bg-teal-400 hover:text-gray-900 transition-colors duration-300 card-hover">
                        <Linkedin className="mr-2 inline" size={16} /> LinkedIn
                    </a>
                    <a href="https://github.com/parasaganesh" target="_blank" rel="noopener noreferrer"
                        className="bg-gray-700 text-teal-400 py-3 px-6 rounded-full font-semibold border border-teal-400 hover:bg-teal-400 hover:text-gray-900 transition-colors duration-300 card-hover">
                        <Github className="mr-2 inline" size={16} /> GitHub
                    </a>
                </div>
            </div>
        </section>

        {/* Education Section */}
        <section id="education" className="py-16 md:py-24">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">Education</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-800 p-8 rounded-lg shadow-xl border-l-4 border-blue-500 transition-shadow duration-300 card-hover">
                    <h3 className="text-xl font-semibold text-teal-400">B.Tech, Computer Science and Engineering</h3>
                    <p className="text-gray-300 mt-2">Vignan's Foundation for Science, Technology & Research</p>
                    <p className="text-sm text-gray-500 mt-1">Vadlamudi, Guntur</p>
                    <p className="text-lg text-gray-200 mt-4">CGPA: 7.38</p>
                </div>
                <div className="bg-gray-800 p-8 rounded-lg shadow-xl border-l-4 border-blue-500 transition-shadow duration-300 card-hover">
                    <h3 className="text-xl font-semibold text-teal-400">Intermediate</h3>
                    <p className="text-gray-300 mt-2">Sasi Institutions</p>
                    <p className="text-sm text-gray-500 mt-1">Velivennu</p>
                    <p className="text-lg text-gray-200 mt-4">Percentage: 88.3%</p>
                </div>
            </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-16 md:py-24">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">Experience</h2>
            <div className="bg-gray-800 p-8 rounded-lg shadow-xl border-l-4 border-purple-500 transition-shadow duration-300 card-hover">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-teal-400">Machine Learning Intern</h3>
                    <span className="text-sm text-gray-400">Jun 2025 - Jul 2025</span>
                </div>
                <p className="text-gray-300">IBM Skills Build Program Edunet Foundation & AICTE (Virtual)</p>
                <ul className="list-disc list-inside text-gray-400 mt-4 space-y-2">
                    <li>Completed a 6-week internship on Artificial Intelligence and Machine Learning.</li>
                    <li>Worked on project-based learning with mentorship support.</li>
                    <li>Developed and presented an AI/ML project using IBM SkillsBuild platform.</li>
                    <li>Earned joint certification from AICTE and IBM SkillsBuild.</li>
                </ul>
            </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-16 md:py-24">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">Projects</h2>
            <div className="space-y-8">
                <a href="https://chatbot-719j.onrender.com" target="_blank" rel="noopener noreferrer" className="block">
                    <div className="bg-gray-800 p-8 rounded-lg shadow-xl border-l-4 border-green-500 transition-shadow duration-300 card-hover">
                        <h3 className="text-xl font-semibold text-teal-400">BAI Chatbot Web App (Flask + Google Gemini API AI Project) - <span className="text-sm text-yellow-400">Live Demo</span></h3>
                        <p className="text-gray-400 mt-2">Built an AI-powered chatbot using Google Gemini API, capable of handling 1,000+ queries with real-time, context-aware responses.</p>
                        <p className="text-sm text-gray-500 mt-4">Tech Stack: Python, Flask, Google Gemini API, NLP, JavaScript (fetch)</p>
                    </div>
                </a>
                <a href="https://github.com/parasaganesh/EmployeeSalary_prediction.git" target="_blank" rel="noopener noreferrer" className="block">
                    <div className="bg-gray-800 p-8 rounded-lg shadow-xl border-l-4 border-green-500 transition-shadow duration-300 card-hover">
                        <h3 className="text-xl font-semibold text-teal-400">Employee Salary Prediction (Logistic Regression + Streamlit ML Project) - <span className="text-sm text-yellow-400">GitHub Link</span></h3>
                        <p className="text-gray-400 mt-2">Developed a machine learning model to classify employee salaries, achieving 80% accuracy. Deployed the model as a Streamlit web app.</p>
                        <p className="text-sm text-gray-500 mt-4">Tech Stack: Python, Scikit-learn, Pandas, NumPy, Streamlit, Joblib</p>
                    </div>
                </a>
                <div className="bg-gray-800 p-8 rounded-lg shadow-xl border-l-4 border-green-500 transition-shadow duration-300 card-hover">
                    <h3 className="text-xl font-semibold text-teal-400">Sentiment Analysis on Amazon Reviews (NLP Project)</h3>
                    <p className="text-gray-400 mt-2">Implemented sentiment classification on 5,000+ Amazon music reviews using TF-IDF and word embeddings, achieving 82% accuracy.</p>
                    <p className="text-sm text-gray-500 mt-4">Tech Stack: Python, Scikit-learn, Pandas, NumPy, NLP (TF-IDF, Word Embeddings)</p>
                </div>
            </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 md:py-24">
            <h2 className="text-3xl font-bold text-center mb-12 text-white">Technical Skills</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                <div className="bg-gray-800 p-6 rounded-lg shadow-xl border-l-4 border-orange-500 transition-shadow duration-300 card-hover">
                    <h3 className="text-lg font-semibold text-teal-400">Programming</h3>
                    <p className="text-gray-400 mt-2">C, Python</p>
                </div>
                <div className="bg-gray-800 p-6 rounded-lg shadow-xl border-l-4 border-orange-500 transition-shadow duration-300 card-hover">
                    <h3 className="text-lg font-semibold text-teal-400">Web Development</h3>
                    <p className="text-gray-400 mt-2">HTML, CSS, JavaScript, Flask, Streamlit</p>
                </div>
                <div className="bg-gray-800 p-6 rounded-lg shadow-xl border-l-4 border-orange-500 transition-shadow duration-300 card-hover">
                    <h3 className="text-lg font-semibold text-teal-400">AI/ML</h3>
                    <p className="text-gray-400 mt-2">Machine Learning, Artificial Intelligence, Natural Language Processing (NLP)</p>
                </div>
                <div className="bg-gray-800 p-6 rounded-lg shadow-xl border-l-4 border-orange-500 transition-shadow duration-300 card-hover">
                    <h3 className="text-lg font-semibold text-teal-400">Tools & Platforms</h3>
                    <p className="text-gray-400 mt-2">Git & GitHub, Cisco Packet Tracer</p>
                </div>
            </div>
        </section>
        
        {/* Final Section with Resume Link */}
        <section id="contact-and-resume" className="py-16 md:py-24 text-center">
            <div className="bg-gray-800 p-8 rounded-lg shadow-xl border-l-4 border-teal-500">
                <h2 className="text-3xl font-bold text-white mb-4">Contact & Resume</h2>
                <p className="text-lg text-gray-400 mb-8">
                    Feel free to reach out to me via email or connect on social media. You can also view my resume below.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
                    <a href="https://linkedin.com/in/parasaganesh" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-white transition-colors duration-300">
                        <Linkedin className="inline-block mr-2" size={24} /> 
                    </a>
                    <a href="https://github.com/parasaganesh" target="_blank" rel="noopener noreferrer" className="text-teal-400 hover:text-white transition-colors duration-300">
                        <Github className="inline-block mr-2" size={24} />
                    </a>
                    <a href="mailto:ganeshparasa2005@gmail.com" className="text-teal-400 hover:text-white transition-colors duration-300">
                        <Download className="inline-block mr-2" size={24} />
                    </a>
                </div>
                <a href="resume.pdf" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-block bg-teal-500 text-gray-900 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-teal-400 transition-colors duration-300 card-hover">
                    <Download className="inline-block mr-2" size={24} /> View Resume
                </a>
            </div>
        </section>
      </main>
    </div>
  );
};

export default App;
