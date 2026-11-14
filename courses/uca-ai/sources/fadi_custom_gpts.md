# Fadi's public custom GPTs (given by Fadi, 14 Nov 2026)

Used for Day 3, Part 1 (bots). All are ChatGPT custom GPTs with a persona name. OpenAI retires custom GPTs on 11 Dec 2026 (migration to plugins), so these links may stop working.

What Fadi said: the Strategist is a "brain clone" of Alex Hormozi, the Copywriter clones the best copywriters, the NLP bot clones an NLP coach. (Which GPT is the "Offer builder" is still to confirm.)

## How he makes each bot's identity (prompts, run with Ozi Growmore)

- **Name:** "Below is a custom GPT description. Give it a person's name to inspire confidence and make it feel like the user is consulting with an adviser. Give me the top 3 name suggestions for it (without mentioning actual people's names or infringing on any copyrights or actual people's or entities rights)." Then "please give me 3 more powerful and relatable suggestions", then "Going with "GPT_NAME"".
- **Description:** "Construct a single-sentence description of "GPT_NAME" that inspires trust, delivers maximum impact, does not mention actual people's names, and does not infringe on any copyrights or actual people's or entities' rights."
- **Photo:** each GPT draws its own: "Show me how you would imagine your photo to be." / "Show me how you imagine yourself as a photorealistic human in a corporate headshot and either an office or a stage backdrop." (Also: "You are a master artist and photographer… Draw a portrait of "GPT_NAME": "GPT_DESCRIPTION"".)

Every bot carries a disclaimer: inspired by the publicly available work of [person]; independently developed, not affiliated with or endorsed by them; general information and entertainment only, not professional advice; use at your own risk.

## The bots

| # | Family | Name | Inspired by | One line | Link |
|---|---|---|---|---|---|
| 1 | Marketing | Ozi Growmore | Alex Hormozi | Coach and training advisor: interactive sprints and micro-coaching, KPI-obsessed | https://chatgpt.com/g/g-683121a7c728819181b636c7705bf24a-ozi-growmore |
| 2 | Marketing | Max Scalzi | Kane Minkus | On-demand growth strategist: community building, scaling revenue | https://chatgpt.com/g/g-6876f553323c8191ab87ca3503fa6373-max-scalzi |
| 3 | Marketing | Nadia Sparks | Richard Bandler (style: Oprah, Tony Robbins) | Neurolinguistic (NLP) coach: language cues, rapport, persuasion | https://chatgpt.com/g/g-68091e3257a081919a07aee395a82f73-nadia-sparks |
| 4 | Marketing | Russel Scalemax | Perry Belcher | Conversion architect: dissects your offer, writes the copy | https://chatgpt.com/g/g-67bcbdaa230c8191af8389d1c53f7f81-russel-scalemax |
| 5 | Marketing | Luna Marigold | Jenny Hoyos | Content creator and influencer: big impact on a small budget | https://chatgpt.com/g/g-6892b11d1f84819181f7ec6fddf1cd4b-luna-marigold |
| 6 | Regulatory | Conrad Sterling | Scott Barshay | Corporate-law strategist: M&A agreements | https://chatgpt.com/g/g-681d3ba73d4881918a9e02371151b864-conrad-sterling |
| 7 | Healthy living | Lucia Vitalis | Tina Lond-Caulk, Walter Willett, Adelle Davis, Mary J. Scourboutakos | Physician-nutritionist: family meal systems | https://chatgpt.com/g/g-6834800f18bc8191bcd30085833aaf17-lucia-vitalis |
| 8 | Handyman | Diego Sternhaus | Mercedes-Benz master engineers | Mercedes repair mentor | https://chatgpt.com/g/g-6880fb69e9bc81919a82d920d79510af-diego-sternhaus |
| 9 | Handyman | Elie Stahlreiter | BMW master engineers | BMW repair mentor | https://chatgpt.com/g/g-6886b754b4888191b38d8324e62741d8-elie-stahlreiter |
| 10 | Handyman | Ibrahim Pistonneau | Renault engineers | Renault repair mentor | https://chatgpt.com/g/g-6886e40f2bcc8191bf2d9d3e6bb6a379-ibrahim-pistonneau |

## Book-to-skill (Day 3, Part 2), given by Fadi

https://github.com/virgiliojr94/book-to-skill (MIT licence for the converter; it does not cover the books you process). From its README (checked 14 Nov 2026):

- Turns a book, a document folder or a set of sources into one agent skill: `SKILL.md` (core mental models + chapter index, ~4,000 tokens), one file per chapter loaded on demand, `glossary.md`, `patterns.md`, `cheatsheet.md`.
- Install: `npx skills add virgiliojr94/book-to-skill`, or `git clone https://github.com/virgiliojr94/book-to-skill.git ~/.claude/skills/book-to-skill`. Check extractors: `python3 scripts/extract.py --check`.
- Use: `/book-to-skill ./my-book.pdf`, then ask `/my-book <question>`.
- Inputs: PDF, EPUB, DOCX, HTML, RTF, TXT, Markdown, reStructuredText, AsciiDoc (MOBI/AZW need Calibre). Scanned PDFs need OCR first (`ocrmypdf`).
- Works with agent tools that read SKILL.md: Claude Code, Codex, GitHub Copilot CLI, Amp, Hermes Agent, OpenCode, OpenClaw. Not claude.ai in the browser. Needs Python 3.
- Can publish the skill to GitHub, private by default.
