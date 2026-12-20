export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const GENERAL_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the single best practice before committing code to a public repository?',
    options: [
      'Put your API keys directly inside config.ts so reviewers can run it',
      'Store secrets in environment variables and commit an .env.example template',
      'Zip node_modules so the reviewer does not have to install packages',
      'Disable all error messages to keep logs clean',
    ],
    correctIndex: 1,
    explanation: 'Secrets must stay out of git history; provide an .env.example file instead.',
  },
  {
    id: 'q2',
    question: 'Which HTTP status code properly indicates that a request exceeded a rate limit?',
    options: ['200 OK', '302 Found', '404 Not Found', '429 Too Many Requests'],
    correctIndex: 3,
    explanation: 'HTTP 429 communicates rate limiting clearly to clients and retry logic.',
  },
  {
    id: 'q3',
    question: 'When evaluating a classification model on an imbalanced dataset (95% negative / 5% positive), which metric is most misleading alone?',
    options: ['Accuracy', 'Precision-Recall AUC', 'F1 Score', 'Recall'],
    correctIndex: 0,
    explanation: 'Predicting the majority class every time gives 95% accuracy while catching zero positive cases.',
  },
  {
    id: 'q4',
    question: 'What makes a GitHub README genuinely useful to an engineer reviewing your project?',
    options: [
      'Only pasting the assignment prompt verbatim',
      'A clear summary, setup steps, architecture overview, and screenshots/demo link',
      'Leaving it completely empty so the code speaks for itself',
      'Listing 50 buzzwords without linking runnable code',
    ],
    correctIndex: 1,
    explanation: 'Reviewers and recruiters evaluate clarity, reproducibility, and real trade-offs.',
  },
  {
    id: 'q5',
    question: 'In a RAG (Retrieval-Augmented Generation) pipeline, why do we split long documents into chunks?',
    options: [
      'To hide half the document from the user',
      'So vector retrieval returns focused, relevant passages within the model context window',
      'Because LLMs cannot read English sentences longer than 10 words',
      'To avoid writing prompts',
    ],
    correctIndex: 1,
    explanation: 'Chunking improves retrieval precision and keeps citations tied to exact source passages.',
  },
  {
    id: 'q6',
    question: 'Which Git workflow habit makes weekly code review fastest?',
    options: [
      'One giant commit named "final_final_v2" after 4 weeks',
      'Small, descriptive commits grouped by logical feature or milestone',
      'Deleting the .git folder before submitting',
      'Force-pushing broken code directly without checking',
    ],
    correctIndex: 1,
    explanation: 'Atomic commits with clear messages show engineering discipline and simplify review.',
  },
  {
    id: 'q7',
    question: 'In SQL, what is the purpose of adding a well-chosen index on a frequently filtered column?',
    options: [
      'It automatically backs up your database to the cloud',
      'It speeds up read lookups by avoiding full table scans on large datasets',
      'It removes all duplicate rows from the table permanently',
      'It encrypts passwords inside the column',
    ],
    correctIndex: 1,
    explanation: 'Indexes accelerate lookups and joins at the small cost of extra write/storage overhead.',
  },
  {
    id: 'q8',
    question: 'If your weekly milestone hits a blocker two days before the deadline, what should you do?',
    options: [
      'Copy an unrelated repository and claim it as your work',
      'Ghost the program until next month',
      'Ship your working slice, document what is blocked and what you tried, and ask for feedback',
      'Wait silently hoping the deadline disappears',
    ],
    correctIndex: 2,
    explanation: 'Transparent engineering communication and shipping honest incremental work beats silence.',
  },
];
