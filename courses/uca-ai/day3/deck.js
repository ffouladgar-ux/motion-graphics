// Day 3 — Make it reliable. Université Côte d'Azur (Cannes campus). v1.
// Built from Fadi's Simplon decks (02#128–131, 01#48, 04#39, 04#42, 09#108–117), his custom GPTs
// (sources/fadi_custom_gpts.md) and book-to-skill. Notes: "•" lines are talking points.
const { Deck } = require("./engine/kit");
const notes = (...lines) => lines.map((l) => `• ${l}`).join("\n");

const deck = new Deck({
  title: "Day 3 — Make it reliable",
  author: "Fadi Fouladgar",
  out: "UCA_AI_Day3.pptx",
});

// The course prompt colour code (same as Days 1–2).
const C = { role: "FFE066", context: "8CE99A", objective: "FFA94D", result: "74C0FC", constraints: "F783AC", format: "B197FC" };

// ── Opening ───────────────────────────────────────────────────────────────
deck.cover({
  bg: "coral",
  tag: "AI in Practice · Day 3",
  headline: "Make it *reliable*",
  crossed: [
    { label: "Retype", note: "The same prompt, again." },
    { label: "Trust", note: "Every answer, blindly." },
  ],
  answer: { label: "A reusable expert", note: "saved, scheduled, sourced" },
  sub: "Today: turn your master prompt into an expert you reuse, and make it answer from real sources.",
  notes: notes(
    "Welcome back. Last session: personalise your AI and write a master prompt. Today: make it reliable.",
    "Click by click: no more retyping the same prompt, no more trusting every answer blindly.",
    "The answer: a reusable expert. Saved as a bot, running on a schedule, answering from your own documents.",
  ),
});

deck.points({
  bg: "blue",
  title: "Today's *journey*",
  items: [
    { label: "From master prompt to bot", note: "my cloned experts" },
    { label: "Your PhD expert", note: "book-to-skill, course-to-skill" },
    { label: "Scheduled tasks", note: "your prompt on autopilot" },
    { label: "Why AI makes mistakes", note: "hallucinations and bias" },
    { label: "RAG", note: "answers from your documents" },
    { label: "NotebookLM", note: "study from your own course" },
    { label: "RAG vs plain chat", note: "the test" },
  ],
  notes: notes(
    "A 6-question recap of last session, then seven parts.",
    "Morning: parts 1 to 3 (reuse). Afternoon: parts 4 to 7 (reliability).",
    "Every part ends with an exercise. By tonight: a bot of your own, a scheduled task, and a notebook built on your course.",
  ),
});

deck.grid({
  bg: "purple",
  title: "Recap quiz: *Day 2*",
  items: [
    { label: "In ODS, the O stands for…?", answer: "Objective", answerColor: "FFE066" },
    { label: "Funnel step 1: who is…?", answer: "The best at X", answerColor: "8CE99A" },
    { label: "MCP is like which port for AI?", answer: "USB-C", answerColor: "74C0FC" },
    { label: "Few-shot means giving it…?", answer: "Examples", answerColor: "FFA94D" },
    { label: "Run a master prompt how many times before trusting it?", answer: "3 times", answerColor: "B197FC" },
    { label: "Name one thing you never paste", answer: "Passwords", answerColor: "F783AC" },
  ],
  cols: 3,
  reveal: "answers",
  notes: notes(
    "15 minutes. Read each question as it lands; students write their answers on paper or in Wooclap. Don't confirm yet.",
    "Once all six are on screen, one click reveals all the answers.",
    "1: Objective (then Data, Skill). 2: \"Who is the best at X?\", then their method, steps, make me the same. 3: USB-C, one standard plug. 4: examples of the result you want. 5: three times, same input, new chats. 6: ID numbers, health information, passwords, bank details, other people's data, an employer's files.",
  ),
});

// ── Part 1: From master prompt to bot ─────────────────────────────────────
deck.statement({ bg: "teal", tag: "Part 1", lines: ["From master prompt", "to *bot*"], notes: notes("A master prompt you paste every time is good. A bot that already knows it is better.") });

