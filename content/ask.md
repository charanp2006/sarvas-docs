---
title: Ask
slug: ask
group: Using SARVAS
icon: chat
aliases: citations indexing questions search low confidence
summary: Ask about a repository and check each claim against the code it came from.
status: published
updated: 2026-12-17
---

## How indexing works

Open a repository and select **Ask**. SARVAS reads its default branch into a searchable local index. It checks the branch head before answering. A new or recently changed repository may need time to index.

Protected paths, binary files and files outside configured size and count limits may be absent. Code on an unmerged feature branch will not appear in the default branch index.

## Ask a focused question

Name a screen, message or function. Include the behavior you expect and the part you want explained. Check [provider settings](/models) before sharing anything sensitive.

```text
On the sign-in screen, what happens after I choose Connect GitHub? Trace the callback and cite the file that creates the session.
```

## Read a citation

Follow the file and line link to GitHub. The link points to the indexed commit, so the latest branch may look different. Check the cited code before acting on the answer.

![Sample answer citing lines 24 to 37 of src/auth.py under Sources.](answer.png)

## Insufficient context

If the result says **Outside the available context** or **Not confident enough to answer**, use a term that appears in the project, choose one behavior and try again. Check the repository and branch. Never paste credentials or excluded files into the question.

If you want to edit code, continue with [Request a change](/build).
