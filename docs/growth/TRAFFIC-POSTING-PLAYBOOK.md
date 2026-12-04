# Traffic & posting playbook (how we actually get visits)

**Updated:** 2026-12-04  
**Truth from GA4 + GSC:** On-site pages convert attention well; Google organic is still ~brand/scrape only. **Most new traffic will come from LinkedIn + Dev.to + directories + DMs until external links leave 0.**

Canonical links always use `https://www.trevyk.in/...` (www).

---

## What works (and what does not)

| Do | Don’t |
| --- | --- |
| 1 company LinkedIn post / week with **one deep link** to a `/work/*` guide | Generic “we do AI / websites” posts with no URL |
| End every post with a **named free offer** (`growth_audit` / `ai_demo` / `web_seo_audit`) | Fake scarcity or guaranteed rankings |
| Publish **Dev.to** once (draft ready) → link back to trevyk.in | Wait for SEO alone on a ~3-month domain with 0 referring domains |
| 10–15 warm DMs / week (NCR cities already in GA: Delhi, Faridabad, Greater Noida, Agra) | Blast cold “Dear Sir” templates |
| Submit 1–2 directories from NAP pack | Invent addresses for GBP |

---

## This week (copy-paste)

### 1) LinkedIn company — Post B (RAG vs fine-tuning) — **post now**

Private docs change weekly. Fine-tuning bakes yesterday into weights. RAG retrieves today’s passages and cites them.

Default for most SMB knowledge problems: retrieval first. Fine-tune only when a clear metric says prompting + RAG are not enough.

Guide: https://www.trevyk.in/work/rag-vs-fine-tuning  

Want a doc-grounded demo on up to 5 of your files? Free AI assistant demo: https://www.trevyk.in/contact?offer=ai_demo  

Trevyk Technologies · Noida / Delhi NCR  
#RAG #AIAgents #NoidaTech #GenerativeAI

### 2) Dev.to — publish draft this weekend

File: `docs/growth/publish/DEVTO-rag-vs-agents-how-we-scope.md`  
- Set `published: true` on Dev.to  
- Keep canonical toward a Trevyk guide  
- First comment: link Free Growth Audit → https://www.trevyk.in/contact?offer=growth_audit

### 3) Directories (30–40 min)

Use `docs/growth/publish/DIRECTORY-NAP-PACK.md` — submit **1–2** honest listings (same NAP/email/LinkedIn). Goal: GSC Links leave **0**.

### 4) Warm DM skeleton (personalise first line)

Hi {Name} — saw you’re building {product/school/clinic} in {city}.  
We run a free 30-min Business Automation & Growth Audit (3 automation ideas + 3 lead-leak spots + short written roadmap).  
If useful: https://www.trevyk.in/contact?offer=growth_audit  
No pitch deck dump — Trevyk, Noida.

---

## Next 3 LinkedIn posts (already in sprint pack)

| Order | Topic | URL |
| --- | --- | --- |
| C | Noida websites | https://www.trevyk.in/work/website-development-noida + `?offer=web_seo_audit` |
| D | Trust / who we are | https://www.trevyk.in/who-we-are |
| Boundary | Kiduart vs Trevyk | `docs/growth/publish/LINKEDIN-kiduart-trevyk-boundary.md` |

Optional alternate: remote team → https://www.trevyk.in/work/remote-software-ai-team (`docs/growth/publish/LINKEDIN-remote-team.md`)

---

## On-site levers (already shipping / keep)

- Money pages + free offer strips (Growth Audit / AI demo / Website+SEO audit)
- Crawlable prerender + `llms.txt` (Gemini already referred once)
- Portfolio + AI guides get deep engagement when people land — **posting must send them there**

## Measure after each post

1. GA4 → Traffic acquisition (Organic Social / Referral) next 48h  
2. GA4 → `/work/...` and `/contact` views  
3. GSC → Links weekly (must leave 0)  
4. Note date in `60-DAY-GROWTH-PLAYBOOK.md` session log
