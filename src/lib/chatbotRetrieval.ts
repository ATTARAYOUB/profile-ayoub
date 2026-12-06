import { knowledgeChunks, suggestedQuestions, type ChatSource, type KnowledgeChunk } from "../data/chatbotKnowledge";
import { profile } from "../data/profile";

export type { ChatSource } from "../data/chatbotKnowledge";

export type ChatTurn = { role: "user" | "assistant"; content: string };

export type ChatReply = {
  reply: string;
  sources: ChatSource[];
  mode: "ai" | "knowledge-base";
  notice?: string;
};

const missionKeywords = [
  "mission","missions","field","intervention","site","onsite","on-site","deployment","deploiement","installation","rabat","agadir","chu","ibn sina","hospital","facility","client",
];

const MAX_CONTEXT_CHUNKS = 4;
const MAX_CONTEXT_CHARS = 4800;
const MAX_MESSAGE_CHARS = 700;
const DEFAULT_TOP_K = 4;

const STOP_WORDS = new Set([
  "a","about","an","and","are","as","at","ayoub","can","de","des","did","do","does","est","for","has","have","he","his","how","i","il","in","is","le","les","me","of","on","par","please","pour","que","quel","quelle","quels","quelles","qui","quoi","son","sur","tell","the","to","what","which","who","with","you","your",
]);

