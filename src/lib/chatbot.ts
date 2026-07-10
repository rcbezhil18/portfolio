interface ChatbotResponse {
  message: string;
  suggestedPrompts?: string[];
}

interface IntentPattern {
  keywords: string[];
  response: string;
  prompts: string[];
}

const intents: IntentPattern[] = [
  {
    keywords: ["hi", "hello", "hey", "hola", "yo", "greetings", "g'day", "whats up"],
    response: "Hello! I am Ezhil's virtual assistant. I can guide you through his projects, technical stack, academic achievements, or contact channels. What would you like to know?",
    prompts: ["Show technical skills", "Tell me about his projects", "Where does he study?"]
  },
  {
    keywords: ["who are you", "what is your name", "identify yourself", "chatbot name"],
    response: "I am Ezhil's custom-built portfolio assistant! I run on a semantic matching engine designed to give recruiters instant, detailed answers about his qualifications. Think of me as his digital representative.",
    prompts: ["What projects has he built?", "View his resume", "Get contact info"]
  },
  {
    keywords: ["skills", "technical stack", "technologies", "frameworks", "tools", "languages", "programming"],
    response: "Ezhil's skills are structured across four main categories:\n- **Languages:** Java, SQL, HTML/CSS, Basic C/C++, Basic Python\n- **Networking & Security:** Computer Networks, Network Protocols, Cybersecurity, DBMS, Normalization, ER Diagrams, SQL Queries\n- **Tools & Platforms:** Git, GitHub, VS Code, Google Colab\n- **Concepts:** Web Development, Database Design, Data Structures, Algorithms, Operating Systems, Computer Networks\n\nHe specializes in backend query optimization and software design.",
    prompts: ["Does he know React?", "What database does he use?", "Tell me about his projects"]
  },
  {
    keywords: ["react", "next.js", "nextjs", "frontend", "ui", "tailwind"],
    response: "Ezhil builds Next.js layouts, designs responsive styling in Tailwind CSS, and works with React and TypeScript frontend components.",
    prompts: ["Tell me about the Certificate Generator", "View his skills", "Is he open to internships?"]
  },
  {
    keywords: ["java", "dsa", "data structures", "algorithms", "c++", "c"],
    response: "Java is Ezhil's primary language for core programming and problem-solving. He has solved over 300 DSA challenges across LeetCode, HackerRank, and GeeksforGeeks, covering arrays, search algorithms, and backtracking optimization.",
    prompts: ["Tell me about the Exam Seating Allocation project", "What is his CGPA?", "Download Resume"]
  },
  {
    keywords: ["database", "sql", "mysql", "postgresql", "supabase", "mongodb", "backend", "node"],
    response: "For backend architectures, Ezhil designs databases using SQL and MySQL. He is comfortable writing optimized SQL queries, structuring transaction-safe tables, managing Normalization, and designing ER diagrams.",
    prompts: ["Tell me about the DBMS project", "Submit contact form", "View certifications"]
  },
  {
    keywords: ["project", "projects", "works", "portfolio", "builds"],
    response: "Ezhil has built four major engineering projects:\n1. **Exam Seating Allocation System** (React, Node.js, MySQL - Backtracking seat distribution)\n2. **Certificate Generator** (React, Canvas API, Resend - Bulk cert dispatch)\n3. **Client Management & Inventory System (DBMS)** (Next.js, SQL, Clerk - CRUD portal)\n4. **Heart Disease Predictor (AI/ML)** (Python, Flask, Scikit-Learn - Risk screening model)\n\nWhich case study would you like to explore?",
    prompts: ["Tell me about Exam Seating Allocation", "Tell me about Certificate Generator", "Show me the DBMS project"]
  },
  {
    keywords: ["exam seat", "seat allocation", "allocation system", "seating"],
    response: "The **Exam Seating Allocation System** is designed to solve manual desk scheduling. It maps student count lists against room configurations to produce optimized seating patterns, ensuring conflict-free seating layouts.",
    prompts: ["Is the code open source?", "Tell me about the Certificate Generator"]
  },
  {
    keywords: ["certificate", "generator", "bulk certs"],
    response: "The **Certificate Generator** is a bulk distribution platform that automates PDF creation based on template parameters and dynamic user input datasets.",
    prompts: ["Tell me about the Heart Predictor", "What is his GitHub profile?"]
  },
  {
    keywords: ["crm", "client management", "billing", "invoice", "dbms project"],
    response: "The **Client Management & Inventory System (DBMS)** is a store inventory and client relations dashboard designed to execute CRUD operations with a highly structured database design using SQL.",
    prompts: ["Show technical skills", "Where is he located?"]
  },
  {
    keywords: ["heart", "predictor", "disease", "classifier", "flask", "python", "machine learning", "ml"],
    response: "The **Heart Disease Predictor (AI/ML)** is an AI-powered diagnostic screening portal. It connects a React frontend to a Python Flask API running a trained Scikit-Learn Random Forest Classifier to output disease probabilities.",
    prompts: ["What certifications does he hold?", "How can I contact him?"]
  },
  {
    keywords: ["education", "college", "study", "university", "grades", "gpa", "cgpa", "degree", "marks", "ramco", "rit"],
    response: "Ezhil is pursuing his Bachelor of Engineering in Computer Science and Engineering at Ramco Institute of Technology Rajapalayam Viduthunagar (RIT RJPM). He maintains a cumulative **aggregate score of 75%** in his 2nd Year.",
    prompts: ["What are his achievements?", "Download Resume"]
  },
  {
    keywords: ["certification", "certifications", "credentials", "nptel", "hackerrank"],
    response: "Ezhil holds multiple verify credentials:\n- **NPTEL Java Certification** (Silver + Elite)\n- **Generative AI** (Google Cloud)\n- **SQL Certification** (HackerRank)\n- **Python Fundamentals** (IBM)\n- **Machine Learning Basics** (Kaggle)\n- **Web Development Fundamentals** (Coursera)\n\nYou can review credential codes on the Certifications page.",
    prompts: ["Go to Certifications page", "What is Ezhil's email address?"]
  },
  {
    keywords: ["achievement", "achievements", "awards", "hackathon", "won", "winner"],
    response: "Some of Ezhil's achievements include:\n- Engineered the **Exam Seating Allocation System** using alternate backtracking, winning recognition for scheduling optimization.\n- Earned NPTEL Java Certification with **Silver + Elite** recognition.\n- Completed 6 professional credentials in development, database systems, and machine learning.",
    prompts: ["What is his tech stack?", "Get contact info"]
  },
  {
    keywords: ["contact", "email", "phone", "whatsapp", "locate", "location", "india", "tamil nadu", "map"],
    response: "Ezhil is based in **Tamil Nadu, India** (open to remote and relocation roles). You can contact him via:\n- **Email:** mu8754263278@gmail.com\n- **Phone/WhatsApp:** +91 87542 63278\n- **Socials:** GitHub (@rcbezhil18) & LinkedIn (ezhilarasan--m)\n\nSubmitting the form on the **Contact page** will instantly send him a WhatsApp alert and email notification!",
    prompts: ["Go to Contact Page", "Download Resume"]
  },
  {
    keywords: ["resume", "cv", "download", "pdf"],
    response: "You can download Ezhil's resume on the Resume page! He provides two versions: a highly optimized ATS-friendly layout for standard application portals, and a modern styled PDF for direct recruiter review.",
    prompts: ["Go to Resume Page", "Show technical skills"]
  },
  {
    keywords: ["internship", "job", "hire", "placements", "recruit", "intern", "salary", "work"],
    response: "Yes! Ezhil is actively seeking internships and software engineering roles starting immediately. He has experience in SQL databases, Java programming, computer networks, and is ready to contribute to software development teams.",
    prompts: ["Download Resume", "Get Ezhil's email address", "Tell me about his projects"]
  },
  {
    keywords: ["why should i hire", "why ezhil", "why hire"],
    response: "You should hire Ezhil because he combines a solid aggregate score (75%) with proven practical coding skills in Java and SQL. He has built real systems (like alternating seating grids and bulk certificate engines) and holds credentials from NPTEL, HackerRank, and Google Cloud.",
    prompts: ["Tell me about his projects", "View his skills", "Download Resume"]
  }
];

