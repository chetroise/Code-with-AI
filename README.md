# Code-with-AI

Your friendly workspace for building and testing AI-powered prompts. This guide walks you through every step so you can get started even if you have never set up a project before.

> **Tip:** Keep this page open while you work. You can check items off as you go.

## Project overview

Code-with-AI helps you collect, review, and test prompt ideas before sharing them with your team. You can preview how your prompts look, track which ones are ready to publish, and keep supportive resources (like images or tips) alongside each prompt.

The project includes:

- A web interface for writing and previewing prompts.
- A simple data folder where prompt information is stored in JSON (plain text) files.
- Helpful documentation for non-technical teammates (see the **Documentation & next steps** section below).

## Prerequisites

You only need a few tools, all of which are free:

1. **Node.js 18 or newer** – this lets you run the project. Download it from [nodejs.org](https://nodejs.org/).
2. **Git** – the tool that downloads the project files. Install from [git-scm.com](https://git-scm.com/downloads).
3. **A code editor** – Visual Studio Code is beginner-friendly, but any editor works.
4. **An internet connection** – needed the first time you download everything.

After installing Node.js, open your terminal (Command Prompt on Windows, Terminal on macOS) and confirm the version:

```
node --version
```

You should see something like:

```
v18.19.0
```

If you receive an error such as `node is not recognized`, return to the Node.js installer and run it again.

## Step-by-step setup

Follow these steps in order. Each one builds on the previous step.

1. **Create a folder for your projects (optional but tidy).**
   - Example command (macOS/Linux):

     ```
     mkdir ~/Projects && cd ~/Projects
     ```

2. **Download (clone) the repository.** Replace `your-org` with the organization or username that hosts the code.

   ```
   git clone https://github.com/your-org/code-with-ai.git
   ```

   Expected output:

   ```
   Cloning into 'code-with-ai'...
   remote: Enumerating objects: 42, done.
   Receiving objects: 100% (42/42), done.
   ```

3. **Move into the project folder.**

   ```
   cd code-with-ai
   ```

4. **Install the project dependencies.** Dependencies are simply helper packages the project relies on.

   ```
   npm install
   ```

   Expected output (numbers may vary):

   ```
   added 150 packages, and audited 150 packages in 5s
   found 0 vulnerabilities
   ```

5. **(Optional) Confirm everything installed correctly.** If a script named `lint` or `test` is available later, you can run it here. For now, you can list the available scripts:

   ```
   npm run
   ```

   Look for scripts such as `dev`, `build`, or `test`. If you are unsure what a script does, ask a teammate before running it.

## Run the development server

1. Start the server:

   ```
   npm run dev
   ```

   Expected output:

   ```
   > code-with-ai@1.0.0 dev
   > next dev

   ✓ Ready in 2.3s
     ➜  Local:   http://localhost:3000/
   ```

2. Open the displayed URL (usually `http://localhost:3000/`) in your browser.
3. Leave the terminal window open while you work. To stop the server later, press `Ctrl + C` (Windows/Linux) or `⌘ + C` (macOS) in that terminal window.

![Screenshot placeholder: development server running in the terminal](docs/images/dev-server-terminal.png "Replace this image with an annotated screenshot showing the terminal once the server is ready.")

> **Double-check:** If the browser shows an error, confirm the terminal still displays `Ready` and that you used the exact URL provided.

## Updating prompt data

Prompt content is stored in JSON files (a text format that looks like organized lists). Follow the full instructions in [`docs/customizing-prompts.md`](docs/customizing-prompts.md). Here is the quick version:

1. Open the `data/prompts.json` file in your editor. If the file is missing, ask a developer—they may need to generate it for you.
2. Edit the fields you need (for example, a prompt title or description).
3. Save the file.
4. Refresh your browser. The development server reloads automatically and should show your updated prompt.

![Screenshot placeholder: prompt table highlighting a prompt title and tags](docs/images/prompt-table-annotated.png "Replace with an annotated screenshot that labels where the prompt title, description, and tags appear.")

> **Need to add images?** Add them to the `public/images/prompts/` folder (you can create it if it does not exist) and reference them exactly as described in the customizing guide.

## Common troubleshooting tips

| Symptom | What to try |
| --- | --- |
| `node` or `npm` command is not recognized | Reinstall Node.js from [nodejs.org](https://nodejs.org/) and reopen your terminal. |
| `npm install` takes a long time | This is normal on slower connections. If it fails, run the command again. |
| `npm run dev` stops with an error | Read the message carefully. Missing dependencies? Run `npm install` again. Syntax error? Open the file the message mentions. |
| Browser shows a blank page | Press `Ctrl + Shift + R` (or `⌘ + Shift + R`) to refresh without using the cache. Then check the terminal for errors. |
| Unsure whether your JSON is valid | Paste the contents into [jsonlint.com](https://jsonlint.com/) and click **Validate JSON**. |

> **When in doubt:** Capture a screenshot of the error and share it with your team. Include the command you ran and the full error message.

## Documentation & next steps

- **Prompt customization guide:** [`docs/customizing-prompts.md`](docs/customizing-prompts.md)
- **User interface tour:** [`docs/ui-guide.md`](docs/ui-guide.md)
- **Plain-language glossary:** [`docs/glossary.md`](docs/glossary.md)

Keep the documentation open while you work; it was written for team members who are new to development tools.

## Need help?

- **Ask in your team chat:** Share the command you ran and a screenshot of the output.
- **Open an issue in the repository:** Include clear steps so a maintainer can reproduce the problem.
- **Revisit this README:** Most surprises are solved by re-running a step you may have missed.

You now have everything you need to explore the project confidently. Happy prompting!