deck.cards({
  bg: "amber",
  title: "Prompt, bot or *skill*?",
  cards: [
    { kicker: "MASTER PROMPT", label: "A recipe", note: "you paste it each time" },
    { kicker: "BOT", label: "A saved expert", note: "instructions + files, ready to chat" },
    { kicker: "SKILL", label: "A task pack", note: "the AI uses it when needed" },
  ],
  footer: "All three are the S in ODS",
  stress: 1,
  notes: notes(
    "Master prompt: the recipe from Day 2. Powerful, but you paste it every time.",
    "Bot: the recipe saved with its files, as an assistant you open and chat with. Same quality every time, no copy-paste.",
    "Skill: a packaged way of doing one task (instructions, files, sometimes scripts). The AI picks it up when the task comes up.",
    "Footer: all three are the Skill in ODS: the reusable way to get the result.",
  ),
});

deck.columns({
  bg: "blue",
  title: "Three names, *one idea*",
  columns: [
    { title: "ChatGPT", sub: "OpenAI", color: "10A37F", items: ["Projects", "Custom GPTs", "→ plugins on 11 Dec 2026"] },
    { title: "Gemini", sub: "Google", color: "4285F4", items: ["Gems", "→ Skills from 17 Nov 2026"] },
    { title: "Claude", sub: "Anthropic", color: "D97757", items: ["Projects", "Skills"] },
  ],
  notes: notes(
    "Each tool has its own name for a saved expert: instructions + files (+ connected tools).",
    "ChatGPT: Projects, and custom GPTs, which OpenAI retires on 11 December 2026 and replaces with plugins (OpenAI help centre, \"Custom GPT retirement and migration FAQ\"). Creating new GPTs has already stopped.",
    "Gemini: Gems are being turned into Skills from 17 November 2026 (9to5Google, Sept 2026).",
    "Claude: Projects (instructions + files) and Skills (packaged tasks).",
    "The names change; the idea stays. Check the current names before class.",
  ),
});

deck.cards({
  bg: "purple",
  title: "My bots: *brain cloning*",
  cards: [
    { kicker: "STRATEGIST", label: "Ozi Growmore", note: "from Alex Hormozi's public work" },
    { kicker: "NLP COACH", label: "Nadia Sparks", note: "from Richard Bandler's public work" },
    { kicker: "COPYWRITER", label: "Russel Scalemax", note: "from Perry Belcher's public work" },
  ],
  footer: "The best in the world, on call",
  notes: notes(
    "Brain cloning: I build a bot from everything a top expert has published (books, talks, methods), with a master prompt that makes it think and answer like them.",
    "Ozi Growmore, my strategist: built from Alex Hormozi's public work. A coach that runs short sprints and is obsessed with numbers (KPIs).",
    "Nadia Sparks, my NLP coach: built from Richard Bandler's public work, with an on-stage style inspired by Oprah and Tony Robbins. NLP = neuro-linguistic programming: language patterns for rapport and persuasion.",
    "Russel Scalemax, my copywriter: built from Perry Belcher's public work. He dissects your offer and writes the copy.",
    "TO CONFIRM WITH FADI: which bot is the Offer builder, and that Russel Scalemax is the Copywriter.",
  ),
});

deck.columns({
  bg: "teal",
  title: "10 bots, *4 families*",
  columns: [
    { title: "Marketing", sub: "5 bots", color: "F0605D", items: ["Ozi Growmore", "Max Scalzi", "Nadia Sparks", "Russel Scalemax", "Luna Marigold"] },
    { title: "Regulatory", sub: "1 bot", color: "4F46E5", items: ["Conrad Sterling"] },
    { title: "Healthy living", sub: "1 bot", color: "10B981", items: ["Lucia Vitalis"] },
    { title: "Handyman", sub: "3 bots", color: "F59E0B", items: ["Diego Sternhaus", "Elie Stahlreiter", "Ibrahim Pistonneau"] },
  ],
  notes: notes(
    "All public custom GPTs, each with a person's name so it feels like consulting an adviser.",
    "Marketing: Ozi Growmore (strategy, Hormozi), Max Scalzi (growth and community, Kane Minkus), Nadia Sparks (NLP, Bandler), Russel Scalemax (offer and copy, Perry Belcher), Luna Marigold (content on a small budget, Jenny Hoyos).",
    "Regulatory: Conrad Sterling, corporate law and M&A (Scott Barshay). Healthy living: Lucia Vitalis, physician-nutritionist (Willett, Adelle Davis and others).",
    "Handyman: Diego Sternhaus (Mercedes), Elie Stahlreiter (BMW), Ibrahim Pistonneau (Renault): built from the best brand engineers and repair mentors.",
    "The point: any expertise you need, you can clone into a bot. The links are in sources/fadi_custom_gpts.md; they are custom GPTs, so they need moving to plugins before 11 December 2026.",
  ),
});

