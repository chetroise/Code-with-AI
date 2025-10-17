# User interface guide

This guide walks you through the Code-with-AI interface so you know where everything is and what each part does. Whether you are reviewing prompts, checking their status, or previewing changes, this page has you covered.

> **Tip:** Keep the development server running (`npm run dev`) and open this guide in a separate window so you can follow along.

## Overview of the interface

The interface is divided into several main areas:

1. **Header** – The top bar with the project name and navigation links.
2. **Prompt list** – A table or card view showing all prompts.
3. **Filter and search bar** – Tools to narrow down which prompts you see.
4. **Prompt detail view** – A panel showing the full content of a selected prompt.
5. **Action buttons** – Controls for editing, duplicating, or deleting prompts.

![Screenshot placeholder: full interface with numbered labels](images/ui-overview-annotated.png "Replace with an annotated screenshot showing the five main areas described above.")

## Header

The header appears at the top of every page. It includes:

- **Project logo or name** – Click to return to the home page.
- **Navigation links** – Quick access to different sections (e.g., "All Prompts", "Drafts", "Published").
- **User menu** (if applicable) – Settings or account options.

> **Double-check:** If you do not see navigation links, ask your developer to confirm the routing setup is complete.

## Prompt list

The prompt list is where you see all the prompts in your collection. Each row or card shows:

- **Title** – The name of the prompt.
- **Description** – A short summary (one sentence).
- **Tags** – Keywords to help you filter or categorise prompts.
- **Status** – Whether the prompt is a `draft`, under `review`, or `published`.
- **Thumbnail** (if an image is added) – A small preview of the prompt's image.

![Screenshot placeholder: prompt list with one row highlighted](images/prompt-list-row.png "Replace with a screenshot highlighting a single row and labeling title, tags, status, and thumbnail.")

**What you can do here:**

- **Click a row** to open the prompt detail view.
- **Sort by column** (if available) – Click a column header like "Title" or "Status" to reorder the list.
- **Filter by tag or status** – Use the filter bar (see next section).

## Filter and search bar

The filter bar helps you find specific prompts without scrolling through the entire list.

- **Search box** – Type a keyword to filter by title or description.
- **Tag dropdown** – Select a tag to show only prompts with that tag.
- **Status dropdown** – Filter by `draft`, `review`, or `published`.

![Screenshot placeholder: filter bar with search box, tag dropdown, and status dropdown labeled](images/filter-bar-annotated.png "Replace with an annotated screenshot showing where to type a search query and how to select filters.")

> **Tip:** Clear all filters by clicking the "Reset" or "Clear filters" button (if available).

## Prompt detail view

When you click a prompt in the list, the detail view opens. This panel shows:

- **Full title and description** – Larger and easier to read than in the list.
- **Complete prompt content** – The entire text of the prompt.
- **Tags and status** – Same information as in the list, but with more context.
- **Associated image** (if one is added) – Displayed at full size or in a larger preview.
- **Metadata** (optional) – Creation date, last edited date, or author.

![Screenshot placeholder: prompt detail panel with all sections labeled](images/prompt-detail-view.png "Replace with a screenshot of the detail panel showing title, content, tags, status, and image.")

**What you can do here:**

- **Read the full prompt** before making changes.
- **Copy the prompt text** to use elsewhere (look for a "Copy" button or select the text manually).
- **Click "Edit"** to open the editing interface (if your project has one).

## Action buttons

Action buttons let you manage prompts directly from the interface. Common buttons include:

- **Edit** – Opens the prompt in edit mode or opens the JSON file in your editor (depending on your setup).
- **Duplicate** – Creates a copy of the prompt with a new ID so you can reuse the structure.
- **Delete** – Removes the prompt (you may be asked to confirm).
- **Publish** or **Change status** – Moves the prompt from `draft` to `review` or `published`.

![Screenshot placeholder: action buttons highlighted in the detail view or list row](images/action-buttons.png "Replace with a screenshot showing where the Edit, Duplicate, and Delete buttons are located.")

> **Double-check:** Before clicking "Delete," confirm you selected the correct prompt. Some setups may not have an undo feature.

## Layout and components explained

Here is a breakdown of the smaller parts you will see in the interface:

### Cards vs. table view

Some projects display prompts as **cards** (boxes with an image and text) or as a **table** (rows and columns). The information is the same; only the layout differs.

- **Cards** – Better for browsing visually when prompts have images.
- **Table** – Better for scanning text quickly and comparing details.

If your project supports both views, look for a toggle button (often labeled "Grid" or "List").

### Status badges

Status badges are small colored labels that show whether a prompt is ready to use:

- **Draft** (gray or yellow) – Still being written or reviewed.
- **Review** (blue or orange) – Ready for a teammate to check.
- **Published** (green) – Approved and live.

> **Tip:** Use consistent status labels across your team. Check the glossary ([`glossary.md`](glossary.md)) for the exact meanings.

### Tags

Tags appear as small pills or labels (e.g., `onboarding`, `chatbot`, `homepage`). They help you:

- **Filter the list** – Click a tag to see only prompts with that keyword.
- **Group related prompts** – Use the same tags across similar prompts.
- **Search quickly** – Type a tag name in the search box.

![Screenshot placeholder: a prompt with multiple tag pills highlighted](images/tag-pills.png "Replace with a screenshot showing tag pills on a prompt card or row.")

## Common tasks in the UI

Here are step-by-step instructions for tasks you will do often:

### Finding a specific prompt

1. Open the search box in the filter bar.
2. Type part of the prompt title or a keyword from the description.
3. Press Enter or click the search icon.
4. The list filters to show only matching prompts.

### Changing a prompt's status

1. Click the prompt row to open the detail view.
2. Look for a "Status" dropdown or "Publish" button.
3. Select the new status (e.g., change from `draft` to `review`).
4. Save if prompted. The badge updates immediately.

> **Note:** If you edit the JSON file directly, change the `"status"` field and save. Then refresh your browser.

### Previewing a prompt with an image

1. Find the prompt in the list.
2. Look for a thumbnail in the row or card.
3. Click the prompt to open the detail view and see the full-size image.

If the image is missing, check that you added it correctly (see the [customizing prompts guide](customizing-prompts.md)).

## Common troubleshooting

| Symptom | What to try |
| --- | --- |
| Interface looks broken or text overlaps | Clear your browser cache (`Ctrl + Shift + R` or `⌘ + Shift + R`) and refresh. |
| Prompt does not appear in the list | Check the JSON file for syntax errors. Validate it at [jsonlint.com](https://jsonlint.com/). |
| Clicking a prompt does nothing | Confirm the development server is still running. Check the browser console (press `F12`) for errors. |
| Image does not display | Verify the image file is in `public/images/prompts/` and the path in the JSON is correct. |
| Filter or search does not work | Try clearing all filters and searching again. If it still fails, ask a developer to check the filter logic. |

## Need more help?

- **Check the customizing prompts guide:** [`customizing-prompts.md`](customizing-prompts.md) for details on editing the data behind the interface.
- **Review the glossary:** [`glossary.md`](glossary.md) explains terms like "status," "tags," and "metadata."
- **Ask your team:** Share a screenshot of what you are trying to do and any error messages you see.

You now know your way around the interface. Explore confidently, and remember that the development server reloads automatically so you can see changes right away!
