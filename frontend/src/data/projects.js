import { profile } from './portfolio.js'

export const projects = [
  {
    name: 'VentureForge AI',
    subtitle: 'Multi-Agent Startup Co-Founder Platform',
    summary: 'A team of 16 AI agents coordinates startup planning tasks and pauses for human approval.',
    problem: 'Some planning tasks can run independently. Others depend on earlier decisions, and a founder needs to review the work without losing progress.',
    architecture: [
      'FastAPI starts a LangGraph workflow. Agents share state and run concurrently as soon as their dependencies are ready.',
      'PostgreSQL checkpoints preserve the workflow across human-in-the-loop approvals.',
      'An LLM gateway routes tasks to Groq, Gemini or OpenRouter. It limits retries, switches providers on failure and validates structured outputs with Pydantic.',
    ],
    contribution: 'I designed the 16-agent workflow and built the model gateway, including task-based routing, automatic fallbacks and deterministic output checks.',
    stack: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'Groq', 'Gemini', 'OpenRouter'],
    repo: profile.github + '/VentureForge-AI',
    art: 'agents',
  },
  {
    name: 'CivInsight',
    subtitle: 'Multilingual Government Scheme Support System',
    summary: 'Search 3,397 government schemes in 13 Indian languages and trace answers to cited evidence.',
    problem: 'People describe their needs in different languages and may not know the exact terms used in government scheme documents.',
    architecture: [
      'The indexing pipeline splits documents by section and token count. SHA-256 hashes identify changed content for incremental indexing.',
      'Hybrid retrieval-augmented generation (RAG) combines BGE semantic search over a Qdrant HNSW index with BM25 keyword retrieval. Reciprocal Rank Fusion merges both rankings.',
      'An LLM checks the evidence behind each answer and validates citations against the retrieved passages.',
    ],
    contribution: 'I built the multilingual retrieval pipeline, implemented incremental indexing and added evidence verification so users can check the source of an answer.',
    stack: ['Python', 'FastAPI', 'Qdrant', 'Hybrid RAG', 'Groq', 'BGE'],
    repo: profile.github + '/CivInsight',
    art: 'search',
  },
  {
    name: 'CodeMentor AI',
    subtitle: 'Voice-enabled coding assistant',
    summary: 'Students can describe a problem aloud, generate code, debug it and track their progress.',
    problem: 'Students need help understanding errors while they practice coding, including when they want to ask a question hands-free.',
    architecture: [
      'OpenAI Whisper transcribes speech. Gemini uses the transcript or a typed prompt to generate, debug and explain code in multiple languages.',
      'Flask REST endpoints handle secure authentication, coding challenges and AI requests. PostgreSQL stores accounts, submissions and progress.',
    ],
    contribution: 'At Edubot I owned the backend, designed the database and authentication layer, and implemented the voice-to-code pipeline. I delivered all five modules during the internship.',
    stack: ['Python', 'Flask', 'PostgreSQL', 'Gemini API', 'OpenAI Whisper'],
    repo: profile.github + '/Code_Mentor_Ai',
    art: 'voice',
  },
  {
    name: 'AI Resume Matchmaker',
    subtitle: 'Semantic job recommendations',
    summary: 'Matches résumés to job descriptions by meaning, with 80–85% recommendation accuracy.',
    problem: 'A résumé and a relevant job description can describe the same skills using different words, making keyword overlap unreliable.',
    architecture: [
      'The team preprocessed résumé and job description text with NLP, then used OpenAI embeddings and cosine similarity to rank opportunities.',
      'A Random Forest classifier trained on engineered features provided a baseline for comparing accuracy and interpretability.',
    ],
    contribution: 'I worked on semantic matching in a six-person team at Infosys Springboard. I built and evaluated the Random Forest baseline and compared it with embedding-based recommendations.',
    stack: ['Python', 'NLP', 'OpenAI Embeddings', 'Machine Learning', 'Vector Databases'],
    repo: profile.github + '/AI-Resume-Matchmaker_May_2024',
    art: 'match',
  },
  {
    name: 'MSME Credit Intelligence Agent',
    subtitle: 'Agentic AI · FinTech · Backend Engineering',
    status: 'Research prototype',
    summary: 'Analyzes bank statements and GST returns to produce a 0–100 creditworthiness score, flag financial risks and suggest government financing schemes for MSMEs.',
    problem: 'Micro, small and medium enterprises often have financial records spread across bank statements and tax returns. Reviewing them takes time, and business owners may miss financing schemes that fit their needs.',
    solution: 'Gemini extracts financial metrics from each document. A separate rules engine scores the business, then a retrieval pipeline uses the financial profile to find relevant schemes.',
    scope: 'For research use only. The score is experimental. This prototype is uncertified and makes no lending decisions.',
    architecture: [
      'FastAPI authenticates requests with JWT. Content hashes make repeat uploads idempotent by reusing an existing record for the same user unless the previous job failed.',
      'RabbitMQ sends work to a background worker. Message acknowledgements let the broker requeue unfinished deliveries if the worker disconnects. The worker records processing errors as failed jobs.',
      'The scoring rules assess revenue stability, liquidity, debt ratio, GST compliance and banking behaviour. The report explains the score and highlights risk factors.',
      'Retrieval-augmented generation (RAG) uses ChromaDB to find financing options, including MUDRA, SIDBI’s SMILE scheme and PMEGP.',
      'PostgreSQL stores the results. Redis caches processing status to avoid repeated database reads, and WebSockets deliver progress updates while the worker generates a PDF report.',
    ],
    contribution: 'I built the Python pipeline that connects document extraction, rule-based scoring, scheme retrieval and PDF reporting to the FastAPI backend.',
    stack: ['Python', 'FastAPI', 'Gemini API', 'RabbitMQ', 'Redis', 'PostgreSQL', 'ChromaDB', 'RAG', 'WebSockets', 'JWT'],
    repo: profile.github + '/MSME-Credit-Analyser',
    art: 'msme',
    screenshot: {
      src: '/msme-upload.png', width: 1120, height: 676,
      alt: 'MSME Credit AI upload screen with the bank statement option selected and an empty document drop zone.',
    },
    pipeline: [
      { label: 'Upload', tool: 'FastAPI + JWT', detail: 'The API authenticates the user and checks the file hash to avoid processing the same document twice.' },
      { label: 'Queue', tool: 'RabbitMQ', detail: 'A background worker picks up the job. If it disconnects before acknowledging delivery, RabbitMQ requeues the message.' },
      { label: 'Extract', tool: 'Gemini API', detail: 'Gemini turns text from a bank statement or GST return into structured financial metrics for the scoring engine.' },
      { label: 'Score', tool: 'Python rules engine', detail: 'Rules weigh revenue stability, liquidity, debt ratio, GST compliance and banking behaviour to produce a 0–100 score and risk indicators.' },
      { label: 'Match', tool: 'ChromaDB + RAG', detail: 'The financial profile guides a search for relevant financing schemes, including MUDRA, SIDBI’s SMILE and PMEGP.' },
      { label: 'Report', tool: 'PostgreSQL + PDF', detail: 'The worker saves the assessment and creates a PDF. Redis caches status and WebSockets send progress updates throughout the pipeline.' },
    ],
  },
]

export const moreProjects = [
  {
    name: 'Smart Parking System', repo: profile.github + '/Smart-Parking-System',
    summary: 'A C++ reservation system that tracks space availability and calculates fees from entry and exit times.',
  },
  {
    name: 'EpicShelf', repo: profile.github + '/EpicShelf', demo: 'https://epicshelf.aadarshsenapati.in/',
    summary: 'A PHP and MySQL book exchange with rentals, wallet payments and transaction tracking.',
  },
  {
    name: 'ConvoX', repo: profile.github + '/ConvoX-chat-app', demo: 'https://convo-x-chat-app.vercel.app/',
    summary: 'A real-time chat app with Socket.IO, group conversations, shared media and JWT authentication.',
  },
]
