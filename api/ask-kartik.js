const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(process.cwd(), "data");
const DEFAULT_MODEL = process.env.OPENAI_MODEL || "llama-3.3-70b-versatile";
const FALLBACK_MODEL = "llama-3.1-8b-instant";
const DEFAULT_BASE_URL = process.env.OPENAI_BASE_URL || "https://api.groq.com/openai/v1";
const UNAVAILABLE = "I don't currently have enough information in Kartik's portfolio knowledge base to answer that.";

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "has", "he", "his", "how", "i",
  "in", "is", "it", "kartik", "me", "of", "on", "or", "that", "the", "their", "this", "to", "what",
  "when", "where", "who", "why", "with", "about", "tell", "explain", "does"
]);

const BUILT_IN_COMMANDS = {
  about: "Kartik Jain is a Principal Product Manager at Digii / Digiicampus focused on Enterprise SaaS products for higher education institutions, especially academic operations, examination systems, workflow automation, and product intelligence.",
  experience: "Kartik has 7+ years of experience, including 5+ years in product management. His work spans engineering, analytics, product strategy, academic ERP systems, Enterprise SaaS, stakeholder management, and AI-enabled product initiatives.",
  products: "Kartik's product work includes Examination Management Systems, Academic Management Systems, Timetable Automation, Student Wellness Dashboards, Curriculum and Course Versioning, Course Registration, and academic workflow products.",
  leadership: "Kartik's leadership style is structured, collaborative, customer-focused, systems-oriented, and outcome-driven. He emphasizes clarity, decision logs, executive updates, and cross-functional alignment.",
  philosophy: "Kartik's product philosophy is grounded in first-principles thinking, user-centric design, operational clarity, scalable systems, data-informed decisions, and long-term product thinking.",
  skills: "Kartik's strengths include Product Strategy, Product Discovery, Product Operations, PRD Creation, Release Management, Product Adoption, Product Analytics, Stakeholder Management, UX Improvement, and AI-assisted product workflows.",
  help: "Try asking about Kartik's products, Examination Management Systems, Timetable Automation, Higher Education SaaS, product leadership, or product philosophy. Built-in commands: about, experience, products, leadership, philosophy, skills, help."
};

function readMarkdownFiles(dir) {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return readMarkdownFiles(fullPath);
    if (!entry.isFile() || !entry.name.endsWith(".md")) return [];
    return [{ filePath: fullPath, content: fs.readFileSync(fullPath, "utf8") }];
  });
}

function splitIntoChunks(markdown, source) {
  const sections = markdown
    .split(/\n(?=#{1,3}\s)/g)
    .map((section) => section.trim())
    .filter(Boolean);

  return sections.flatMap((section, index) => {
    const heading = section.match(/^#{1,3}\s+(.+)$/m)?.[1] || `Section ${index + 1}`;
    const paragraphs = section.split(/\n\s*\n/g).filter(Boolean);
    const chunks = [];
    let buffer = "";

    for (const paragraph of paragraphs) {
      const next = `${buffer}\n\n${paragraph}`.trim();
      if (next.length > 900 && buffer) {
        chunks.push({ source, heading, text: buffer });
        buffer = paragraph;
      } else {
        buffer = next;
      }
    }

    if (buffer) chunks.push({ source, heading, text: buffer });
    return chunks;
  });
}

function tokenize(text) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token));
}

function expandQuery(query) {
  const expansions = {
    exams: "examination evaluation result gradebook re-examination backlog question paper",
    examination: "exam evaluation result gradebook re-examination backlog question paper",
    timetable: "scheduling faculty venue cohort constraints automation",
    schedule: "timetable scheduling faculty venue cohort constraints automation",
    leadership: "structured collaborative customer-focused systems thinker outcome-driven stakeholder",
    philosophy: "first-principles user-centric operational clarity scalable outcome data-informed",
    saas: "enterprise higher education academic workflow systems",
    product: "strategy discovery operations roadmap PRD release adoption analytics",
    domain: "examination academic curriculum course registration outcome based education timetable student information wellness credit framework workflows",
    domains: "examination academic curriculum course registration outcome based education timetable student information wellness credit framework workflows",
    specialize: "examination academic curriculum course registration outcome based education timetable student information wellness credit framework workflows",
    specializes: "examination academic curriculum course registration outcome based education timetable student information wellness credit framework workflows",
    wellness: "academic social meal physical emotional wellbeing dashboard"
  };

  const terms = tokenize(query);
  const extra = terms.map((term) => expansions[term]).filter(Boolean).join(" ");
  return `${query} ${extra}`.trim();
}

