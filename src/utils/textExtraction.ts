import { JobDescription } from '../types';

// Simulate text extraction from PDF/DOCX files
export const extractTextFromFile = async (file: File): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate extracted resume text with more comprehensive content
      const mockResumeText = `
        JOHN MICHAEL SMITH
        Software Engineer | Full Stack Developer
        
        CONTACT INFORMATION
        Email: john.smith@email.com
        Phone: +1-555-0123
        Location: San Francisco, CA
        LinkedIn: linkedin.com/in/johnsmith
        GitHub: github.com/johnsmith
        
        PROFESSIONAL SUMMARY
        Experienced Full Stack Developer with 5+ years of expertise in building scalable web applications.
        Proficient in modern JavaScript frameworks, cloud technologies, and agile development methodologies.
        Strong background in both frontend and backend development with a passion for clean, efficient code.
        
        TECHNICAL SKILLS
        Programming Languages: JavaScript, TypeScript, Python, Java, C++, SQL
        Frontend Technologies: React, Vue.js, Angular, HTML5, CSS3, SASS, Bootstrap, Tailwind CSS
        Backend Technologies: Node.js, Express.js, Django, Flask, Spring Boot, RESTful APIs, GraphQL
        Databases: MongoDB, PostgreSQL, MySQL, Redis, Firebase
        Cloud & DevOps: AWS (EC2, S3, Lambda, RDS), Docker, Kubernetes, Jenkins, CI/CD
        Tools & Technologies: Git, Webpack, Babel, Jest, Cypress, Postman, Figma
        
        PROFESSIONAL EXPERIENCE
        
        Senior Software Engineer | TechCorp Inc. | 2022 - Present
        • Led development of microservices architecture serving 1M+ users daily
        • Implemented automated testing strategies reducing bugs by 40%
        • Mentored junior developers and conducted code reviews
        • Collaborated with product managers and designers in agile environment
        • Technologies: React, Node.js, MongoDB, AWS, Docker
        
        Full Stack Developer | StartupXYZ | 2020 - 2022
        • Built responsive web applications using React and Node.js
        • Designed and implemented RESTful APIs with 99.9% uptime
        • Optimized database queries improving performance by 60%
        • Integrated third-party payment systems and APIs
        • Technologies: Vue.js, Express.js, PostgreSQL, Stripe API
        
        Software Developer | DevSolutions | 2019 - 2020
        • Developed customer-facing web applications
        • Participated in full software development lifecycle
        • Implemented responsive designs and cross-browser compatibility
        • Technologies: Angular, Java Spring, MySQL
        
        EDUCATION
        Bachelor of Science in Computer Science
        University of California, Berkeley | 2015 - 2019
        GPA: 3.8/4.0
        Relevant Coursework: Data Structures, Algorithms, Database Systems, Software Engineering
        
        PROJECTS
        
        E-Commerce Platform (2023)
        • Built full-stack e-commerce solution with React, Node.js, and MongoDB
        • Implemented secure payment processing and user authentication
        • Deployed on AWS with auto-scaling capabilities
        • GitHub: github.com/johnsmith/ecommerce-platform
        
        Task Management App (2022)
        • Developed collaborative task management application
        • Real-time updates using WebSocket technology
        • Mobile-responsive design with offline capabilities
        • Technologies: React, Socket.io, Express.js, PostgreSQL
        
        Machine Learning Price Predictor (2021)
        • Created ML model for real estate price prediction
        • Achieved 92% accuracy using Python and scikit-learn
        • Built web interface for model interaction
        • Technologies: Python, Flask, scikit-learn, pandas
        
        CERTIFICATIONS
        • AWS Certified Solutions Architect Associate (2023)
        • MongoDB Certified Developer Associate (2022)
        • Google Cloud Professional Cloud Architect (2021)
        • Certified Scrum Master (CSM) (2020)
        
        ACHIEVEMENTS
        • Employee of the Month - TechCorp Inc. (March 2023)
        • Hackathon Winner - Bay Area Tech Challenge (2022)
        • Open Source Contributor - 500+ GitHub contributions
        • Technical Blog Writer - 50K+ monthly readers
        
        LANGUAGES
        • English (Native)
        • Spanish (Conversational)
        • Mandarin (Basic)
      `;
      resolve(mockResumeText);
    }, 2000);
  });
};

