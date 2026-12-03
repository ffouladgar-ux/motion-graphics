// Day 4 — From your sources to your visuals. Université Côte d'Azur (Cannes campus). v1.
// Built from Fadi's review of session 4 and his list for this session: RAG (deferred), NotebookLM and the
// notebook expert, visual creation, Pomelli, AI that watches videos, editing GitHub skills, a clinic,
// and the final-project brief. RAG and NotebookLM slides reused from Day 3. Notes: "•" lines are talking points.
const { Deck } = require("./engine/kit");
const notes = (...lines) => lines.map((l) => `• ${l}`).join("\n");

const deck = new Deck({
  title: "Day 4 — From your sources to your visuals",
  author: "Fadi Fouladgar",
  out: "UCA_AI_Day4.pptx",
});

// The course prompt colour code (same as Days 1–3).
const C = { role: "FFE066", context: "8CE99A", objective: "FFA94D", result: "74C0FC", constraints: "F783AC", format: "B197FC" };

// ── Opening ───────────────────────────────────────────────────────────────
deck.cover({
  bg: "coral",
  tag: "AI in Practice · Day 4",
  headline: "From your sources to *your visuals*",
  crossed: [
    { label: "Generic", note: "Answers for anyone." },
    { label: "Stock", note: "Images everyone has seen." },
  ],
  answer: { label: "Yours", note: "your sources, your style, your brand" },
  sub: "Today: ground your AI in your sources, create visuals, learn from videos, and edit skills.",
  notes: notes(
    "Welcome back. Last session you built your first AI experts. Today: more exercise time, more of you on stage.",
    "Click by click: no more generic answers, no more stock images.",
    "The answer: AI that works from your sources and creates in your style. And at the end: the brief for your final project.",
  ),
});

deck.columns({
  bg: "blue",
  title: "Today's *journey*",
  columns: [
    { title: "Share", sub: "Part 1", color: "7B3FBF", items: ["1 · Show me how you built it"] },
    { title: "Ground it", sub: "Parts 2–3", color: "0EA5E9", items: ["2 · RAG", "3 · The notebook expert"] },
    { title: "Create", sub: "Parts 4–5", color: "F0605D", items: ["4 · Visuals and Pomelli", "5 · AI that watches videos"] },
    { title: "Extend", sub: "Parts 6–8", color: "10B981", items: ["6 · Edit a GitHub skill", "7 · The clinic", "8 · Your final project"] },
  ],
  notes: notes(
    "A recap quiz first, then eight parts in four blocks.",
    "Share: you show what you built. Ground it: RAG and the notebook expert (RAG moved here from last session). Create: visuals, Pomelli, and AI that watches videos. Extend: edit a GitHub skill, the clinic for anything broken, and the brief for your final project.",
    "More exercise time today, as you asked: every part ends with hands-on work.",
  ),
});

deck.grid({
  bg: "purple",
  title: "Recap quiz: *last session*",
  items: [
    { label: "An AI expert = instructions + …?", answer: "Reference documents", answerColor: "8CE99A" },
    { label: "Only schedule a prompt you have…?", answer: "Tested", answerColor: "FFE066" },
    { label: "A false answer said with confidence?", answer: "Hallucination", answerColor: "F783AC" },
    { label: "A long chat forgets your first instructions:", answer: "Context drift", answerColor: "FFA94D" },
    { label: "It repeats the stereotypes in its data:", answer: "Bias", answerColor: "B197FC" },
    { label: "Best way to test your bot: give it…?", answer: "Bad input", answerColor: "74C0FC" },
  ],
  cols: 3,
  reveal: "answers",
  notes: notes(
    "15 minutes. Read each question as it lands; students write their answers. Don't confirm yet.",
    "Once all six are on screen, one click reveals all the answers.",
    "1: reference documents (and project context). 2: tested, three times. 3: a hallucination. 4: context drift: in a long conversation the AI loses track of the start; open a new chat or restate the instructions. 5: bias. 6: bad input: wrong, vague or off-topic questions, to see how it fails.",
  ),
});

