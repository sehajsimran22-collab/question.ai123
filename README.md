
Question.AI - Vercel-ready project

Project files generated at: /mnt/data/question_ai_vercel

Files:
 - index.html
 - style.css
 - script.js
 - api/ask.js
 - vercel.json

How to deploy to Vercel (quick):
 1. Create a GitHub repo and push these files, or upload directly on Vercel.
 2. In Vercel dashboard > New Project > Import (choose repo or manual upload).
 3. In Project Settings > Environment Variables add:
      OPENAI_API_KEY = <your_openai_key>
 4. Deploy. After deploy, open the site and ask questions.

Local test (requires Node 18+ and a simple static + serverless setup):
 - You can test the front-end locally by opening index.html in a browser, but the /api/ask function needs a server (Vercel).
 - For local Node testing, create an express proxy or use Vercel CLI.

Security:
 - Do NOT include your API key in the code or push it to GitHub.
 - Use Vercel Environment Variables or a .env that is not committed.