deck.decompose({
  bg: "coral",
  title: "How I give a bot *a face*",
  parts: [
    { tag: "Name", text: "Give it a person's name that inspires confidence: top 3, no real people's names.", color: C.role },
    { tag: "Description", text: "One sentence that inspires trust, with no real names and no rights infringed.", color: C.context },
    { tag: "Photo", text: "Show me how you imagine yourself: a photorealistic corporate headshot.", color: C.objective },
  ],
  notes: notes(
    "My three prompts, run with Ozi Growmore. A name and a face make students and clients trust the adviser and use it.",
    "Name, full prompt: \"Below is a custom GPT description. Give it a person's name to inspire confidence and make it feel like the user is consulting with an adviser. Give me the top 3 name suggestions (without mentioning actual people's names or infringing on anyone's rights).\" Then: \"Give me 3 more powerful and relatable suggestions.\"",
    "Description: \"Construct a single-sentence description of [name] that inspires trust, delivers maximum impact, does not mention actual people's names, and does not infringe on any copyrights or rights.\"",
    "Photo: each bot draws itself: \"Show me how you imagine yourself as a photorealistic human in a corporate headshot, with an office or a stage backdrop.\"",
  ),
});

deck.pair({
  bg: "amber",
  title: "Every bot has a *disclaimer*",
  left: { kicker: "Inspired by", text: "public work only." },
  line: "Not affiliated, not endorsed.",
  right: { text: "Not professional advice: *check* before you act on it." },
  notes: notes(
    "Each of my bots says: inspired by the publicly available work of [person]; independently developed; not affiliated with, endorsed or sponsored by them.",
    "And: general information and entertainment only; it does not replace professional advice (medical, psychological, legal, financial, business). Use at your own risk.",
    "This matters most for health (Lucia Vitalis) and law (Conrad Sterling): a bot can be wrong with total confidence. Part 4 explains why.",
    "Rule for your own bots: never use a real person's name or face, and always say what it is inspired by.",
  ),
});

deck.points({
  bg: "blue",
  title: "Exercise: a *project* for one course",
  items: [
    { label: "Create a project", note: "Projects in ChatGPT or Claude, a Skill in Gemini" },
    { label: "Name it after one real course" },
    { label: "Upload the syllabus or your notes", note: "no one else's personal data" },
    { label: "Write its instructions", note: "\"You are my tutor for this course…\"" },
    { label: "Ask it 3 questions", note: "about that course only" },
  ],
  notes: notes(
    "20 minutes, alone. This exercise moved here from Day 2: we build on it all day.",
    "The syllabus or the course slides are ideal: the project now answers from your course, not from the whole internet.",
    "Good test questions: \"What are the 3 key ideas of week 2?\", \"Quiz me on chapter 3\", \"What will the exam probably ask?\"",
  ),
});

deck.points({
  bg: "purple",
  title: "Exercise: make it *a bot*",
  items: [
    { label: "Take your Day 2 master prompt" },
    { label: "Create a bot", note: "a Claude project, a Gemini skill or a ChatGPT project" },
    { label: "Paste the prompt as its instructions" },
    { label: "Give it a name, a description, a photo", note: "with my 3 prompts" },
    { label: "Test it 3 times", note: "same input, new chats" },
  ],
  notes: notes(
    "25 minutes, alone.",
    "ChatGPT: new custom GPTs can no longer be created (they retire on 11 December 2026); use a Project, or a plugin if your plan offers it.",
    "Name it like a person, no real names. The photo prompt works in ChatGPT and Gemini (image generation).",
    "Debrief: 3 volunteers introduce their bot by name and show one answer.",
  ),
});

// ── Part 2: Your PhD expert ───────────────────────────────────────────────
deck.statement({ bg: "teal", tag: "Part 2", lines: ["Your *PhD expert*"], notes: notes("A bot that knows one subject as deeply as a PhD: a master prompt plus the reference documents.") });