// ── Part 1: Show me how you built it ──────────────────────────────────────
deck.statement({ bg: "teal", tag: "Part 1", lines: ["Show me how", "*you built it*"], notes: notes("Not the finished answer: how you got there. That's how we learn from each other.") });

deck.points({
  bg: "amber",
  title: "Your assistant in *2 minutes*",
  items: [
    { label: "What it does", note: "and for whom" },
    { label: "Its instructions", note: "show the text" },
    { label: "Its documents", note: "what it knows" },
    { label: "One bad-input test", note: "how did it fail?" },
    { label: "One thing you'd fix" },
  ],
  notes: notes(
    "30 minutes. As many students as possible, 2 minutes each: you asked to hear more classmates.",
    "Always ask: \"Show me how you built it.\" The instructions and documents matter more than the nicest answer.",
    "Bad-input test, live: ask it something off-topic, vague or wrong, and watch how it handles it.",
    "Write the best fixes on the board: they feed the clinic in Part 7.",
  ),
});

// ── Part 2: RAG ───────────────────────────────────────────────────────────
deck.statement({ bg: "coral", tag: "Part 2", lines: ["*RAG*: answers from", "your documents"], notes: notes("We moved RAG here from last session. RAG = Retrieval-Augmented Generation: first find the right passages in your documents, then write the answer from them.") });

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

// ── Part 3: The notebook expert ────────────────────────────────────────────────────
deck.statement({ bg: "coral", tag: "Part 3", lines: ["The notebook *expert*", "RAG for everyone"], notes: notes("NotebookLM: Google's free RAG tool. You bring the sources, it answers only from them, with citations. Then we turn a notebook into an expert.") });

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

