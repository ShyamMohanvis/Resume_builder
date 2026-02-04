import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { ModernTemplate, MinimalTemplate } from './ResumeTemplates';
import ExportOptions from './ExportOptions';
import { motion } from 'framer-motion';
import { FaUser, FaMagic, FaBriefcase, FaGraduationCap, FaTools, FaProjectDiagram } from 'react-icons/fa';

const templates = {
  modern: ModernTemplate,
  minimal: MinimalTemplate,
};

const sections = [
  { id: 'personalInfo', label: 'Personal Info', icon: FaUser },
  { id: 'summary', label: 'Professional Summary', icon: FaMagic },
  { id: 'workExperience', label: 'Experience', icon: FaBriefcase },
  { id: 'education', label: 'Education', icon: FaGraduationCap },
  { id: 'skills', label: 'Skills', icon: FaTools },
  { id: 'projects', label: 'Projects', icon: FaProjectDiagram },
];

export default function ResumeBuilder() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const [template, setTemplate] = useState('modern');
  const [resumeData, setResumeData] = useState({
    personalInfo: { name: '', email: '', phone: '', location: '' },
    summary: '',
    workExperience: [],
    education: [],
    skills: [],
    projects: [],
  });
  const componentRef = useRef();
  const { register, handleSubmit, reset } = useForm();

  // --- Form Submit Handler ---
  const onSubmit = async (data) => {
    const currentIndex = sections.findIndex(s => s.id === activeSection);
    switch (activeSection) {
      case 'personalInfo':
        setResumeData(prev => ({ ...prev, personalInfo: data }));
        break;
      case 'summary':
        setResumeData(prev => ({ ...prev, summary: data.summary }));
        break;
      case 'workExperience':
        const newExperience = {
          position: data.position,
          company: data.company,
          duration: data.duration,
          achievements: data.achievements.split('\n').map(a => a.trim()).filter(Boolean),
        };
        setResumeData(prev => ({
          ...prev,
          workExperience: [...prev.workExperience, newExperience],
        }));
        break;
      case 'education':
        const newEducation = {
          degree: data.degree,
          school: data.school,
          year: data.year,
          gpa: data.gpa,
        };
        setResumeData(prev => ({
          ...prev,
          education: [...prev.education, newEducation],
        }));
        break;
      case 'skills':
        const skillsList = data.skills.split(',').map(s => s.trim()).filter(Boolean);
        setResumeData(prev => ({ ...prev, skills: skillsList }));
        break;
      case 'projects':
        const newProject = {
          name: data.name,
          description: data.description,
          technologies: data.technologies,
        };
        setResumeData(prev => ({
          ...prev,
          projects: [...prev.projects, newProject],
        }));
        break;
      default:
        break;
    }
    reset();
    if (currentIndex < sections.length - 1) {
      setActiveSection(sections[currentIndex + 1].id);
    }
  };

  // --- Form Renderers ---
  const inputClasses = "mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500";
  const labelClasses = "block text-sm font-medium text-gray-700 mb-1";

  const formContent = {
    personalInfo: (
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={labelClasses}>Full Name</label>
          <input type="text" {...register('name')} className={inputClasses} placeholder="Amit Sharma" />
        </div>
        <div>
          <label className={labelClasses}>Email</label>
          <input type="email" {...register('email')} className={inputClasses} placeholder="amit.sharma@email.com" />
        </div>
        <div>
          <label className={labelClasses}>Phone</label>
          <input type="tel" {...register('phone')} className={inputClasses} placeholder="+91 98765 43210" />
        </div>
        <div>
          <label className={labelClasses}>Location</label>
          <input type="text" {...register('location')} className={inputClasses} placeholder="Mumbai, Maharashtra" />
        </div>
        <div className="col-span-1 md:col-span-2 mt-2">
          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Save Information</button>
        </div>
      </form>
    ),
    summary: (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className={labelClasses}>Professional Summary</label>
          <textarea {...register('summary')} className={inputClasses} rows="4" maxLength={400} placeholder="Results-driven software engineer with 5+ years of experience in the Indian IT industry, skilled in Java, React, and cloud technologies. Proven track record of delivering high-quality solutions for clients like Infosys and TCS." />
          <div className="text-xs text-gray-400 mt-1">Max 400 characters</div>
        </div>
        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Save Summary</button>
      </form>
    ),
    workExperience: (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className={labelClasses}>Position</label>
          <input type="text" {...register('position')} className={inputClasses} placeholder="Software Engineer" />
        </div>
        <div>
          <label className={labelClasses}>Company</label>
          <input type="text" {...register('company')} className={inputClasses} placeholder="Tata Consultancy Services" />
        </div>
        <div>
          <label className={labelClasses}>Duration</label>
          <input type="text" {...register('duration')} className={inputClasses} placeholder="Jan 2020 - Present" />
        </div>
        <div>
          <label className={labelClasses}>Achievements</label>
          <textarea {...register('achievements')} className={inputClasses} rows="4" placeholder="Delivered a key project for Reliance Jio, improved system performance by 30%, led a team of 5 engineers, etc." />
        </div>
        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Add Experience</button>
      </form>
    ),
    education: (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className={labelClasses}>Degree</label>
          <input type="text" {...register('degree')} className={inputClasses} placeholder="B.Tech in Computer Science" />
        </div>
        <div>
          <label className={labelClasses}>School</label>
          <input type="text" {...register('school')} className={inputClasses} placeholder="IIT Bombay" />
        </div>
        <div>
          <label className={labelClasses}>Year</label>
          <input type="text" {...register('year')} className={inputClasses} placeholder="2018 - 2022" />
        </div>
        <div>
          <label className={labelClasses}>GPA (Optional)</label>
          <input type="text" {...register('gpa')} className={inputClasses} placeholder="9.2" />
        </div>
        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Add Education</button>
      </form>
    ),
    skills: (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className={labelClasses}>Skills</label>
          <textarea {...register('skills')} className={inputClasses} rows="4" placeholder="Java, React, Node.js, AWS, SQL, Team Leadership, Communication" />
        </div>
        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Add Skills</button>
      </form>
    ),
    projects: (
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className={labelClasses}>Project Name</label>
          <input type="text" {...register('name')} className={inputClasses} placeholder="Project Name" />
        </div>
        <div>
          <label className={labelClasses}>Description</label>
          <textarea {...register('description')} className={inputClasses} rows="4" placeholder="Describe your project" />
        </div>
        <div>
          <label className={labelClasses}>Technologies Used</label>
          <input type="text" {...register('technologies')} className={inputClasses} placeholder="React, Node.js, MongoDB" />
        </div>
        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Add Project</button>
      </form>
    ),
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-[1500px] mx-auto px-2 sm:px-6 lg:px-10 py-8">
        <motion.div initial="hidden" animate="visible" className="space-y-8">
          {/* Header */}
          <motion.div className="text-center mb-2">
            <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Create Your Professional Resume</h1>
            <p className="mt-2 text-lg text-gray-600">Build a standout resume with our easy-to-use builder</p>
          </motion.div>
          {/* Template Selection */}
          <motion.div className="bg-white rounded-2xl shadow p-3 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-0">Choose Template Style</h3>
            <div className="flex gap-2 sm:gap-4">
              {Object.entries(templates).map(([key]) => (
                <button key={key} onClick={() => setTemplate(key)} className={`px-4 py-2 rounded-lg border-2 transition-all duration-200 text-base sm:text-lg font-medium ${template === key ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-200 hover:border-blue-200 text-gray-600'}`}>{key.charAt(0).toUpperCase() + key.slice(1)}</button>
              ))}
            </div>
          </motion.div>
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[180px_1fr_1.1fr] gap-4 lg:gap-8 items-start">
            {/* Sidebar */}
            <div className="space-y-2 sticky top-24 self-start">
              {sections.map((section) => (
                <motion.div key={section.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setActiveSection(section.id)} className={`bg-white rounded-xl shadow-lg p-4 cursor-pointer transition-all duration-200 ${activeSection === section.id ? 'ring-2 ring-blue-600' : 'hover:shadow-xl'}`}>
                  <div className="flex items-center space-x-4 mb-2">
                    <div className={`p-2 rounded-lg ${activeSection === section.id ? 'bg-blue-600' : 'bg-gray-100'}`}><section.icon className={`h-5 w-5 ${activeSection === section.id ? 'text-white' : 'text-gray-600'}`} /></div>
                    <h3 className={`text-base font-semibold ${activeSection === section.id ? 'text-blue-600' : 'text-gray-900'}`}>{section.label}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
            {/* Form */}
            <div className="w-full">
              <motion.div key={activeSection} className="bg-white rounded-2xl shadow p-4 sm:p-8 mb-4">
                <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">{sections.find(s => s.id === activeSection)?.label}</h2>
                <div className="mb-4 border-b border-gray-100" />
                {formContent[activeSection]}
              </motion.div>
            </div>
            {/* Template Preview */}
            <div className="bg-white rounded-2xl shadow p-4 sm:p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Preview</h3>
              </div>
              <div className="border rounded-lg p-4 bg-white">
                <div ref={componentRef} className="print:bg-white">
                  {React.createElement(templates[template], { data: resumeData })}
                </div>
              </div>
              <div className="mt-4">
                <ExportOptions componentRef={componentRef} resumeData={resumeData} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
