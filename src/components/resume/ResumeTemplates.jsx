import React from 'react';

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export const ModernTemplate = ({ data }) => (
  <div className="max-w-2xl mx-auto p-8 bg-white shadow-lg border border-blue-100 rounded-xl">
    <header className="text-center mb-6">
      <h1 className="text-3xl font-bold text-blue-900 tracking-wide">{data.personalInfo.name}</h1>
      <p className="text-gray-700 font-medium">{data.personalInfo.email} | {data.personalInfo.phone}</p>
      <p className="text-gray-700">{data.personalInfo.location}</p>
    </header>

    {/* Professional Summary */}
    {data.summary && (
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-blue-700 border-b-2 border-blue-700 mb-2">Professional Summary</h2>
        <p className="text-gray-800 mt-2 leading-relaxed">{data.summary}</p>
      </section>
    )}

    {/* Work Experience */}
    {data.workExperience && data.workExperience.length > 0 && (
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-blue-700 border-b-2 border-blue-700 mb-2">Work Experience</h2>
        {data.workExperience.map((exp, index) => (
          <div key={index} className="mb-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
              <h3 className="font-semibold text-blue-900">{exp.position}</h3>
              <span className="text-gray-500 text-sm">{exp.duration}</span>
            </div>
            <p className="text-blue-700 font-medium mb-1">{exp.company}</p>
            <ul className="list-disc list-inside text-gray-800 ml-4">
              {exp.achievements.map((achievement, i) => (
                <li key={i}>{achievement}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    )}

    {/* Education */}
    {data.education && data.education.length > 0 && (
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-blue-700 border-b-2 border-blue-700 mb-2">Education</h2>
        {data.education.map((edu, index) => (
          <div key={index} className="mb-2">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
              <span className="font-bold text-blue-900">{edu.degree}</span>
              <span className="text-gray-500 text-sm">{edu.year}</span>
            </div>
            <span className="text-blue-700 font-medium">{edu.school}</span>
            {edu.gpa && <span className="text-gray-500 text-xs ml-2">GPA: {edu.gpa}</span>}
          </div>
        ))}
      </section>
    )}

    {/* Skills */}
    {data.skills && data.skills.length > 0 && (
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-blue-700 border-b-2 border-blue-700 mb-2">Skills</h2>
        <div className="flex flex-wrap gap-2 mt-2">
          {data.skills.map((skill, i) => (
            <span key={i} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">{skill}</span>
          ))}
        </div>
      </section>
    )}

    {/* Projects */}
    {data.projects && data.projects.length > 0 && (
      <section className="mb-2">
        <h2 className="text-xl font-semibold text-blue-700 border-b-2 border-blue-700 mb-2">Projects</h2>
        {data.projects.map((proj, index) => (
          <div key={index} className="mb-3">
            <span className="font-bold text-blue-900">{proj.name}</span>
            <span className="text-gray-500 text-sm ml-2">{proj.technologies}</span>
            <p className="text-gray-800 mt-1">{proj.description}</p>
          </div>
        ))}
      </section>
    )}
  </div>
);

export const MinimalTemplate = ({ data }) => (
  <div className="max-w-2xl mx-auto p-8 bg-white border border-gray-200 rounded-xl">
    <header className="border-b-2 border-blue-200 pb-4 mb-6">
      <h1 className="text-4xl font-semibold text-blue-900 tracking-wide">{data.personalInfo.name}</h1>
      <div className="flex gap-4 text-gray-700 mt-2">
        <span>{data.personalInfo.email}</span>
        <span>{data.personalInfo.phone}</span>
        <span>{data.personalInfo.location}</span>
      </div>
    </header>

    <section className="mb-6">
      <p className="text-gray-800 leading-relaxed">{data.summary}</p>
    </section>

    <section className="mb-6">
      <h2 className="text-lg font-semibold text-blue-800 mb-3">Experience</h2>
      {data.workExperience.map((exp, index) => (
        <div key={index} className="mb-4">
          <div className="flex justify-between items-baseline">
            <h3 className="font-medium text-blue-900">{exp.position}</h3>
            <span className="text-gray-600 text-sm">{exp.duration}</span>
          </div>
          <p className="text-blue-700 font-medium mb-1">{exp.company}</p>
          <ul className="list-disc list-inside text-gray-800 ml-4">
            {exp.achievements.map((achievement, i) => (
              <li key={i}>{achievement}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>

    <div className="grid grid-cols-2 gap-6">
      <section>
        <h2 className="text-lg font-semibold text-blue-800 mb-3">Education</h2>
        {data.education.map((edu, index) => (
          <div key={index} className="mb-2">
            <h3 className="font-medium text-blue-900">{edu.degree}</h3>
            <p className="text-blue-700 font-medium">{edu.school}, {edu.year}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-lg font-semibold text-blue-800 mb-3">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill, index) => (
            <span key={index} className="text-blue-800 bg-blue-100 px-2 py-1 rounded-full text-sm font-medium">
              {skill}{index !== data.skills.length - 1 ? " • " : ""}
            </span>
          ))}
        </div>
      </section>
    </div>
  </div>
);

export async function generateResumeContent(section, userInput) {
  const prompt = `Write a professional ${section} for: ${JSON.stringify(userInput)}`;
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a helpful assistant for resume and cover letter writing.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 256,
      temperature: 0.7,
    }),
  });
  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() || '';
}

const testimonials = [
  {
    name: 'Priya Verma',
    role: 'Software Developer',
    content: 'The AI suggestions helped me highlight my achievements and land a great job at Infosys!',
    image: 'https://randomuser.me/api/portraits/women/68.jpg', // More Indian-looking
    color: 'from-blue-600 to-indigo-600',
    delay: 0.2
  },
  {
    name: 'Rajesh Kumar',
    role: 'Data Analyst',
    content: 'The modern templates and real-time preview made my resume stand out in the Indian job market.',
    image: 'https://randomuser.me/api/portraits/men/75.jpg', // More Indian-looking
    color: 'from-indigo-600 to-purple-600',
    delay: 0.4
}
];
