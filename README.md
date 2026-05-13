# AI Visibility Checker

This is a tool that helps you check how well AI knows your business. It uses Gemini and OpenAI
to get the brand, generate prompts that a user might ask when looking for solutions this website provides
and then analyze the website content and the prompts.

We are using the free tier of Gemini and OpenAI, so it might take a while to get the results. And also
the limits can be reached quickly.

## How it works

1. You enter a website URL
2. The tool generates 5 prompts that represent different buying journey stages
3. The tool analyzes the website content and the prompts
4. The results are displayed in the UI

## How to run the project (development)

1. Clone the repository
2. Make sure you have Node.js installed (v24.15.0)
3. Run `npm install`
4. Run `npm run dev`
5. Open the browser and go to `http://localhost:3000`