deck.decompose({
  bg: "coral",
  title: "The recipe for an *expert*",
  parts: [
    { tag: "Role", text: "The expert: \"You are a PhD in [subject], specialised in [topic].\"", color: C.role },
    { tag: "Master prompt", text: "How it works: steps, rules with numbers, deliverables.", color: C.objective },
    { tag: "Reference documents", text: "What it knows: books, course notes, articles you choose.", color: C.context },
    { tag: "Rules", text: "Answer only from the documents; say \"I don't know\" otherwise.", color: C.constraints },
    { tag: "Test questions", text: "5 real questions you already know the answers to.", color: C.result },
  ],
  notes: notes(
    "Role: precise expertise, as in Day 2's \"hire the best\".",
    "Master prompt: the method, from Day 2.",
    "Reference documents: the expert's knowledge. This is what turns a generalist into a specialist.",
    "Rules: the most important line: \"answer only from the documents, and say when you don't know\". It cuts invented answers (Part 4).",
    "Test questions: you can only trust an expert you have tested.",
  ),
});

deck.points({
  bg: "amber",
  title: "Book-to-skill in *4 steps*",
  items: [
    { label: "Install it in your agent tool", note: "npx skills add virgiliojr94/book-to-skill" },
    { label: "Give it a book", note: "/book-to-skill ./my-book.pdf" },
    { label: "It builds a skill", note: "key ideas, one file per chapter, glossary" },
    { label: "Ask your book a question", note: "it answers from the right chapter" },
  ],
  notes: notes(
    "book-to-skill: an open-source tool on GitHub (github.com/virgiliojr94/book-to-skill, MIT licence).",
    "It works in agent tools on a computer: Claude Code, Codex, Hermes Agent and others. Not in ChatGPT, Claude or Gemini in the browser. It needs Python.",
    "Input: PDF, EPUB, Word, web pages, text and Markdown. Scanned PDFs need text recognition (OCR) first.",
    "Then you ask \"/my-book [question]\" and it reads the right chapter before answering.",
    "Copyright: the licence covers the tool, not the books. Use books you own, keep the skill private (its default).",
  ),
});

deck.decompose({
  bg: "blue",
  title: "What book-to-skill *builds*",
  parts: [
    { tag: "SKILL.md", text: "The core ideas and the chapter index.", color: C.role },
    { tag: "chapters/", text: "One file per chapter, read only when needed.", color: C.context },
    { tag: "glossary.md", text: "Every key term, defined.", color: C.objective },
    { tag: "patterns.md", text: "The book's frameworks and decision rules.", color: C.result },
    { tag: "cheatsheet.md", text: "The whole book on one page.", color: C.format },
  ],
  notes: notes(
    "What you get in the skill folder (from the tool's README).",
    "SKILL.md is short (about 4,000 tokens): it loads first and points to the right chapter.",
    "Chapters load only when a question needs them: the expert stays fast and precise.",
    "Glossary, patterns (frameworks, decision rules, mistakes to avoid) and a cheat sheet: a study kit for free.",
  ),
});

deck.pair({
  bg: "purple",
  title: "Book or *course*",
  left: { kicker: "A book", text: "→ a book skill." },
  line: "Same tool, any folder of documents.",
  right: { text: "Your course folder becomes your *course-to-skill*." },
  notes: notes(
    "book-to-skill also takes a folder of documents, not just one book.",
    "Point it at a course folder (slides, notes, readings) and you get a course expert: course-to-skill.",
    "Demo it live if you can: one book or one course, then 3 questions.",
  ),
});

deck.points({
  bg: "teal",
  title: "Exercise: build your *PhD expert*",
  items: [
    { label: "Pick one subject of your degree" },
    { label: "Create a project or a skill", note: "no install needed" },
    { label: "Add 3–5 reference documents", note: "your course files, readings" },
    { label: "Paste the recipe as instructions", note: "role, method, rules" },
    { label: "Ask it 5 real questions", note: "you already know the answers" },
  ],
  notes: notes(
    "30 minutes, alone. Use the Claude project or Gemini skill; book-to-skill is for those who have an agent tool installed.",
    "Rule to include: \"Answer only from my documents. If the answer isn't there, say so.\"",
    "Score it: how many of the 5 answers were right? Which were invented?",
  ),
});