function scoreChunks(query, chunks) {
  const queryTokens = tokenize(expandQuery(query));
  if (!queryTokens.length) return [];

  const docs = chunks.map((chunk) => tokenize(`${chunk.heading} ${chunk.text}`));
  const docFreq = new Map();

  for (const tokens of docs) {
    for (const token of new Set(tokens)) {
      docFreq.set(token, (docFreq.get(token) || 0) + 1);
    }
  }

  const queryFreq = frequency(queryTokens);
  const totalDocs = docs.length || 1;

  return chunks
    .map((chunk, index) => {
      const docFreqs = frequency(docs[index]);
      const allTokens = new Set([...queryFreq.keys(), ...docFreqs.keys()]);
      let dot = 0;
      let queryMag = 0;
      let docMag = 0;

      for (const token of allTokens) {
        const idf = Math.log((totalDocs + 1) / ((docFreq.get(token) || 0) + 1)) + 1;
        const queryWeight = (queryFreq.get(token) || 0) * idf;
        const docWeight = (docFreqs.get(token) || 0) * idf;
        dot += queryWeight * docWeight;
        queryMag += queryWeight ** 2;
        docMag += docWeight ** 2;
      }

      const headingBoost = queryTokens.some((token) => ["domain", "domains", "specialize", "specializes"].includes(token)) &&
        chunk.heading.toLowerCase().includes("core domains") ? 0.18 : 0;

      return {
        ...chunk,
        score: (queryMag && docMag ? dot / (Math.sqrt(queryMag) * Math.sqrt(docMag)) : 0) + headingBoost
      };
    })
    .filter((chunk) => chunk.score > 0.04)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

function frequency(tokens) {
  const map = new Map();
  for (const token of tokens) map.set(token, (map.get(token) || 0) + 1);
  return map;
}

function buildContext(matches) {
  return matches.map((match, index) => {
    return `[${index + 1}] ${match.heading}\nSource: ${path.relative(process.cwd(), match.source)}\n${match.text}`;
  }).join("\n\n---\n\n");
}

function extractiveAnswer(query, matches) {
  if (!matches.length) return UNAVAILABLE;

  const top = matches[0];
  const cleaned = cleanMarkdown(top.text.replace(/^#{1,6}\s+.+\n+/, ""));
  const queryTokens = new Set(tokenize(expandQuery(query)));
  const sentences = cleaned
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 30 && !sentence.startsWith("Key areas:") && !sentence.startsWith("Worked on:"));

  const ranked = sentences
    .map((sentence) => ({
      sentence,
      score: tokenize(sentence).filter((token) => queryTokens.has(token)).length
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.sentence);

  const bullets = top.text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.replace(/^- /, ""))
    .slice(0, 6);

  if (!ranked.length && !bullets.length) return UNAVAILABLE;

  const lead = top.heading.toLowerCase().includes("core domains") ? fallbackLead(top.heading) : (ranked[0] || fallbackLead(top.heading));
  const detail = bullets.length ? ` Key areas include ${formatList(bullets)}.` : "";
  return `${lead}${detail}`;
}

function fallbackLead(heading) {
  if (heading.toLowerCase().includes("core domains")) {
    return "Kartik specializes in higher education SaaS domains across academic, examination, curriculum, scheduling, student, and institutional workflow systems.";
  }

  return `${heading} is one of Kartik's documented product areas.`;
}

function cleanMarkdown(markdown) {
  return markdown
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*-\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

function formatList(items) {
  if (items.length <= 1) return items[0] || "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

async function callOpenAICompatible({ query, context, model = DEFAULT_MODEL }) {
  if (!process.env.OPENAI_API_KEY) return null;

  const response = await fetch(`${DEFAULT_BASE_URL.replace(/\/$/, "")}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "HTTP-Referer": "https://portfolio-xi-gilt-35.vercel.app",
      "X-Title": "ASK KARTIK"
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 420,
      messages: [
        {
          role: "system",
          content: [
            "You are ASK KARTIK, a premium portfolio intelligence layer for Kartik Jain.",
            "Answer as an executive-friendly Principal Product Manager knowledge base.",
            "Use only the retrieved context. Never invent companies, metrics, dates, or projects.",
            `If the answer is not supported by context, reply exactly: ${UNAVAILABLE}`,
            "Keep the response concise, professional, product-focused, and grounded."
          ].join(" ")
        },
        {
          role: "user",
          content: `Question: ${query}\n\nRetrieved context:\n${context}`
        }
      ]
    })
  });

  if (!response.ok) {
    const error = await response.text();
    if (model !== FALLBACK_MODEL) {
      return callOpenAICompatible({ query, context, model: FALLBACK_MODEL });
    }
    throw new Error(error || "LLM request failed");
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() || null;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const query = String(req.body?.query || "").trim();
    if (!query) return res.status(400).json({ error: "Query is required" });

    const command = BUILT_IN_COMMANDS[query.toLowerCase()];
    if (command) {
      return res.status(200).json({ answer: command, command: true, sources: [] });
    }

    const files = readMarkdownFiles(DATA_DIR);
    const chunks = files.flatMap((file) => splitIntoChunks(file.content, file.filePath));
    const matches = scoreChunks(query, chunks);

    if (!matches.length) {
      return res.status(200).json({ answer: UNAVAILABLE, sources: [] });
    }

    const context = buildContext(matches);
    const llmAnswer = await callOpenAICompatible({ query, context });
    const answer = llmAnswer || extractiveAnswer(query, matches);

    return res.status(200).json({
      answer,
      sources: matches.map((match) => ({
        heading: match.heading,
        source: path.relative(process.cwd(), match.source),
        score: Number(match.score.toFixed(3))
      }))
    });
  } catch (error) {
    return res.status(500).json({
      error: "ASK KARTIK could not generate a response.",
      detail: process.env.NODE_ENV === "development" ? error.message : undefined
    });
  }
};
