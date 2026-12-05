
export const suggestedQuestions = [
  "Tell me about IntelRoute",
  "What problem does IntelRoute solve?",
  "What was Rani's role in IntelRoute?",
  "Explain Financial Trust Shield",
  "What is the Climate Digital Twin?",
  "What technologies were used in the projects?",
  "What are Rani's technical skills?",
  "What hackathons has Rani participated in?",
  "What are Rani's achievements?",
  "Tell me about Rani"
];

const projectData = {
  intelroute: `IntelRoute is a Smart Supply Chain Platform designed to make logistics planning easier and more efficient. It helps users compare different transportation options and visualize routes on an interactive map. The platform uses Leaflet.js for map visualization, OSRM for route information, and Open-Meteo for weather-related data. Firebase Authentication supports user authentication, while REST APIs connect the different services. Rani worked as the team lead, contributing to the backend, integrations and team coordination.

Technologies: HTML, CSS, JavaScript, Leaflet.js, Firebase, OSRM, Open-Meteo and REST APIs.`,

  financial: `Financial Trust Shield is a financial security project developed for the HackCulture trading hackathon. It focuses on the problem of digital threats in financial markets, including phishing attempts and synthetic media such as deepfakes. The concept explores how AI-based analysis can help identify suspicious content and potential financial scams. Rani contributed to problem analysis, presentation preparation and prototype development as part of the team. The project aims to explore how technology can support safer digital financial interactions.

Focus areas: Financial security, AI-based threat analysis, phishing awareness and synthetic media detection.`,

  climate: `AI-Powered Digital Twin of India's Climate explores how climate datasets and machine learning can be used to understand and predict rainfall patterns. The project works with real rainfall data and processes it into sequences that can be used for model training. A CNN-LSTM approach is explored to learn spatial and temporal patterns in the data and predict rainfall for a selected region. Python, xarray and PyTorch are used for data processing and model development. The broader objective is to explore how AI can support climate-data analysis and understanding.

Technologies: Python, PyTorch, NumPy, xarray and CNN-LSTM.`,

  skills: `Rani's technical skills cover programming, web development, backend technologies and AI.

Programming: C, C++, Python, Java and JavaScript.

Frontend: HTML, CSS, React and Next.js.

Backend: Node.js and REST API integration.

Databases: MySQL, PostgreSQL, MongoDB and Firebase.

AI and Data Science: Machine Learning and Generative AI.

She is continuously developing her skills through projects, coursework and coding practice.`,

  achievements: `Rani's achievements and learning experiences include:

• Winner of the CodeStorm Hackathon at SJB Institute of Technology.
• Participant in the Agentic AI Ideathon at Atria Institute of Technology.
• Participation in technical competitions and hackathons.
• Oracle Agentic AI Certified Foundations Associate.
• NPTEL certifications in Large Language Models and The Joy of Computing using Python.

These experiences reflect her interest in practical problem-solving, teamwork and continuous technical learning.`,

  about: `Rani is a Computer Science and Engineering student specializing in Data Science at SJB Institute of Technology, Bangalore. She is interested in full-stack development, Data Structures and Algorithms, Machine Learning and Generative AI. She enjoys building practical technology projects, exploring new tools and participating in technical competitions. She also values leadership, teamwork and problem-solving.`
};

const rules = [
  {
    keywords: ["intelroute", "supply chain", "logistics", "leaflet", "osrm"],
    answer: projectData.intelroute
  },
  {
    keywords: ["financial trust", "trust shield", "deepfake", "phishing", "financial security"],
    answer: projectData.financial
  },
  {
    keywords: ["climate", "digital twin", "rainfall", "cnn-lstm", "climate data"],
    answer: projectData.climate
  },
  {
    keywords: ["skill", "technology", "tech stack", "programming", "language", "database"],
    answer: projectData.skills
  },
  {
    keywords: ["achievement", "hackathon", "codestorm", "certificate", "award", "ideathon", "nptel"],
    answer: projectData.achievements
  },
  {
    keywords: ["who is rani", "about rani", "introduce", "tell me about rani"],
    answer: projectData.about
  }
];

export function getBotResponse(question) {
  const text = question.toLowerCase();

  if (/\b(hi|hello|hey)\b/.test(text)) {
    return "Hello! Welcome to Rani's portfolio. I'm the Portfolio Assistant. Ask me about her projects, skills, technologies, contributions or achievements!";
  }

  if (text.includes("thank")) {
    return "You're welcome! Feel free to explore more of Rani's projects and technical experience.";
  }

  if (
    text.includes("role") ||
    text.includes("contribution") ||
    text.includes("responsibility") ||
    text.includes("worked on")
  ) {
    if (text.includes("intelroute")) {
      return "Rani worked as the team lead on IntelRoute. She contributed to the frontend development, API integrations and coordination of the team, while helping connect the platform's different components.";
    }

    if (text.includes("financial") || text.includes("trust")) {
      return "Rani contributed to Financial Trust Shield through problem analysis, presentation preparation and prototype development as part of the team.";
    }

    if (text.includes("climate") || text.includes("digital twin")) {
      return "Rani focused on backend development and model training for the climate digital twin project, exploring rainfall data processing and machine learning.";
    }

    return "Rani has contributed to project development, problem analysis, technical implementation and teamwork. Ask about a specific project to learn more about her role.";
  }

  if (
    text.includes("problem") ||
    text.includes("purpose") ||
    text.includes("why was") ||
    text.includes("what does")
  ) {
    if (text.includes("intelroute") || text.includes("logistics")) {
      return "IntelRoute addresses the challenge of planning logistics across different transportation options. It aims to make route comparison and visualization easier through interactive maps and connected data services.";
    }

    if (text.includes("financial") || text.includes("trust")) {
      return "Financial Trust Shield explores the challenge of digital financial threats, such as phishing and synthetic media. Its goal is to investigate how AI-based analysis could help identify suspicious activity.";
    }

    if (text.includes("climate") || text.includes("rainfall")) {
      return "The Climate Digital Twin explores how machine learning can use climate datasets to understand rainfall patterns and generate predictions, supporting better analysis of climate information.";
    }
  }

  for (const rule of rules) {
    if (rule.keywords.some(keyword => text.includes(keyword))) {
      return rule.answer;
    }
  }

  if (text.includes("project") || text.includes("projects")) {
    return `Rani's featured projects include:

1. IntelRoute – Smart Supply Chain Platform
2. Financial Trust Shield – Financial security project
3. Climate Digital Twin – Climate and rainfall prediction

You can ask me about what each project does, its technologies, the problem it addresses or Rani's contribution.`;
  }

  return `I can help you explore Rani's portfolio!

Try asking me:
• What does IntelRoute do?
• What was Rani's role in IntelRoute?
• Explain Financial Trust Shield.
• How does the Climate Digital Twin work?
• What technologies does Rani use?
• What are her achievements?

You can also choose one of the suggested questions.`;
}
