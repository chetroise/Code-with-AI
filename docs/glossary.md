# Glossary of terms

This glossary explains technical terms and project-specific concepts in plain language. If you are new to development tools or the Code-with-AI project, keep this page open as a quick reference.

> **Tip:** Press `Ctrl + F` (or `⌘ + F` on macOS) to search for a specific term on this page.

## General terms

### Browser

The program you use to view websites (e.g., Chrome, Firefox, Safari, Edge). The Code-with-AI interface runs in your browser.

### Code editor

A program for writing and editing code. Visual Studio Code, Sublime Text, and Atom are popular examples. You will use a code editor to update JSON files.

### Command line / Terminal

A text-based way to interact with your computer. You type commands (like `npm install`) and press Enter to run them. On Windows, this is called "Command Prompt" or "PowerShell." On macOS and Linux, it is called "Terminal."

### Repository (repo)

A folder that holds all the project files and tracks changes over time using Git. When you "clone a repository," you download a copy of the project to your computer.

## Development terms

### Development server

A local web server that runs on your computer (usually at `http://localhost:3000/`). It lets you preview the project in your browser without publishing it online. Start it with the command:

```
npm run dev
```

### Dependencies

Other software packages that a project relies on to work. When you run `npm install`, you download all the dependencies listed in the project's `package.json` file.

### Localhost

A special address (`http://localhost:3000/`) that refers to your own computer. When the development server is running, you visit this address in your browser to see the project.

### Node.js

A tool that lets you run JavaScript code on your computer (not just in a browser). You need Node.js installed to use `npm` and run the development server.

### npm (Node Package Manager)

A tool for installing and managing dependencies. Commands like `npm install` and `npm run dev` use npm.

## JSON and data terms

### JSON (JavaScript Object Notation)

A plain-text format for storing structured data. JSON files look like organized lists with keys and values. Example:

```json
{
  "title": "Welcome message",
  "status": "published"
}
```

**Key rules:** Use double quotes, separate items with commas, and match every opening brace `{` or bracket `[` with a closing one.

### Field

A piece of information in a JSON object. For example, `"title"` and `"status"` are fields. Each field has a **key** (the name) and a **value** (the content).

### Object

A single item in JSON, wrapped in curly braces `{}`. A prompt is an object with fields like `title`, `description`, and `tags`.

### Array / List

A collection of items in JSON, wrapped in square brackets `[]`. Tags are stored as a list:

```json
"tags": ["onboarding", "homepage"]
```

### Syntax error

A mistake in the structure of your JSON (e.g., a missing comma or unmatched bracket). If the development server shows a "syntax error," validate your JSON at [jsonlint.com](https://jsonlint.com/).

## Project-specific terms

### Prompt

A piece of text designed to instruct or guide an AI model. In this project, each prompt has a title, description, content, tags, status, and optional image.

### Preset

A saved configuration or template that you can reuse. For example, you might have a preset for "chatbot greetings" with common tags and a default structure.

### Status

A label that shows the stage of a prompt:

- **Draft** – Still being written or reviewed.
- **Review** – Ready for a teammate to check.
- **Published** – Approved and live.

### Tag

A keyword that helps you categorize and filter prompts. Examples: `onboarding`, `chatbot`, `homepage`. Use consistent, lowercase tags across your team.

### Metadata

Extra information about a prompt, such as the creation date, last edited date, or author. Metadata helps you track changes over time.

### Thumbnail

A small preview image shown in the prompt list. The full-size image appears in the prompt detail view.

## Git and version control terms

### Clone

To download a copy of a repository from a remote server (like GitHub) to your computer. Command:

```
git clone https://github.com/your-org/code-with-ai.git
```

### Commit

A snapshot of your changes. When you "commit" changes, you save a record of what you edited and when.

### Branch

A separate version of the project where you can make changes without affecting the main version. You might work on a branch called `docs/nontechnical-setup-usage-readme-guides` while others work on different branches.

### Push

To upload your local changes to a remote server (like GitHub) so others can see them.

### Pull

To download the latest changes from a remote server to your computer.

## User interface terms

### Header

The top bar of the interface, usually containing the project name, logo, and navigation links.

### Navigation

Links or buttons that let you move between different sections of the project (e.g., "All Prompts," "Drafts," "Published").

### Filter bar

A set of controls (search box, dropdowns) that let you narrow down the list of prompts by keyword, tag, or status.

### Detail view

A panel or page that shows the full information about a single prompt, including title, description, content, tags, status, and image.

### Action button

A button that performs a task, like "Edit," "Duplicate," or "Delete."

### Card view vs. table view

Two ways to display a list of prompts:

- **Card view** – Each prompt appears in a box with an image and text. Good for browsing visually.
- **Table view** – Prompts appear in rows and columns. Good for scanning text quickly.

## Common abbreviations

- **CLI** – Command Line Interface (the terminal where you type commands).
- **UI** – User Interface (the visual part of the project you see in your browser).
- **URL** – Uniform Resource Locator (a web address like `http://localhost:3000/`).
- **PNG / JPG / SVG** – Image file formats. Use these for prompt images.

## Validation and troubleshooting terms

### Validate

To check that your JSON is correctly formatted. Use [jsonlint.com](https://jsonlint.com/) to validate JSON files.

### Error message

Text shown in the terminal or browser that explains what went wrong. Always read error messages carefully—they often tell you the line number and type of problem.

### Cache

Temporary files stored by your browser to make websites load faster. Sometimes you need to clear the cache (`Ctrl + Shift + R` or `⌘ + Shift + R`) to see updated changes.

### Hot reload / Auto-refresh

A feature of the development server that automatically updates your browser when you save a file. You should see changes immediately without manually refreshing.

## Need more help?

- **Check the customizing prompts guide:** [`customizing-prompts.md`](customizing-prompts.md) for details on editing JSON files.
- **Review the UI guide:** [`ui-guide.md`](ui-guide.md) for an overview of the interface.
- **Ask your team:** If a term is not listed here, ask a teammate or developer for clarification. They can update this glossary with new definitions.

You now have a handy reference for all the terms you will encounter while working on Code-with-AI. Bookmark this page and come back whenever you need a quick reminder!
