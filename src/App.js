import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, ChevronRight, Award, Code, Database, Brain, TrendingUp } from 'lucide-react';
import { client } from './sanityClient';

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

const App = () => {
  const [currentPage, setCurrentPage] = useState('Home');
  const [selectedProject, setSelectedProject] = useState(null);

  // All data fetched from Sanity
  const [profileData, setProfileData] = useState(null);
  const [skillsData, setSkillsData] = useState(null);
  const [projectsData, setProjectsData] = useState([]);
  const [certificationsData, setCertificationsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [profile, skills, projects, certifications] = await Promise.all([
          client.fetch(`*[_type == "profile"][0]`),
          client.fetch(`*[_type == "skills"][0]`),
          client.fetch(`*[_type == "project"]`),
          client.fetch(`*[_type == "certification"] | order(year desc)`),
        ]);

        setProfileData(profile);
        setSkillsData(skills);
        setProjectsData(projects || []);
        setCertificationsData(certifications || []);
      } catch (err) {
        console.error('Failed to fetch data from Sanity:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-500 text-lg">Could not load data from Sanity. Check your project ID and CORS settings.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        profileData={profileData}
      />

      {currentPage === 'Home' && (
        <HomePage
          setCurrentPage={setCurrentPage}
          setSelectedProject={setSelectedProject}
          profileData={profileData}
          skillsData={skillsData}
          projectsData={projectsData}
          certificationsData={certificationsData}
        />
      )}
      {currentPage === 'Projects' && (
        <ProjectsPage
          setCurrentPage={setCurrentPage}
          setSelectedProject={setSelectedProject}
          projectsData={projectsData}
        />
      )}
      {currentPage === 'ProjectDetail' && (
        <ProjectDetailPage project={selectedProject} setCurrentPage={setCurrentPage} />
      )}
      {currentPage === 'Skills & Experience' && (
        <SkillsExperiencePage skillsData={skillsData} />
      )}
      {currentPage === 'Certifications' && (
        <CertificationsPage certificationsData={certificationsData} />
      )}
      {currentPage === 'About' && <AboutPage profileData={profileData} />}
      {currentPage === 'Contact' && <ContactPage profileData={profileData} />}

      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-400">
            © 2026 {profileData.name}. Built with React.
          </p>
        </div>
      </footer>
    </div>
  );
};

// ============================================================================
// COMPONENTS
// ============================================================================

const Navigation = ({ currentPage, setCurrentPage, profileData }) => {
  const navItems = ['Home', 'Projects', 'Skills & Experience', 'Certifications', 'About', 'Contact'];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <button
            onClick={() => setCurrentPage('Home')}
            className="text-xl font-bold text-gray-900 hover:text-blue-600 transition"
          >
            {profileData?.name}
          </button>
          <div className="hidden md:flex gap-6">
            {navItems.map(item => (
              <button
                key={item}
                onClick={() => setCurrentPage(item)}
                className={`transition ${
                  currentPage === item
                    ? 'text-blue-600 font-semibold'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="md:hidden">
            <select
              value={currentPage}
              onChange={(e) => setCurrentPage(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              {navItems.map(item => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
};

const ProfilePhoto = ({ profileData }) => {
  const photoUrl = profileData?.photo?.asset?._ref
    ? `https://cdn.sanity.io/images/${process.env.REACT_APP_SANITY_PROJECT_ID}/production/${profileData.photo.asset._ref
        .replace('image-', '')
        .replace('-jpg', '.jpg')
        .replace('-png', '.png')
        .replace('-webp', '.webp')}`
    : '/Profile.jpg';

  return (
    <div className="flex-shrink-0 flex justify-center md:justify-end">
      <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-xl bg-gradient-to-br from-blue-200 to-indigo-300 flex items-center justify-center">
        <img
          src={photoUrl}
          alt={profileData?.name}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

const HomePage = ({ setCurrentPage, setSelectedProject, profileData, skillsData, projectsData, certificationsData }) => {
  const featuredProjects = projectsData.filter(p => p.featured).slice(0, 4);

  return (
    <div>
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                {profileData.name}
              </h1>
              <p className="text-2xl text-blue-600 font-semibold mb-6">
                {profileData.role}
              </p>
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => setCurrentPage('Projects')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                >
                  View My Work <ChevronRight size={20} />
                </button>
                <button
                  onClick={() => setCurrentPage('Contact')}
                  className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
                >
                  Get in Touch
                </button>
              </div>
            </div>
            <ProfilePhoto profileData={profileData} />
          </div>
        </div>
      </section>

      {skillsData && (
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Skills Snapshot</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <SkillCard icon={<Brain />} title="AI & Machine Learning" skills={skillsData.aiml || []} />
              <SkillCard icon={<Database />} title="Data Analytics" skills={skillsData.data || []} />
              <SkillCard icon={<Code />} title="Programming" skills={skillsData.programming || []} />
              <SkillCard icon={<TrendingUp />} title="Tools & Platforms" skills={skillsData.tools || []} />
            </div>
          </div>
        </section>
      )}

      {featuredProjects.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Featured Projects</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {featuredProjects.slice(0, 2).map(project => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  setCurrentPage={setCurrentPage}
                  setSelectedProject={setSelectedProject}
                />
              ))}
            </div>
            <div className="text-center">
              <button
                onClick={() => setCurrentPage('Projects')}
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
              >
                View All Projects
              </button>
            </div>
          </div>
        </section>
      )}

      {certificationsData.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Certifications</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {certificationsData.slice(0, 3).map((cert) => (
                <CertificationCard key={cert._id} cert={cert} />
              ))}
            </div>
            <div className="text-center">
              <button
                onClick={() => setCurrentPage('Certifications')}
                className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
              >
                View All Certifications
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

const SkillCard = ({ icon, title, skills }) => (
  <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
    <div className="text-blue-600 mb-3">{icon}</div>
    <h3 className="font-semibold text-lg text-gray-900 mb-3">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, idx) => (
        <span key={idx} className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const ProjectCard = ({ project, setCurrentPage, setSelectedProject }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
    <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
    <p className="text-gray-600 mb-4">{project.shortDescription}</p>
    <button
      onClick={() => {
        setSelectedProject(project);
        setCurrentPage('ProjectDetail');
      }}
      className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2"
    >
      View Details <ChevronRight size={16} />
    </button>
  </div>
);

const ProjectsPage = ({ setCurrentPage, setSelectedProject, projectsData }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Projects</h1>
      <p className="text-gray-600 mb-12">A collection of my AI and data analytics projects</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectsData.map(project => (
          <div key={project._id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
            <p className="text-gray-600 mb-4 text-sm">{project.shortDescription}</p>
            <button
              onClick={() => {
                setSelectedProject(project);
                setCurrentPage('ProjectDetail');
              }}
              className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-2"
            >
              View Project <ChevronRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectDetailPage = ({ project, setCurrentPage }) => {
  if (!project) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button
        onClick={() => setCurrentPage('Projects')}
        className="text-blue-600 hover:text-blue-700 mb-6 flex items-center gap-2"
      >
        ← Back to Projects
      </button>

      <h1 className="text-4xl font-bold text-gray-900 mb-4">{project.name}</h1>
      <p className="text-xl text-gray-600 mb-8">{project.shortDescription}</p>

      <div className="space-y-8">
        <Section title="Problem Statement" content={project.problem} />
        <Section title="Dataset" content={project.dataset} />
        <Section title="Approach" content={project.approach} />

        {project.models && project.models.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Models & Algorithms</h2>
            <div className="flex flex-wrap gap-2">
              {project.models.map((model, idx) => (
                <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {model}
                </span>
              ))}
            </div>
          </div>
        )}

        {project.tools && project.tools.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Tools Used</h2>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool, idx) => (
                <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}

        <Section title="Results & Impact" content={project.results} />

        {project.metrics && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Metrics</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {Object.entries(project.metrics)
                .filter(([, value]) => value)
                .map(([key, value]) => (
                  <div key={key} className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="text-sm text-gray-600 mb-1 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div className="text-2xl font-bold text-green-700">{value}</div>
                  </div>
                ))}
            </div>
          </div>
        )}

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition"
          >
            <Github size={20} />
            View on GitHub
            <ExternalLink size={16} />
          </a>
        )}
      </div>
    </div>
  );
};

const Section = ({ title, content }) => (
  <div>
    <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
    <p className="text-gray-700 leading-relaxed">{content}</p>
  </div>
);

const SkillsExperiencePage = ({ skillsData }) => {
  if (!skillsData) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-12">Skills & Experience</h1>

      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Technical Skills</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <SkillCategory title="AI & Machine Learning" skills={skillsData.aiml || []} />
          <SkillCategory title="Data Analytics" skills={skillsData.data || []} />
          <SkillCategory title="Programming Languages" skills={skillsData.programming || []} />
          <SkillCategory title="Tools & Platforms" skills={skillsData.tools || []} />
        </div>
      </section>
    </div>
  );
};

const SkillCategory = ({ title, skills }) => (
  <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
    <h3 className="text-xl font-bold text-gray-900 mb-4">{title}</h3>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, idx) => (
        <span key={idx} className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const CertificationsPage = ({ certificationsData }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Certifications</h1>
      <p className="text-gray-600 mb-12">Professional certifications and credentials</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificationsData.map((cert) => (
          <CertificationCard key={cert._id} cert={cert} />
        ))}
      </div>
    </div>
  );
};

const CertificationCard = ({ cert }) => (
  <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
    <Award className="text-blue-600 mb-3" size={32} />
    <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.title}</h3>
    <p className="text-gray-600 text-sm mb-1">{cert.issuer}</p>
    <p className="text-gray-500 text-sm mb-4">{cert.year}</p>
    {cert.credentialUrl && (
      <a
        href={cert.credentialUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-700 text-sm font-semibold flex items-center gap-1"
      >
        View Credential <ExternalLink size={14} />
      </a>
    )}
  </div>
);

const AboutPage = ({ profileData }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">About Me</h1>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8">
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          {profileData.bio}
        </p>
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Education</h3>
            <p className="text-gray-700">{profileData.education}</p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
            <p className="text-gray-700">{profileData.location}</p>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-8 border border-blue-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">What I'm Looking For</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          I'm actively seeking opportunities in machine learning engineering, data science, and AI research where I can apply my skills to solve real-world problems and continue learning from experienced professionals.
        </p>
        <p className="text-gray-700 leading-relaxed">
          I'm particularly interested in roles that involve building intelligent systems, working with large-scale datasets, and collaborating with cross-functional teams to drive data-driven decision making.
        </p>
      </div>
    </div>
  );
};

const ContactPage = ({ profileData }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const response = await fetch('https://formspree.io/f/xpqyrvya', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h1>
      <p className="text-gray-600 mb-12">I'd love to hear from you! Feel free to reach out for opportunities, collaborations, or just to chat about AI and data.</p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            <div className="space-y-4">
              <a href={`mailto:${profileData.email}`} className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition">
                <Mail className="text-blue-600" size={24} />
                <span>{profileData.email}</span>
              </a>
              <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition">
                <Linkedin className="text-blue-600" size={24} />
                <span>LinkedIn Profile</span>
              </a>
              <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition">
                <Github className="text-blue-600" size={24} />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
            <p className="text-gray-700 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities. I typically respond within 24-48 hours.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>

          {status === 'success' ? (
            <div className="text-center py-12">
              <div className="text-green-500 text-5xl mb-4">✓</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
              <p className="text-gray-600 mb-6">Thanks for reaching out. I'll get back to you soon.</p>
              <button
                onClick={() => setStatus('idle')}
                className="px-6 py-2 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
              >
                Send Another
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What's this about?"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me more..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                />
              </div>

              {status === 'error' && (
                <p className="text-red-600 text-sm">Something went wrong. Please try again or email me directly.</p>
              )}

              <button
                onClick={handleSubmit}
                disabled={status === 'sending'}
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;