export const parseJobDescription = (jdText: string): JobDescription => {
  // Simulate advanced JD parsing
  const commonSkills = [
    'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java',
    'MongoDB', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS', 'Git',
    'Agile', 'Machine Learning', 'Data Science', 'DevOps', 'CI/CD',
    'Vue.js', 'Angular', 'Express.js', 'Django', 'Flask', 'GraphQL',
    'Redis', 'Firebase', 'Jenkins', 'Microservices', 'REST API'
  ];
  
  const foundSkills = commonSkills.filter(skill => 
    jdText.toLowerCase().includes(skill.toLowerCase())
  );
  
  // Extract role title (simulate)
  const roleTitle = jdText.toLowerCase().includes('senior') ? 'Senior Software Engineer' :
                   jdText.toLowerCase().includes('full stack') ? 'Full Stack Developer' :
                   jdText.toLowerCase().includes('frontend') ? 'Frontend Developer' :
                   jdText.toLowerCase().includes('backend') ? 'Backend Developer' :
                   'Software Engineer';
  
  // Simulate skill categorization
  const mustHaveSkills = foundSkills.slice(0, Math.min(5, foundSkills.length));
  const goodToHaveSkills = foundSkills.slice(5, Math.min(10, foundSkills.length));
  
  const qualifications = [
    "Bachelor's degree in Computer Science or related field",
    "3+ years of software development experience",
    "Strong problem-solving skills",
    "Experience with agile development methodologies"
  ];
  
  return {
    roleTitle,
    mustHaveSkills,
    goodToHaveSkills,
    qualifications,
    rawText: jdText
  };
};

export const calculateRelevanceScore = (
  resumeText: string,
  jobDescription: JobDescription
): {
  score: number;
  verdict: 'High' | 'Medium' | 'Low';
  missingSkills: string[];
  missingProjects: string[];
  missingCertifications: string[];
  improvementSuggestions: string[];
  feedbackMessage: string;
} => {
  // Simulate comprehensive analysis
  const resumeSkills = [
    'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'MongoDB',
    'PostgreSQL', 'AWS', 'Docker', 'Git', 'Vue.js', 'Express.js'
  ];
  
  const requiredSkills = [...jobDescription.mustHaveSkills, ...jobDescription.goodToHaveSkills];
  
  const matchedSkills = resumeSkills.filter(skill => 
    requiredSkills.some(req => req.toLowerCase() === skill.toLowerCase())
  );
  
  const missingSkills = requiredSkills.filter(skill => 
    !resumeSkills.some(resume => resume.toLowerCase() === skill.toLowerCase())
  );
  
  // Calculate score based on multiple factors
  const skillMatchRatio = matchedSkills.length / Math.max(requiredSkills.length, 1);
  const experienceBonus = resumeText.toLowerCase().includes('5+ years') ? 0.1 : 0;
  const educationBonus = resumeText.toLowerCase().includes('bachelor') ? 0.05 : 0;
  const certificationBonus = resumeText.toLowerCase().includes('certified') ? 0.1 : 0;
  
  const baseScore = skillMatchRatio * 70 + experienceBonus * 100 + educationBonus * 100 + certificationBonus * 100;
  const score = Math.min(95, Math.max(25, baseScore + Math.random() * 10 - 5));
  
  let verdict: 'High' | 'Medium' | 'Low';
  if (score >= 75) verdict = 'High';
  else if (score >= 50) verdict = 'Medium';
  else verdict = 'Low';
  
  const missingProjects = [
    'E-commerce Platform',
    'Real-time Chat Application',
    'Mobile App Development',
    'Machine Learning Project'
  ].filter(() => Math.random() > 0.7);
  
  const missingCertifications = [
    'AWS Certified Solutions Architect',
    'Google Cloud Professional',
    'Certified Kubernetes Administrator',
    'MongoDB Certified Developer'
  ].filter(() => Math.random() > 0.6);
  
  const improvementSuggestions = [
    `Focus on gaining experience with ${missingSkills.slice(0, 2).join(' and ')} to better match job requirements`,
    'Consider building projects that demonstrate your expertise in the missing skill areas',
    'Obtain relevant certifications to strengthen your technical credibility',
    'Quantify your achievements with specific metrics and numbers',
    'Tailor your resume keywords to better align with the job description',
    'Highlight your experience with agile methodologies and team collaboration',
    'Showcase your problem-solving abilities with concrete examples'
  ].slice(0, 4 + Math.floor(Math.random() * 2));
  
  const feedbackMessage = verdict === 'High' 
    ? "Excellent match! Your profile strongly aligns with the job requirements. You have most of the required skills and relevant experience."
    : verdict === 'Medium'
    ? "Good potential! Your profile shows promise but could benefit from developing some additional skills and experience in key areas."
    : "Needs improvement. While you have some relevant skills, significant gaps exist that should be addressed before applying.";
  
  return {
    score: Math.round(score),
    verdict,
    missingSkills,
    missingProjects,
    missingCertifications,
    improvementSuggestions,
    feedbackMessage
  };
};