export type RetrievalResult = {
  chunks: KnowledgeChunk[];
  context: string;
  isOutOfScope: boolean;
  isSpecific: boolean;
};

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(value: string): string[] {
  return normalizeText(value)
    .split(" ")
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

const chunkTokenSets = knowledgeChunks.map((chunk) =>
  new Set(tokenize([chunk.title, ...chunk.keywords, chunk.content].join(" "))),
);

function hasAny(haystack: string, needles: string[]): boolean {
  return needles.some((needle) => haystack.includes(needle));
}

function scoreChunk(chunk: KnowledgeChunk, query: string, tokens: string[]): number {
  const normalizedQuery = normalizeText(query);
  const queryTokens = new Set(tokens);
  let score = 0;

  for (const keyword of chunk.keywords) {
    const normalizedKeyword = normalizeText(keyword);
    if (!normalizedKeyword) continue;

    if (normalizedQuery.includes(normalizedKeyword)) {
      score += normalizedKeyword.includes(" ") ? 8 : 5;
      continue;
    }

    const keywordTokens = tokenize(normalizedKeyword);
    if (keywordTokens.length > 0 && keywordTokens.every((token) => queryTokens.has(token))) {
      score += 2;
    }
  }

  const title = normalizeText(chunk.title);
  for (const token of queryTokens) {
    if (title.includes(token)) score += 2;
  }

  const index = knowledgeChunks.indexOf(chunk);
  const tokenSet = chunkTokenSets[index] ?? new Set<string>();
  for (const token of queryTokens) {
    if (tokenSet.has(token)) score += 1;
  }

  const asksMhs = hasAny(normalizedQuery, ["mhs", "morocco healthcare supplier", "rowa", "pyxis", "prolog", "hl7"]);
  if (asksMhs && chunk.id === "experience-0") score += 12;

  const asksMission = hasAny(normalizedQuery, missionKeywords);
  if (asksMission && (chunk.id.startsWith("mission") || chunk.id === "missions-overview")) score += 12;
  if (hasAny(normalizedQuery, ["rabat", "ibn sina"]) && chunk.id.startsWith("mission") && normalizeText(chunk.content).includes("rabat")) score += 10;
  if (hasAny(normalizedQuery, ["agadir"]) && chunk.id.startsWith("mission") && normalizeText(chunk.content).includes("agadir")) score += 10;

  const asksProjects = hasAny(normalizedQuery, ["project", "projects", "repo", "repository", "github", "portfolio", "built"]);
  if (asksProjects && (chunk.id === "projects-overview" || chunk.id.startsWith("project-"))) score += 4;

  const asksSkills = hasAny(normalizedQuery, ["skill", "skills", "stack", "technology", "technologies", "tool", "tools"]);
  if (asksSkills && chunk.id === "skills") score += 8;

  const asksEducation = hasAny(normalizedQuery, ["education", "study", "degree", "diploma", "school", "university", "formation"]);
  if (asksEducation && chunk.id === "education") score += 8;

  const asksCertifications = hasAny(normalizedQuery, ["certification", "certifications", "certificate", "certified", "credential", "tcf", "python", "scrum", "ibm"]);
  if (asksCertifications && chunk.id === "certifications") score += 10;

  const asksLanguages = hasAny(normalizedQuery, ["language", "languages", "arabic", "french", "english", "speak"]);
  if (asksLanguages && chunk.id === "languages") score += 10;

  const asksContact = hasAny(normalizedQuery, ["contact", "email", "phone", "linkedin", "github", "reach", "hire", "message"]);
  if (asksContact && chunk.id === "contact") score += 10;

  const asksAbout = hasAny(normalizedQuery, ["who", "about", "profile", "bio", "background", "summary", "introduce"]);
  if (asksAbout && chunk.id === "about") score += 8;

  const asksStats = hasAny(normalizedQuery, ["how many", "years", "count", "stats", "number", "repositories", "repos"]);
  if (asksStats && chunk.id === "stats") score += 8;

  return score;
}

function isPortfolioQuestion(query: string, tokens: string[]): boolean {
  const normalizedQuery = normalizeText(query);
  if (tokens.length === 0) return normalizedQuery.length > 0;

  const broadSignals = [
    "ayoub","attar","you","your","him","his","experience","project","skill","education","certification","training","language","contact","profile","background","mission","rabat","agadir","healthcare","mhs","github","linkedin","portfolio",
  ];

  if (hasAny(normalizedQuery, broadSignals)) return true;

  return knowledgeChunks.some((chunk) => scoreChunk(chunk, query, tokens) > 0);
}

export function retrieveKnowledge(query: string, topK = DEFAULT_TOP_K): RetrievalResult {
  const tokens = tokenize(query);
  const ranked = knowledgeChunks
    .map((chunk) => ({ chunk, score: scoreChunk(chunk, query, tokens) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const chunks = ranked.slice(0, topK).map((entry) => entry.chunk);
  const isOutOfScope = !isPortfolioQuestion(query, tokens);
  const isSpecific = chunks.length > 0;
  const context = buildContext(chunks);

  return { chunks, context, isOutOfScope, isSpecific };
}

export function buildContext(chunks: KnowledgeChunk[]): string {
  let remaining = MAX_CONTEXT_CHARS;
  const parts: string[] = [];

  for (const chunk of chunks.slice(0, MAX_CONTEXT_CHUNKS)) {
    let content = chunk.content.replace(/\s+/g, " ").trim();
    if (content.length > MAX_MESSAGE_CHARS * 3) {
      content = `${content.slice(0, MAX_MESSAGE_CHARS * 3).trimEnd()}...`;
    }
    const block = `Source: ${chunk.title} (${chunk.href})\n${content}`;
    if (block.length > remaining && parts.length > 0) break;
    parts.push(block);
    remaining -= block.length;
    if (remaining <= 0) break;
  }

  return parts.join("\n\n");
}

export function uniqueSources(chunks: KnowledgeChunk[]): ChatSource[] {
  const seen = new Set<string>();
  const sources: ChatSource[] = [];
  for (const chunk of chunks) {
    for (const source of chunk.sources) {
      const key = `${source.title}|${source.href}`;
      if (seen.has(key)) continue;
      seen.add(key);
      sources.push(source);
    }
  }
  return sources;
}

export function formatSourceLine(chunks: KnowledgeChunk[]): string {
  const sources = uniqueSources(chunks).slice(0, 3);
  if (sources.length === 0) return "";
  return `\n\nSources: ${sources.map((source) => source.title).join(" | ")}`;
}

export type SupportedLang = "en" | "fr" | "ar";

export function detectLanguage(value: string): SupportedLang {
  const text = value.toLowerCase();
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  const frSignals = ["bonjour", "salut", "qui", "projet", "experience", "competence", "formation", "certificat", "mission", "comment", "contact", "parle", "francais"];
  if (frSignals.some((s) => text.includes(s))) return "fr";
  return "en";
}

const FALLBACK_COPY: Record<SupportedLang, { outOfScope: string; missing: string; prefix: string }> = {
  en: {
    outOfScope: "I can only answer questions about Ayoub Attar's portfolio, experience, projects, skills, certifications, missions, and contact details.",
    missing: "I don't have that detail in Ayoub's verified portfolio records. You can ask about his experience, projects, skills, certifications, missions, or contact information.",
    prefix: "Based on Ayoub's verified portfolio:",
  },
  fr: {
    outOfScope: "Je peux uniquement répondre aux questions sur le portfolio d'Ayoub Attar : expérience, projets, compétences, certifications, missions et contact.",
    missing: "Je n'ai pas ce détail dans les informations vérifiées du portfolio d'Ayoub. Vous pouvez demander son expérience, ses projets, ses compétences, ses certifications, ses missions ou ses coordonnées.",
    prefix: "D'après le portfolio vérifié d'Ayoub :",
  },
  ar: {
    outOfScope: "?????? ??? ??????? ?? ????? ??? ??? ???? ????: ??????? ????????? ????????? ????????? ??????? ?????? ???????.",
    missing: "?? ????? ??? ??? ???????? ?? ?????? ??? ???? ???????. ????? ?????? ?? ?????? ?? ???????? ?? ???????? ?? ???????? ?? ?????? ?? ???????.",
    prefix: "????? ??? ???????? ??????? ?? ??? ????:",
  },
};

export const CHAT_FALLBACK = FALLBACK_COPY.en.missing;

export function buildLocalAnswer(query: string): ChatReply {
  const lang = detectLanguage(query);
  const { chunks, isOutOfScope, isSpecific } = retrieveKnowledge(query, 3);
  const copy = FALLBACK_COPY[lang];

  if (isOutOfScope) {
    return {
      reply: copy.outOfScope,
      sources: [{ title: "About section", href: "/#about" }, { title: "Contact section", href: "/#contact" }],
      mode: "knowledge-base",
    };
  }

  if (!isSpecific || chunks.length === 0) {
    return {
      reply: copy.missing,
      sources: [{ title: "Contact section", href: "/#contact" }],
      mode: "knowledge-base",
    };
  }

  const body = chunks.map((c) => `- ${c.summary}`).join("\n");
  return {
    reply: `${copy.prefix}\n${body}${formatSourceLine(chunks)}`,
    sources: uniqueSources(chunks).slice(0, 3),
    mode: "knowledge-base",
  };
}

export const __chatbotInternal = { suggestedQuestions, profile };