export function getChatbotResponse(query: string): ChatbotResponse {
  const q = query.toLowerCase().trim();

  // 1. Match defined intents
  for (const intent of intents) {
    if (intent.keywords.some((kw) => q.includes(kw))) {
      return {
        message: intent.response,
        suggestedPrompts: intent.prompts
      };
    }
  }

  // 2. Dynamic Conversational parser for subject extraction
  if (q.includes("why") || q.includes("how")) {
    if (q.includes("code") || q.includes("program") || q.includes("software")) {
      return {
        message: "Ezhil writes clean, structured code using Java and SQL because it enforces strong object-oriented principles and ensures safe relational database schemas. He focuses on optimization to make codebases easy to scale and audit.",
        suggestedPrompts: ["Show technical skills", "Tell me about his projects"]
      };
    }
    if (q.includes("design") || q.includes("animate") || q.includes("look")) {
      return {
        message: "Ezhil designs portfolio pages with deep dark glassmorphism, glowing auroras, and smooth transitions because he believes professional tools should look premium, wowing clients and recruiters at first glance.",
        suggestedPrompts: ["View Projects", "View his skills"]
      };
    }
  }

  if (q.includes("github") || q.includes("git")) {
    return {
      message: "You can find Ezhil's open-source projects on GitHub at **github.com/rcbezhil18**. He maintains repository logs for his certificate generator, exam seating allocation, DBMS portal, and machine learning models.",
      suggestedPrompts: ["What is his email address?", "Show technical skills"]
    };
  }

  if (q.includes("linkedin") || q.includes("social")) {
    return {
      message: "You can connect with Ezhil on LinkedIn at **linkedin.com/in/ezhilarasan--m**. He shares updates regarding software engineering, databases, and certifications.",
      suggestedPrompts: ["Download his Resume", "Go to Contact page"]
    };
  }

  // 3. Fallback response
  return {
    message: `I'm not quite sure how to answer that question regarding "${query}". However, I can tell you that Ezhil is an exceptionally driven student developer specializing in Java, MySQL, and Computer Networks. Would you like to check out his top projects or get his contact info?`,
    suggestedPrompts: ["Show me his projects", "View his technical skills", "Get contact info"]
  };
}