// ── Part 3: Scheduled tasks ───────────────────────────────────────────────
deck.statement({ bg: "coral", tag: "Part 3", lines: ["*Scheduled* tasks"], notes: notes("Once a prompt works, let it run by itself: daily, weekly, or at a set time.") });

deck.cards({
  bg: "blue",
  title: "From prompt to *autopilot*",
  cards: [
    { kicker: "STEP 1", label: "Works once", note: "you tested it" },
    { kicker: "STEP 2", label: "Works every time", note: "a master prompt or a bot" },
    { kicker: "STEP 3", label: "Runs by itself", note: "a scheduled task" },
  ],
  footer: "Only schedule what you tested",
  stress: 2,
  notes: notes(
    "Step 1: a prompt that gave a good result once.",
    "Step 2: a master prompt or bot that gives the same quality every time (Day 2: test it 3 times).",
    "Step 3: a scheduled task: the AI runs it for you at a set time and sends you the result.",
    "Footer: never schedule a prompt you haven't tested; you'd get bad results on autopilot.",
  ),
});

deck.cards({
  bg: "amber",
  title: "Where it *lives*",
  cards: [
    { kicker: "CHATGPT", label: "Tasks", note: "free plan: up to 3 active" },
    { kicker: "CLAUDE", label: "Scheduled tasks", note: "paid plans" },
    { kicker: "GEMINI", label: "Scheduled actions", note: "AI Pro and Ultra" },
  ],
  footer: "Check your plan on the day",
  stress: 0,
  notes: notes(
    "ChatGPT Tasks: reported free since August 2026, up to 3 active tasks, at most daily, with flexible timing on the free plan (several guides; check on the day).",
    "Claude scheduled tasks: all paid plans (Pro, Max, Ultra, Team, Enterprise), per Claude's help centre. Cloud tasks keep running when your computer is off.",
    "Gemini scheduled actions: Google AI Pro and Ultra subscribers and some Workspace plans (since June 2025); up to 10 active.",
    "So for students on free plans: ChatGPT is the way in.",
  ),
});

deck.points({
  bg: "purple",
  title: "Exercise: a *Monday* study plan",
  items: [
    { label: "Open ChatGPT", note: "or your paid tool" },
    { label: "Write the prompt", note: "\"Every Monday at 8:00, plan my week of revision for…\"" },
    { label: "Add your context", note: "courses, deadlines, free time" },
    { label: "Check it in the tasks list", note: "and edit the time" },
  ],
  notes: notes(
    "15 minutes, alone.",
    "Simply asking ChatGPT \"every Monday at 8:00, …\" creates a task; it appears in the tasks list.",
    "Better: use their tested master prompt from Day 2 as the task's prompt.",
    "Remind them to delete test tasks after class if they don't want them.",
  ),
});

// ── Part 4: Why AI makes mistakes ─────────────────────────────────────────
deck.statement({ bg: "teal", tag: "Part 4", lines: ["Why AI makes", "*mistakes*"], notes: notes("Before we trust a bot, we need to know how it fails.") });

deck.pair({
  bg: "coral",
  title: "The *hallucination*",
  left: { kicker: "It sounds", text: "100% sure." },
  line: "A false answer, presented as a certain fact.",
  right: { text: "Confident, fluent and *wrong*: that's a hallucination." },
  notes: notes(
    "From my Simplon deck: a hallucination is a false or misleading answer presented as a certain fact.",
    "Why: remember Day 1, it predicts the most likely next word. A likely sentence is not always a true one.",
    "Classic examples: invented book titles, fake quotes, academic references that don't exist.",
  ),
});

deck.cards({
  bg: "blue",
  title: "Three *causes*",
  cards: [
    { kicker: "NO SOURCE", label: "It guesses", note: "it predicts; it doesn't look up" },
    { kicker: "OUTDATED", label: "Old knowledge", note: "its training stops at a date" },
    { kicker: "NO CONTEXT", label: "Missing facts", note: "it doesn't know your situation" },
  ],
  footer: "Sources are the cure",
  notes: notes(
    "From my Simplon decks: ChatGPT is not a knowledge model; it only produces the most likely text given the context and its training.",
    "No source: without documents, it fills the gaps with probable words.",
    "Outdated: its knowledge stops at its training date, unless it searches the web.",
    "No context: it doesn't know your course, your company, your case.",
    "Footer: give it the source (your documents, a web search) and most hallucinations go away. That's RAG, Part 5.",
  ),
});

