<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1m5L0u-n7sOgMo2EriOxYC1e8RkbtKq7n

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Create `.env.local` file and set your Gemini API key:
   ```
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
3. Run the app:
   `npm run dev`

## Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variable in Vercel dashboard:
   - Key: `VITE_GEMINI_API_KEY`
   - Value: Your Gemini API key
4. Deploy!

**Note:** Make sure to add `VITE_GEMINI_API_KEY` in Vercel's Environment Variables settings.
