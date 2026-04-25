const ACTION_VERBS = [
  "achieved","improved","launched","led","managed","designed","built","created","developed",
  "implemented","increased","reduced","optimized","negotiated","delivered","spearheaded",
  "architected","automated","streamlined","accelerated","mentored","drove","established",
  "founded","generated","orchestrated","pioneered","produced","resolved","transformed",
  "engineered","analyzed","collaborated","executed","facilitated","initiated","modernized"
];

const SOFT_BUZZWORDS = [
  "team player","hard worker","detail-oriented","go-getter","synergy","results-driven",
  "self-motivated","think outside the box","dynamic","passionate","guru","ninja","rockstar"
];

const SECTION_PATTERNS: { name: string; regex: RegExp }[] = [
  { name: "Contact / Email", regex: /[\w.+-]+@[\w-]+\.[\w.-]+/ },
  { name: "Phone", regex: /(\+?\d[\d\s().-]{7,}\d)/ },
  { name: "Experience", regex: /\b(experience|employment|work history)\b/i },
  { name: "Education", regex: /\b(education|academic|university|college|bachelor|master|phd)\b/i },
  { name: "Skills", regex: /\b(skills|technologies|tech stack|competencies)\b/i },
  { name: "Summary / Objective", regex: /\b(summary|objective|profile|about)\b/i },
  { name: "Projects", regex: /\b(projects?|portfolio)\b/i },
];

export interface AnalysisResult {
  overallScore: number;
  wordCount: number;
  categories: {
    name: string;
    score: number; // 0-100
    summary: string;
    issues: string[];
    wins: string[];
  }[];
  matchedKeywords: string[];
  missingKeywords: string[];
  detectedSections: string[];
  missingSections: string[];
}