deck.pair({
  bg: "amber",
  title: "The *bias*",
  left: { kicker: "Its data has", text: "stereotypes." },
  line: "Language, gender, origin, age, religion…",
  right: { text: "It *repeats them at scale*, unless we correct it." },
  notes: notes(
    "From my Simplon deck: generative AI reproduces and industrialises the biases and stereotypes in its training data.",
    "Day 1 example: Amazon's hiring AI learned to prefer men from past CVs (2018).",
    "Solutions exist: more inclusive data, alignment by the AI companies, and your prompt (\"use diverse examples\", \"check for bias\").",
  ),
});

deck.checklist({
  bg: "purple",
  title: "Protect *yourself*",
  items: ["Check reliable sources", "Question every answer", "Cross several sources", "Watch for bias"],
  side: { big: "Trust, but verify." },
  notes: notes(
    "From my Simplon deck: the user must stay alert.",
    "Check the information with reliable sources. Question the AI's results with a critical mind.",
    "Look at several sources for different perspectives. Be aware of the AI's biases and what they imply.",
    "Generative AI platforms are not search engines: they don't guarantee the truth.",
  ),
});

deck.points({
  bg: "teal",
  title: "Exercise: catch it *inventing*",
  items: [
    { label: "Ask for 5 academic references", note: "on a niche topic from your degree" },
    { label: "Check each one", note: "Google Scholar, the library catalogue" },
    { label: "Count the invented ones" },
    { label: "Give it a real source and ask again", note: "what changed?" },
  ],
  notes: notes(
    "15 minutes, in pairs.",
    "Use a plain chat without web search, so it answers from memory. Many models now search the web; switch it off if you can.",
    "Expect invented authors, wrong years, or real titles with the wrong journal.",
    "Then paste a real article and ask the same question: the answer now cites what's in the document.",
  ),
});

// ── Part 5: RAG ───────────────────────────────────────────────────────────
deck.statement({ bg: "coral", tag: "Part 5", lines: ["*RAG*: answers from", "your documents"], notes: notes("RAG = Retrieval-Augmented Generation: first find the right passages in your documents, then write the answer from them.") });

deck.pair({
  bg: "blue",
  title: "Closed book, *open book*",
  left: { kicker: "Plain chat", text: "a closed-book exam." },
  line: "It answers from memory.",
  right: { text: "RAG is an *open-book exam*: it reads your documents first." },
  notes: notes(
    "Plain chat: like a student in a closed-book exam, it answers from what it remembers, and guesses the rest.",
    "RAG: an open-book exam. It looks up the right pages in your documents, then answers, with the source.",
    "From my Simplon deck: unlike classic chatbots, RAG draws on your own data for precise, up-to-date, personalised answers.",
  ),
});

deck.points({
  bg: "amber",
  title: "How *RAG* works",
  items: [
    { label: "Your documents", note: "PDFs, Word, emails, notes" },
    { label: "Cut into chunks", note: "small passages" },
    { label: "Indexed", note: "each chunk becomes numbers (Day 1: vectors)" },
    { label: "Your question finds the right chunks", note: "by meaning, not just keywords" },
    { label: "The answer, with its sources", note: "you can check every claim" },
  ],
  notes: notes(
    "1. Your documents go in: PDF, Word, emails, databases (my Simplon deck: all your documents indexed automatically).",
    "2. They are cut into chunks, small passages of a few paragraphs.",
    "3. Each chunk becomes a vector, the lists of numbers from Day 1, so the system can compare meanings.",
    "4. Your question becomes a vector too; the closest chunks are retrieved.",
    "5. The AI writes the answer from those chunks only, and cites them.",
  ),
});

deck.cards({
  bg: "purple",
  title: "Where *RAG* helps",
  cards: [
    { kicker: "STUDIES", label: "Your courses", note: "notes, slides, readings" },
    { kicker: "HR", label: "Policies", note: "leave, benefits, rules" },
    { kicker: "FINANCE", label: "Procedures", note: "tax rules, accounting norms" },
    { kicker: "PROJECTS", label: "Methods", note: "templates, past projects" },
  ],
  footer: "Your documents, your answers",
  notes: notes(
    "From my Simplon deck (use cases for small businesses), plus the student case.",
    "Studies: ask your own course. HR: instant access to leave procedures, benefits, internal rules.",
    "Finance: tax procedures, accounting norms, past transactions. Projects: methods, templates, lessons from past projects.",
    "Also from my deck: a company chatbot specialised on its knowledge base (video conferences, clinical cases…).",
  ),
});