deck.decompose({
  bg: "purple",
  title: "From notebook to *expert*",
  parts: [
    { tag: "Sources", text: "What it knows: your course, readings, notes, videos.", color: C.context },
    { tag: "Persona", text: "Configure Chat → Custom: who it is and how it answers (up to 10,000 characters).", color: C.role },
    { tag: "Goal", text: "What every answer should serve: \"help me pass the exam\".", color: C.objective },
    { tag: "Test", text: "5 real questions, then bad input: off-topic, vague, wrong.", color: C.result },
  ],
  notes: notes(
    "Last session you built experts with instructions and documents. NotebookLM does the same, grounded in sources with citations.",
    "Persona: in the Chat panel, open Configure Chat and choose Custom. Paste your expert's role and rules (Google raised the limit to 10,000 characters; check on the day).",
    "Goal: steer every answer towards one purpose (Google added goals to chat in October 2025).",
    "Test: always try to break it. Ask something not in the sources: a good expert says it isn't there.",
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


deck.points({
  bg: "teal",
  title: "Exercise: RAG vs *plain chat*",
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

// ── Part 4: Visuals and Pomelli ───────────────────────────────────────────
deck.statement({ bg: "coral", tag: "Part 4", lines: ["Visual *creation*"], notes: notes("Same rule as for text: the prompt is still the key. Describe the image like a brief.") });

deck.cards({
  bg: "blue",
  title: "Tools that *make images*",
  cards: [
    { kicker: "OPENAI", label: "ChatGPT images", note: "create and edit in the chat" },
    { kicker: "GOOGLE", label: "Gemini", note: "Nano Banana: fast edits" },
    { kicker: "ADOBE", label: "Firefly", note: "trained on licensed images" },
    { kicker: "GOOGLE", label: "Flow", note: "images and video together" },
  ],
  footer: "Check what's free on the day",
  notes: notes(
    "ChatGPT: describe the image, then edit it in the same chat.",
    "Gemini: its image model is nicknamed \"Nano Banana\"; very good at changing one detail and keeping the rest.",
    "Adobe Firefly: from my Simplon deck, trained on images Adobe has the rights to, so safer for commercial use (firefly.adobe.com).",
    "Google Flow: creation studio for images and video clips (Veo).",
    "Free limits and model names change every few months: check before class.",
  ),
});

deck.points({
  bg: "amber",
  title: "Edit, don't *start over*",
  items: [
    { label: "One change per message", note: "\"make the sky orange\"" },
    { label: "Say what to keep", note: "\"same layout, same people\"" },
    { label: "Select the area", note: "where the tool lets you" },
    { label: "Save the versions you like", note: "download v1, v2, v3" },
  ],
  notes: notes(
    "The beginner's mistake: rewriting the whole prompt and losing what worked.",
    "Change one thing at a time, and say explicitly what must stay the same.",
    "ChatGPT and Gemini let you select part of the image and describe the change there; check the current buttons on the day.",
    "Keep each good version: the AI can't always go back.",
  ),
});

deck.pair({
  bg: "purple",
  title: "Pomelli: your *brand* in a click",
  left: { kicker: "You give it", text: "a website." },
  line: "It extracts the brand's \"Business DNA\".",
  right: { text: "Then it designs *on-brand* campaigns: posts, ads, visuals." },
  notes: notes(
    "Pomelli: a free Google Labs experiment (labs.google.com/pomelli). Paste a website; it analyses the site and its images.",
    "Business DNA: the brand profile it extracts: colours, fonts, images, tone of voice.",
    "Then it suggests campaign ideas and creates on-brand content you can edit and download.",
    "Available in France for 18+, in English only, free during the beta (Google Labs help page; check on the day).",
  ),
});

deck.points({
  bg: "teal",
  title: "Exercise: *brand* and visual",
  items: [
    { label: "Run Pomelli on a brand", note: "a company you'd like to work for" },
    { label: "Read its Business DNA", note: "does it match the brand?" },
    { label: "Create one visual", note: "ChatGPT, Gemini or Firefly" },
    { label: "Edit it 3 times", note: "one change per message" },
    { label: "Show v1 and v3" },
  ],
  notes: notes(
    "30 minutes, in pairs.",
    "Use the Business DNA (colours, tone) in the image prompt: that's the link between the two tools.",
    "Show-and-tell: 3 pairs show v1 next to v3 and say which prompt made the difference.",
  ),
});

// ── Part 5: AI that watches videos ────────────────────────────────────────
deck.statement({ bg: "blue", tag: "Part 5", lines: ["AI that *watches*", "videos"], notes: notes("Show the AI a video you admire, and ask it how it was made.") });

deck.cards({
  bg: "coral",
  title: "Three ways to *watch*",
  cards: [
    { kicker: "GEMINI", label: "Paste a link", note: "public YouTube videos, free app" },
    { kicker: "CLAUDE + WATCH", label: "A skill", note: "frames + transcript, any video" },
    { kicker: "WATCH + GEMINI KEY", label: "Full video", note: "picture and sound, to Gemini" },
  ],
  footer: "Then ask: how was this made?",
  notes: notes(
    "Gemini: paste a public YouTube link in the Gemini app and ask questions about it. Free; private and unlisted videos don't work.",
    "Claude can't open a video in the chat by itself. With the open-source Watch skill (github.com/bradautomates/claude-video, MIT), it downloads the video, extracts timestamped frames and the transcript, and reads them.",
    "Watch works in Claude Code and the Claude desktop app (installed as a plugin), not in the claude.ai chat. It needs Python, FFmpeg and yt-dlp; no API key for the basic mode.",
    "Optional: with a free Google AI Studio key, Watch hands the whole video, picture and sound, to Gemini's video model.",
  ),
});

deck.decompose({
  bg: "teal",
  title: "What to *pull out* of a video",
  parts: [
    { tag: "Structure", text: "The hook, the beats, the ending: what happens when.", color: C.role },
    { tag: "Editing", text: "Cut rhythm, transitions, how long each shot lasts.", color: C.context },
    { tag: "Style", text: "Colours, fonts, framing, the mood.", color: C.objective },
    { tag: "Motion graphics", text: "Text and shapes on screen, and how they move.", color: C.result },
    { tag: "Sound", text: "Music, voice, sound effects, silences.", color: C.constraints },
    { tag: "Production", text: "Shots, b-roll, length, format (vertical or not).", color: C.format },
  ],
  notes: notes(
    "Ask for each part separately, with timestamps: \"List every cut with its timestamp and what changes.\"",
    "Structure: the first 3 seconds (the hook), the beats, how it ends.",
    "Editing and motion graphics: this is how I built my own motion-graphics skills: watch videos, extract the techniques, turn them into rules.",
    "The result is a style guide you can reuse: the Data of your next video (ODS).",
  ),
});

deck.points({
  bg: "purple",
  title: "Exercise: *steal like an artist*",
  items: [
    { label: "Pick a short video you admire", note: "60 seconds or less, public" },
    { label: "Ask Gemini to break it down", note: "the 6 parts, with timestamps" },
    { label: "Turn it into a style guide", note: "one page of rules" },
    { label: "Storyboard your own 30-second pitch", note: "with those rules" },
  ],
  notes: notes(
    "30 minutes, alone.",
    "Learn the techniques, don't copy the content: same rhythm and structure, your own message and images.",
    "Keep the style guide: it can feed a video tool, or a skill, later.",
  ),
});

// ── Part 6: Edit a GitHub skill ───────────────────────────────────────────
deck.statement({ bg: "amber", tag: "Part 6", lines: ["Edit a *GitHub* skill"], notes: notes("Thousands of skills are shared on GitHub. You don't have to write one from scratch: take one and make it yours.") });

deck.decompose({
  bg: "blue",
  title: "Inside a *skill*",
  parts: [
    { tag: "Folder", text: "One folder per skill, shared on GitHub.", color: C.context },
    { tag: "SKILL.md", text: "The main file: a name, a description, the instructions.", color: C.role },
    { tag: "Description", text: "When to use it: the AI reads this to decide.", color: C.objective },
    { tag: "Extra files", text: "Examples, templates, scripts the instructions point to.", color: C.result },
  ],
  notes: notes(
    "A skill is a folder. Its heart is SKILL.md: a short header (name, description) and the instructions, in plain text.",
    "The description matters most: it's how the AI decides when to use the skill.",
    "Extra files: examples, templates, scripts. book-to-skill and Watch are both skills like this.",
    "The same SKILL.md format works in Claude, Claude Code, Codex, Hermes and other agent tools.",
  ),
});

deck.points({
  bg: "coral",
  title: "Make a skill *yours*",
  items: [
    { label: "Find one on GitHub", note: "search \"SKILL.md\" + your topic" },
    { label: "Read SKILL.md", note: "what does it really do?" },
    { label: "Change it with Claude", note: "your rules, your language, your format" },
    { label: "Install it", note: "Claude: Settings → Skills → upload" },
    { label: "Test it, then version it", note: "v1, v2, like a master prompt" },
  ],
  notes: notes(
    "Find: search GitHub for SKILL.md plus your topic, or open a skill you already know (book-to-skill, Watch, or my click-deck skill that made these slides).",
    "Read it before you install it: a skill can run scripts. Install only skills you understand, from sources you trust.",
    "Change it: paste SKILL.md into Claude and ask: \"Adapt this skill to [my rules]. Keep the structure.\"",
    "Install: in claude.ai, upload the skill folder as a zip in the Skills settings; check the menu on the day. Agent tools install from the folder.",
  ),
});

deck.points({
  bg: "teal",
  title: "Exercise: edit a *skill*",
  items: [
    { label: "Pick a skill", note: "from GitHub, or one I share" },
    { label: "Write 3 changes you want", note: "rules, tone, format" },
    { label: "Ask Claude to apply them", note: "keep the structure" },
    { label: "Install and test it", note: "including one bad input" },
  ],
  notes: notes(
    "30 minutes, in pairs.",
    "Easy start: a writing or summarising skill. Change its tone, its language and its output format.",
    "Debrief: 2 pairs show the before and after of SKILL.md, and one test.",
  ),
});

// ── Part 7: The clinic ────────────────────────────────────────────────────
deck.statement({ bg: "purple", tag: "Part 7", lines: ["The *clinic*"], notes: notes("Troubleshooting time, as promised: bring what doesn't work.") });

deck.points({
  bg: "amber",
  title: "Bring your *broken* assistant",
  items: [
    { label: "What you expected" },
    { label: "What it did instead", note: "show the answer" },
    { label: "Your prompt or instructions", note: "show the text" },
    { label: "Fix one thing", note: "role, context, rules or documents" },
    { label: "Test again", note: "same input, new chat" },
  ],
  notes: notes(
    "45 minutes. In groups of 3, or with me at the front for everyone to learn.",
    "Usual causes: missing context, vague rules, too long a chat (context drift), documents it can't read (scanned PDFs), a model without web access.",
    "Fix one thing at a time, so you know what worked.",
  ),
});

// ── Part 8: Your final project ────────────────────────────────────────────
deck.statement({ bg: "blue", tag: "Part 8", lines: ["Your *final project*"], notes: notes("The assessment: 10 minutes to show me what you built.") });

deck.points({
  bg: "coral",
  title: "10 minutes to *show what you built*",
  items: [
    { label: "Pick a real need", note: "your studies, your job search, a project" },
    { label: "Build it", note: "an expert, or a workflow that combines what you learned" },
    { label: "Explain it with ODS", note: "objective, data, skill" },
    { label: "Demo it live", note: "including one bad input" },
    { label: "Say its limits", note: "and what you'd improve" },
  ],
  notes: notes(
    "The brief: a small project. Either demo the expert you built, or show how you orchestrate what you learned (for example a notebook expert + a scheduled task + visuals).",
    "Show how you built it: instructions, documents, tests. Not just the final answer.",
    "Suggested timing: about 7 minutes of demo, 3 minutes of questions.",
    "TO CONFIRM: the date of the demos.",
  ),
});

deck.grid({
  bg: "teal",
  title: "Project *ideas*",
  by: "row",
  items: [
    { label: "A course expert in NotebookLM" },
    { label: "A job-search bot with the ATS prompt" },
    { label: "A weekly study plan that runs by itself" },
    { label: "A brand kit: Pomelli + visuals" },
    { label: "A video style guide from a video you admire" },
    { label: "A GitHub skill you made yours" },
  ],
  cols: 3,
  notes: notes(
    "Six starting points, each using one or more days of the course. They can combine them.",
    "The best projects solve a problem they really have: an exam, an internship search, a club, a side business.",
  ),
});

deck.cards({
  bg: "purple",
  title: "How it's *assessed*",
  cards: [
    { kicker: "OBJECTIVE", label: "A clear need", note: "and what good looks like" },
    { kicker: "DATA", label: "The right sources", note: "documents, examples" },
    { kicker: "SKILL", label: "Reusable", note: "tested, works every time" },
    { kicker: "DEMO", label: "Honest", note: "live, with its limits" },
  ],
  footer: "Show how you built it",
  notes: notes(
    "The course framework, ODS, plus the demo itself.",
    "Objective: is the need real and clear? Data: did they give the AI the right material? Skill: does it work every time, not just once?",
    "Demo: live, with one bad input, and honest about the limits.",
    "Suggested: score each of the 4 on a scale of 0–5. Adjust to UCA's grading rules.",
  ),
});

// ── Close ─────────────────────────────────────────────────────────────────
deck.close({
  bg: "green",
  title: "Today: *your* sources, *your* style.",
  lead: "Remember",
  chips: ["Ground it", "Create with it", "Show your build"],
  badge: "Next: memory",
  notes: notes(
    "Ground it: RAG and notebooks answer from your sources.",
    "Create with it: visuals, brands, video techniques.",
    "Show your build: how you built it is also how your final project is assessed.",
    "Next session: memory (Hermes, Honcho, Obsidian) and writing style, then work on your final projects.",
    "Homework: choose your final project and write its O, D and S.",
  ),
});

deck.build();