export function analyzeResume(resumeText: string, jobDescription = ""): AnalysisResult {
  const text = resumeText.trim();
  const lower = text.toLowerCase();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // Sections
  const detectedSections: string[] = [];
  const missingSections: string[] = [];
  for (const s of SECTION_PATTERNS) {
    if (s.regex.test(text)) detectedSections.push(s.name);
    else missingSections.push(s.name);
  }
  const sectionScore = Math.round((detectedSections.length / SECTION_PATTERNS.length) * 100);

  // Length
  let lengthScore = 100;
  const lengthIssues: string[] = [];
  const lengthWins: string[] = [];
  if (wordCount < 200) { lengthScore = 35; lengthIssues.push("Resume is too short (<200 words). Aim for 400–800."); }
  else if (wordCount < 350) { lengthScore = 70; lengthIssues.push("A bit short. Consider expanding accomplishments."); }
  else if (wordCount > 1100) { lengthScore = 65; lengthIssues.push("Resume is quite long. Tighten to 1–2 pages."); }
  else { lengthWins.push(`Good length: ${wordCount} words.`); }

  // Action verbs
  const verbHits = ACTION_VERBS.filter((v) => new RegExp(`\\b${v}\\b`, "i").test(text));
  const verbScore = Math.min(100, Math.round((verbHits.length / 12) * 100));
  const verbIssues: string[] = [];
  const verbWins: string[] = [];
  if (verbHits.length < 5) verbIssues.push("Use more strong action verbs (Led, Built, Optimized, Delivered).");
  else verbWins.push(`Strong verb usage: ${verbHits.slice(0, 8).join(", ")}.`);

  // Quantifiable metrics: numbers, %, $
  const metricMatches = text.match(/\b\d+(\.\d+)?%|\$\s?\d|\b\d{2,}\b/g) || [];
  const metricScore = Math.min(100, Math.round((metricMatches.length / 8) * 100));
  const metricIssues: string[] = [];
  const metricWins: string[] = [];
  if (metricMatches.length < 3) metricIssues.push("Add measurable impact (%, $, time saved, scale).");
  else metricWins.push(`${metricMatches.length} quantifiable results detected.`);

  // Buzzwords / clichés
  const buzzHits = SOFT_BUZZWORDS.filter((b) => lower.includes(b));
  const buzzScore = Math.max(0, 100 - buzzHits.length * 20);
  const buzzIssues = buzzHits.length ? [`Avoid clichés: ${buzzHits.join(", ")}.`] : [];
  const buzzWins = buzzHits.length ? [] : ["No tired buzzwords detected."];

  // ATS keyword match vs job description
  let matchedKeywords: string[] = [];
  let missingKeywords: string[] = [];
  let atsScore = 75;
  const atsIssues: string[] = [];
  const atsWins: string[] = [];
  if (jobDescription.trim()) {
    const jdWords = Array.from(
      new Set(
        jobDescription
          .toLowerCase()
          .replace(/[^\w\s+#.-]/g, " ")
          .split(/\s+/)
          .filter((w) => w.length > 3 && !STOPWORDS.has(w))
      )
    );
    // Heuristic: keep words that look like skills/keywords (top by frequency in JD)
    const freq = new Map<string, number>();
    for (const w of jobDescription.toLowerCase().split(/\s+/)) {
      const c = w.replace(/[^\w+#.-]/g, "");
      if (c.length > 3 && !STOPWORDS.has(c)) freq.set(c, (freq.get(c) || 0) + 1);
    }
    const topKeywords = jdWords
      .sort((a, b) => (freq.get(b) || 0) - (freq.get(a) || 0))
      .slice(0, 25);
    matchedKeywords = topKeywords.filter((k) => lower.includes(k));
    missingKeywords = topKeywords.filter((k) => !lower.includes(k));
    atsScore = Math.round((matchedKeywords.length / Math.max(1, topKeywords.length)) * 100);
    if (atsScore < 50) atsIssues.push(`Only ${matchedKeywords.length}/${topKeywords.length} job keywords matched.`);
    else atsWins.push(`${matchedKeywords.length}/${topKeywords.length} job keywords matched.`);
  } else {
    atsIssues.push("Add a job description to enable ATS keyword matching.");
  }

  const sectionIssues = missingSections.length
    ? [`Missing: ${missingSections.join(", ")}.`]
    : [];
  const sectionWins = detectedSections.length
    ? [`Detected: ${detectedSections.join(", ")}.`]
    : [];

  const categories = [
    { name: "ATS Keyword Match", score: atsScore, summary: "How well your resume matches the job description.", issues: atsIssues, wins: atsWins },
    { name: "Sections & Structure", score: sectionScore, summary: "Standard resume sections present.", issues: sectionIssues, wins: sectionWins },
    { name: "Action Verbs", score: verbScore, summary: "Strong, varied verbs that show ownership.", issues: verbIssues, wins: verbWins },
    { name: "Quantifiable Impact", score: metricScore, summary: "Numbers, percentages, and dollar figures.", issues: metricIssues, wins: metricWins },
    { name: "Length", score: lengthScore, summary: "Word count appropriate for 1–2 pages.", issues: lengthIssues, wins: lengthWins },
    { name: "Clarity & Tone", score: buzzScore, summary: "Free of clichés and filler buzzwords.", issues: buzzIssues, wins: buzzWins },
  ];

  const overallScore = Math.round(
    categories.reduce((sum, c) => sum + c.score, 0) / categories.length
  );

  return {
    overallScore,
    wordCount,
    categories,
    matchedKeywords,
    missingKeywords,
    detectedSections,
    missingSections,
  };
}

const STOPWORDS = new Set([
  "the","and","for","with","that","this","from","your","you","our","are","was","were","will",
  "have","has","had","not","but","all","any","can","its","into","than","then","they","them",
  "their","there","these","those","over","under","when","what","which","while","also","each",
  "more","most","some","such","very","work","role","team","teams","using","use","used","able",
  "across","based","etc","other","within","through","plus","including","include","includes",
  "year","years","strong","good","great","excellent","ability","skills","skill","experience",
  "required","preferred","must","should","would","could","level","junior","senior","mid",
  "candidate","candidates","company","companies","position","positions","job","jobs","apply",
]);