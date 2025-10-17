# Customizing prompts

This guide shows you how to add, edit, and organise prompts without needing programming skills. Every prompt is stored in a plain-text format called **JSON**. You can edit these files in any code editor.

> **Before you start:** Make sure the development server is running (`npm run dev`) so you can preview changes immediately.

## Finding your prompt files

Prompt data is stored in one of these locations (the exact path may vary depending on your project setup):

- `data/prompts.json` – a single file containing all prompts
- `data/prompts/` folder – multiple JSON files, one per prompt or category

If you cannot find either, ask a developer to confirm where prompt data lives in your project.

## Understanding JSON format

JSON looks like an organized list. Here is a simple example:

```json
{
  "id": "prompt-001",
  "title": "Welcome message for new users",
  "description": "A friendly greeting shown on the home page",
  "content": "Welcome! We're glad you're here.",
  "tags": ["onboarding", "homepage"],
  "status": "published",
  "image": "/images/prompts/welcome.png"
}
```

**Key rules to remember:**

1. **Always use double quotes** around text (`"title"`, not `'title'`).
2. **Commas separate items** in a list or between fields. The **last item never has a comma**.
3. **Curly braces `{}`** wrap a single prompt object.
4. **Square brackets `[]`** wrap lists (like tags).
5. **Every opening brace or bracket needs a closing one.**

> **Tip:** If your editor supports it, turn on "format on save" to keep the structure tidy automatically.

## Adding a new prompt

Follow these steps to add a new prompt to the collection:

1. **Open the prompt file** in your editor (e.g., `data/prompts.json`).
2. **Find the end of the existing list.** Look for the closing `]` at the very bottom.
3. **Add a comma** after the last prompt (before the closing `]`).
4. **Paste a new prompt block:**

   ```json
   {
     "id": "prompt-new-001",
     "title": "Your new prompt title",
     "description": "A short summary of what this prompt does",
     "content": "The actual prompt text goes here.",
     "tags": ["category1", "category2"],
     "status": "draft",
     "image": ""
   }
   ```

5. **Fill in the fields:**
   - `id` – A unique identifier. Use lowercase letters, numbers, and hyphens. Example: `prompt-chatbot-greeting`.
   - `title` – A short, readable name.
   - `description` – A one-sentence explanation of the prompt's purpose.
   - `content` – The full text of the prompt.
   - `tags` – Keywords that help you filter or group prompts. Keep them lowercase.
   - `status` – Use `"draft"`, `"review"`, or `"published"`.
   - `image` – Path to an image file (see next section). Leave as `""` if none.

6. **Save the file** and refresh your browser. The new prompt should appear in the list.

![Screenshot placeholder: JSON file showing a new prompt block added to the list](images/add-new-prompt.png "Replace with an annotated screenshot highlighting where to add the comma and paste the new block.")

## Adding images to prompts

Images help illustrate what the prompt is for. Follow these steps:

1. **Save your image file** to the `public/images/prompts/` folder. If the folder does not exist, create it.
2. **Use a descriptive filename** with no spaces. Example: `chatbot-greeting.png` or `onboarding-step-1.jpg`.
3. **Reference the image in your JSON:**

   ```json
   "image": "/images/prompts/chatbot-greeting.png"
   ```

   Notice the path starts with `/images/prompts/`, **not** `/public/images/prompts/`.

4. **Save and refresh your browser.** The image should appear alongside the prompt.

> **Supported formats:** PNG, JPG, and SVG work best. Keep image files under 500 KB for fast loading.

![Screenshot placeholder: file explorer showing the public/images/prompts folder and a newly added image](images/prompt-image-folder.png "Replace with a screenshot of the folder structure showing where to place image files.")

## Editing an existing prompt

1. **Locate the prompt** you want to edit by searching for its `title` or `id` in the JSON file.
2. **Change the field value** (for example, update the `description` or `content`).
3. **Save the file** and refresh your browser.

**Example:** Changing a prompt title from "Old title" to "New title":

```json
"title": "New title"
```

> **Double-check:** After saving, confirm the terminal still shows `Ready`. If you see an error, you may have a syntax mistake (missing comma, unmatched bracket, etc.).

## Validating your JSON

If the development server stops working or shows an error after you save, your JSON may have a formatting mistake.

**Quick fix:**

1. Copy the **entire contents** of your JSON file.
2. Open [jsonlint.com](https://jsonlint.com/) in your browser.
3. Paste the contents and click **Validate JSON**.
4. If there is an error, JSONLint will show you the line number and what is wrong.

**Common mistakes:**

| Problem | Solution |
| --- | --- |
| `Unexpected token` | Check for a missing comma or an extra comma at the end of a list. |
| `Unexpected end of input` | Make sure every opening brace `{` or bracket `[` has a closing one. |
| `Unexpected string` | Check for missing quotes around text or a missing comma between fields. |

## Organizing prompts with tags

Tags help you filter and search prompts. Use consistent, lowercase keywords:

```json
"tags": ["onboarding", "homepage", "chatbot"]
```

**Best practices:**

- Choose 2–4 tags per prompt.
- Use the same tags across similar prompts (e.g., always use `"chatbot"`, not `"chat-bot"` or `"chat bot"`).
- Keep a list of approved tags in a shared document so everyone uses the same terms.

## Common troubleshooting

| Symptom | What to try |
| --- | --- |
| Changes do not appear after refreshing | Check the terminal for errors. If the server stopped, restart it with `npm run dev`. |
| Prompt appears but image is missing | Confirm the image file is in `public/images/prompts/` and the path in JSON is correct. |
| Server shows a JSON parsing error | Validate your JSON at [jsonlint.com](https://jsonlint.com/) and fix any syntax issues. |
| Unsure which field to edit | Check the UI guide ([`ui-guide.md`](ui-guide.md)) to see which fields control which parts of the interface. |

## Need more help?

- **Ask a teammate:** Share the line number and error message from the terminal.
- **Check the glossary:** [`glossary.md`](glossary.md) explains technical terms in plain language.
- **Undo changes:** If something breaks, press `Ctrl + Z` (or `⌘ + Z`) to undo your last edit. Then save and refresh again.

You are now ready to customize prompts confidently. Remember: the development server reloads automatically, so you can experiment and see results right away!
