# Wrapperio

A modern, responsive web interface for interacting with Google's Gemini AI models. This project provides a streamlined wrapper that separates system instructions (prompt engineering) from user inputs, allowing for highly tailored AI personas and consistent outputs.

## Features

* **Split-Prompt Architecture:** Distinct input fields for System Instructions (Header Prompt) and User Queries.
* **Rich Text Rendering:** Full support for Markdown formatting (bold, italics, lists, code blocks) in AI responses via `react-markdown` and `@tailwindcss/typography`.
* **Dark Mode:** Integrated Light/Dark theme toggle using modern Tailwind CSS v4 variants.
* **Official SDK Integration:** Powered by the official `@google/genai` SDK for secure and reliable API communication.
* **Responsive Design:** Mobile-friendly UI built with Tailwind CSS and Lucide React icons.

## Prerequisites

Before you begin, ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* npm, yarn, or pnpm

You will also need an active API key from **Google AI Studio**.

## Getting Started

Follow these instructions to set up and run the project locally.

### 1. Clone the Repository

```bash
git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
cd your-repo-name
```
### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables
To securely connect the application to the Gemini API, you must configure your local environment variables.
1. Obtain a free API key from Google AI Studio.
2. Create a new file in the root directory of your project named exactly .env.local.
3. Add your API key to the file using the following format:

```bash
GEMINI_API_KEY=your_actual_api_key_here
```

_Note: The .env.local file is included in the .gitignore by default. Never commit your actual API key to version control._

### 4. Run the development server
Start the local Next.js development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser to view the application.

## Usage

1. System Instructions (Prompt Header): Use the top input box to define the AI's persona, constraints, or formatting rules (e.g., "You are an expert software engineer. Explain concepts concisely and always provide code examples.").

2. Your Prompt: Use the bottom input box to ask your specific question or provide the task context.

3. Click the Send button (or the arrow icon) to generate the response.

4. Use the Sun/Moon icon in the top right corner to toggle between Light and Dark modes.

## Technologies Used

* **Framework:** Next.js (App Router)

* **Styling:** Tailwind CSS v4

* **AI Provider:** Google Gemini API (@google/genai)

* **Icons:** Lucide React

* **Markdown Parsing:** React Markdown