deck.points({
  bg: "teal",
  title: "Exercise: *draw* the pipeline",
  items: [
    { label: "Pick a real use", note: "your course, a job, a company" },
    { label: "Draw the 5 boxes on paper", note: "documents → chunks → index → question → answer" },
    { label: "Name the documents", note: "what exactly goes in?" },
    { label: "Write one question it should answer" },
  ],
  notes: notes(
    "10 minutes, in pairs.",
    "Check: do they know what a chunk is, and why the answer can cite its source?",
    "2 pairs show their drawing.",
  ),
});

// ── Part 6: NotebookLM ────────────────────────────────────────────────────
deck.statement({ bg: "coral", tag: "Part 6", lines: ["*NotebookLM*", "RAG for everyone"], notes: notes("Google's free RAG tool: you bring the sources, it answers only from them, with citations.") });

deck.grid({
  bg: "blue",
  title: "What NotebookLM *makes*",
  by: "row",
  items: [
    { label: "Chat with citations" },
    { label: "Audio overview" },
    { label: "Video overview" },
    { label: "Mind map" },
    { label: "Reports and study guides" },
    { label: "Flashcards" },
    { label: "Quiz" },
    { label: "Infographic and slides" },
  ],
  notes: notes(
    "notebooklm.google.com. Add sources (PDF, Google Docs, websites, YouTube videos), then everything it makes comes from them.",
    "Chat: every answer has numbered citations; click one to see the passage.",
    "Audio overview: a two-host podcast about your sources. Video overview: a narrated video. Mind map: the topics and how they connect.",
    "Reports and study guides, flashcards, quizzes, infographics and slide decks: a full revision kit from one course.",
    "Since April 2026 notebooks also sync into the Gemini app. Check the name and features on the day: they change often.",
  ),
});

deck.points({
  bg: "amber",
  title: "Exercise: *NotebookLM*",
  items: [
    { label: "Create a notebook", note: "notebooklm.google.com" },
    { label: "Add one course", note: "slides, notes, readings" },
    { label: "Ask 3 questions", note: "click the citations" },
    { label: "Make a study guide" },
    { label: "Make an audio overview", note: "listen on the way home" },
  ],
  notes: notes(
    "30 minutes, alone. A free Google account is enough.",
    "Use only their own course material. No personal data.",
    "Show-and-tell: one student plays 30 seconds of their audio overview.",
  ),
});

// ── Part 7: RAG vs plain chat ─────────────────────────────────────────────
deck.statement({ bg: "purple", tag: "Part 7", lines: ["RAG vs", "*plain chat*"], notes: notes("The proof: same questions, with and without sources.") });

deck.points({
  bg: "teal",
  title: "Exercise: the *test*",
  items: [
    { label: "Write 5 questions on your course" },
    { label: "Ask them in a plain chat", note: "no files, no web search" },
    { label: "Ask them in your notebook" },
    { label: "Score each answer: 0, 1 or 2", note: "wrong, partly right, right" },
    { label: "Share your scores", note: "which one invented things?" },
  ],
  notes: notes(
    "20 minutes, alone, then share.",
    "Expected: NotebookLM scores higher on course-specific questions, and says when the answer isn't in the sources.",
    "Discuss: when is plain chat still fine? (General knowledge, brainstorming, writing.) When do you need sources? (Facts, figures, your course, your company.)",
  ),
});

// ── Close ─────────────────────────────────────────────────────────────────
deck.close({
  bg: "green",
  title: "Today: make it *reliable*.",
  lead: "Remember",
  chips: ["Save the expert", "Schedule it", "Use sources"],
  badge: "Next: AI in your tools",
  notes: notes(
    "Save the expert: a bot or a skill, with a name and a disclaimer.",
    "Schedule it: only what you tested.",
    "Use sources: RAG and NotebookLM beat memory for facts.",
    "Next session: AI inside the tools you already use (Copilot in Microsoft 365, Gemini in Google Workspace), then images, video and voice.",
    "Homework: add one more course to your notebook and make its quiz.",
  ),
});

deck.build();
