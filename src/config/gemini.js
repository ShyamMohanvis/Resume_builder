const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

console.log("OpenAI API Key:", import.meta.env.VITE_OPENAI_API_KEY);

export const getOpenAIResponse = async (prompt) => {
  try {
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
        max_tokens: 512,
        temperature: 0.7,
      }),
    });
    const data = await response.json();
    if (data.choices && data.choices[0] && data.choices[0].message) {
      return data.choices[0].message.content.trim();
    } else {
      throw new Error(data.error?.message || 'No response from OpenAI');
    }
  } catch (error) {
    console.error('Error with OpenAI:', error);
    throw error;
  }
};

export const generateResumeContent = async (section, userInput) => {
  const prompts = {
    workExperience: `Generate a professional and impactful list of achievements and responsibilities for the following role:\nCompany: ${userInput.company}\nPosition: ${userInput.position}\nDuration: ${userInput.duration}\n\nPlease provide 4-5 bullet points that:\n1. Start with strong action verbs\n2. Include quantifiable results where possible\n3. Highlight key achievements and impacts\n4. Use industry-relevant terminology\n\nFormat each point on a new line, without bullet points or numbers.`,
    skills: `Generate a comprehensive list of skills for a ${userInput.role} position.\nFocus areas: ${userInput.focusAreas}\n\nPlease provide:\n1. Technical skills relevant to the role\n2. Soft skills important for the position\n3. Industry-specific tools and technologies\n4. Methodologies and frameworks\n\nFormat as a comma-separated list of 10-12 most relevant skills.`,
    projects: `Generate a compelling project description for:\nProject Name: ${userInput.name}\nTechnologies: ${userInput.technologies}\n\nCreate a concise description that:\n1. Explains the project's purpose and impact\n2. Highlights technical challenges overcome\n3. Emphasizes your role and contributions\n4. Includes measurable outcomes\n\nKeep it under 3-4 sentences, focusing on impact and technical excellence.`,
    summary: `Create a professional summary for a ${userInput.role} with ${userInput.experience} years of experience.\nExpertise: ${userInput.expertise}\n\nCreate a compelling summary that:\n1. Highlights your professional identity\n2. Emphasizes key achievements\n3. Mentions relevant technical skills\n4. States your career objectives\n\nKeep it under 3-4 sentences, making it impactful and memorable.`
  };

  return await getOpenAIResponse(prompts[section]);
};
