# Git & GitHub: A Complete Beginner's Guide

A step-by-step guide to learning Git and GitHub from scratch. This guide uses the sample files in this project (`index.html`, `style.css`, `app.js`) for hands-on practice.

---

## Table of Contents

1. [What is Git & GitHub?](#1-what-is-git--github)
2. [Installing Git](#2-installing-git)
3. [Initial Setup](#3-initial-setup)
4. [Basic Terminal Commands](#4-basic-terminal-commands)
5. [Creating Your First Repository](#5-creating-your-first-repository)
6. [Cloning a Repository](#6-cloning-a-repository)
7. [Tracking Changes](#7-tracking-changes)
8. [Connecting to GitHub](#8-connecting-to-github)
9. [Pushing & Pulling](#9-pushing--pulling)
10. [Branching](#10-branching)
11. [Pull Requests](#11-pull-requests)
12. [Merging Branches](#12-merging-branches)
13. [Handling Merge Conflicts](#13-handling-merge-conflicts)
14. [GitHub Issues](#14-github-issues)
15. [GitHub Projects](#15-github-projects)
16. [Useful Extras](#16-useful-extras)
17. [Cheat Sheet](#17-cheat-sheet)

---

## 1. What is Git & GitHub?

**Git** is a version control system that runs on your computer. It tracks every change you make to your files, lets you go back to previous versions, and helps multiple people work on the same project without overwriting each other's work. Think of it like an "undo history" for your entire project.

**GitHub** is a website that hosts Git repositories online. It lets you:
- Back up your code in the cloud
- Share your code with others
- Collaborate with teammates using pull requests and code reviews

**Key difference:** Git works locally on your machine. GitHub is the remote server where you store and share your code.

---

## 2. Installing Git

### Windows
Download the installer from https://git-scm.com/download/win and run it. Use the default settings.

### Mac
Open Terminal and run:
```bash
brew install git
```
Or download from https://git-scm.com/download/mac

### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install git
```

### Verify Installation
After installing, open your terminal and run:
```bash
git --version
```
You should see something like `git version 2.43.0`. The exact version number doesn't matter.

---

## 3. Initial Setup

Before using Git, tell it who you are. This information gets attached to every change you make.

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

To verify your settings:
```bash
git config --global --list
```

> **Tip:** Use the same email you'll use for your GitHub account so your commits are linked to your profile.

---

## 4. Basic Terminal Commands

If you're new to the terminal, here are the essential commands you'll need:

| Command | What it does | Example |
|---------|-------------|---------|
| `pwd` | Print current directory (where you are) | `pwd` |
| `ls` | List files in current directory | `ls` |
| `cd` | Change directory (move into a folder) | `cd my-project` |
| `cd ..` | Go up one directory | `cd ..` |
| `mkdir` | Make a new directory (folder) | `mkdir my-project` |
| `clear` | Clear the terminal screen | `clear` |

> **Windows note:** In Command Prompt, use `dir` instead of `ls` and `cls` instead of `clear`. However, Git Bash (installed with Git) supports all the commands above.

### Practice
```bash
# See where you are
pwd

# List what files are here
ls

# Create a folder and move into it
mkdir test-folder
cd test-folder

# Go back up one directory
cd ..

# Clean up
rmdir test-folder
```

---

## 5. Creating Your First Repository

A **repository** (or "repo") is a project folder that Git is tracking. This project already has a repo initialized, but here's how you'd do it from scratch:

```bash
# Create a new folder
mkdir my-project

# Move into it
cd my-project

# Initialize a git repository
git init
```

You'll see: `Initialized empty Git repository in /path/to/my-project/.git/`

The `.git` folder is where Git stores all its tracking data. You don't need to touch it — just know it exists.

> **Note:** You don't need to run `git init` for this guide. In the next section, you'll clone an existing repository from GitHub — which is the more common way to start working on a project.

---

## 6. Cloning a Repository

**Cloning** creates a local copy of a repository that already exists on GitHub. Instead of starting from scratch with `git init`, you download the entire project — all its files, branches, and commit history.

### When to Clone vs. Create

- **`git init`** — you're starting a brand-new project from scratch
- **`git clone`** — you want a copy of an existing project from GitHub

In practice, cloning is far more common. Most of the time you'll be joining a project that already exists rather than creating one from scratch.

### How to Clone a Repository

```bash
# Clone a repository (creates a folder with the repo name)
git clone https://github.com/username/repo-name.git

# Clone into a specific folder name
git clone https://github.com/username/repo-name.git my-folder
```

### What Happens When You Clone

When you run `git clone`, Git:
1. Creates a new folder with the repository name
2. Downloads all files, branches, and commit history
3. Automatically sets up a **remote** called `origin` pointing back to the GitHub URL
4. Checks out the default branch (usually `main`)

You can verify the remote connection at any time:
```bash
git remote -v
```

This shows the `fetch` and `push` URLs — they point to the GitHub repository you cloned from.

### Permissions: What Can You Do With a Clone?

Cloning a public repo gives you a full local copy, but **what you can do with the remote depends on your permissions**:

| Scenario | Can you clone? | Can you push? |
|----------|---------------|---------------|
| Public repo, you're **not** a collaborator | Yes | **No** |
| Public repo, you **are** a collaborator | Yes | Yes |
| Private repo, you're **not** a collaborator | No | No |
| Private repo, you **are** a collaborator | Yes | Yes |

**If you don't have write access:**
- Everything you do is **local only** — commits, branches, and changes all stay on your machine
- Running `git push` will fail with a permission error
- To contribute to someone else's repo, you'd **fork** it first (create your own copy on GitHub), then clone your fork

**How to check if you can push:**
```bash
# Check your remote URL
git remote -v

# Try a dry-run push (tests permissions without actually pushing anything)
git push --dry-run
```

If the dry run succeeds quietly, you have write access. If you see a `403` or `permission denied` error, you're read-only.

### Practice Exercise: Clone This Repository

This is your first hands-on exercise. You're going to clone this guide's repository and explore it.

**Step 1 — Navigate to where you want the project:**
```bash
# Go to your Desktop (or wherever you keep projects)
cd ~/Desktop
```

**Step 2 — Clone the repository:**
```bash
git clone https://github.com/JRuelasDLDS/git-practice.git
```

You should see output like:
```
Cloning into 'git-practice'...
remote: Enumerating objects: ...
Receiving objects: 100% ...
```

**Step 3 — Move into the cloned folder and explore:**
```bash
# Move into the project
cd git-practice

# List the files
ls

# See the commit history
git log --oneline

# Check the remote connection
git remote -v
```

**Step 4 — Check your permissions:**
```bash
git push --dry-run
```

If you have write access, the dry run will succeed silently. If not, you'll see a permission error — and that's perfectly fine. Everything from here on works locally regardless of push access.

> **From here on:** All practice exercises in this guide use the files in this cloned repository (`index.html`, `style.css`, `app.js`).

---

## 7. Tracking Changes

This is the core Git workflow you'll use every day.

### Check the Status
See what's changed since your last commit:
```bash
git status
```

Files can be in three states:
- **Untracked** (red) — Git doesn't know about this file yet
- **Staged** (green) — File is ready to be committed
- **Modified** (red) — File has changed since the last commit

### Stage Files (Add to Staging Area)
Staging is like putting items in a box before shipping. You choose exactly what goes into each commit.

```bash
# Stage a specific file
git add index.html

# Stage multiple files
git add index.html style.css

# Stage ALL changed files
git add .
```

### Commit (Save a Snapshot)
A **commit** is a saved snapshot of your staged changes, with a message describing what you did.

```bash
git commit -m "Add initial HTML page with heading and list"
```

> **Tip:** Write commit messages that explain *what* you changed and *why*. Good: `"Fix navigation link pointing to wrong page"`. Bad: `"Updated stuff"`.

### View History
```bash
# See all commits
git log

# Compact view (one line per commit)
git log --oneline

# See what changed in each commit
git log -p
```

### See What Changed
```bash
# See unstaged changes (what you modified but haven't added yet)
git diff

# See staged changes (what's ready to commit)
git diff --staged
```

### Practice Exercise
1. Open `index.html` in a text editor
2. Change the `<h1>` text to something else
3. Run `git status` — you should see `index.html` in red as modified
4. Run `git add index.html`
5. Run `git status` again — now it's green (staged)
6. Run `git commit -m "Update heading text in index.html"`
7. Run `git log --oneline` to see your commit

---

## 8. Connecting to GitHub

### Create a GitHub Account
Go to https://github.com and sign up for a free account.

### Create a New Repository on GitHub
1. Click the **+** icon in the top-right corner
2. Select **New repository**
3. Enter a name (e.g., `git-practice`)
4. Leave it as **Public** (or choose Private)
5. Do **NOT** check "Add a README file" (we already have files locally)
6. Click **Create repository**

### Connect Your Local Repo to GitHub

GitHub will show you commands after creating the repo. Use these:

```bash
# Add GitHub as a remote (replace with YOUR URL)
git remote add origin https://github.com/YOUR-USERNAME/git-practice.git

# Rename the default branch to main (if it isn't already)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

> **SSH vs HTTPS:** The URL above uses HTTPS (simpler setup). SSH is more secure and doesn't require typing your password every time. To set up SSH, see GitHub's guide: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### Verify
After pushing, refresh your GitHub repository page — you should see all your files there.

---

## 9. Pushing & Pulling

### Push (Upload Local Changes to GitHub)
After making commits locally, send them to GitHub:
```bash
git push origin main
```

If you used `-u` during your first push, you can just run:
```bash
git push
```

### Pull (Download Changes from GitHub)
If someone else pushed changes (or you made changes on GitHub directly), download them:
```bash
git pull origin main
```

Or simply:
```bash
git pull
```

### Fetch (Check for Changes Without Downloading)
```bash
# See if there are new changes on GitHub
git fetch origin

# Compare your local branch with the remote
git log HEAD..origin/main --oneline
```

> **When to use each:**
> - `git push` — after you commit locally, to share your work
> - `git pull` — before starting work, to get the latest changes
> - `git fetch` — when you want to see what's new without changing your files

---

## 10. Branching

Branches let you work on different features or fixes without affecting the main code. Think of it like making a copy of your project to experiment on.

### See Current Branches
```bash
# List all local branches (* marks the one you're on)
git branch

# List all branches including remote ones
git branch -a
```

### Create and Switch to a New Branch
```bash
# Create a new branch AND switch to it (recommended)
git checkout -b feature/update-styles

# Alternative (newer command, same result)
git switch -c feature/update-styles
```

### Switch Between Existing Branches
```bash
# Switch to an existing branch
git checkout main

# Alternative (newer command)
git switch main
```

### Push a Branch to GitHub
```bash
git push -u origin feature/update-styles
```

### Delete a Branch
```bash
# Delete a local branch (only if it's been merged)
git branch -d feature/update-styles

# Force delete a local branch (even if not merged)
git branch -D feature/update-styles

# Delete a remote branch
git push origin --delete feature/update-styles
```

### Practice Exercise
1. Create a new branch:
   ```bash
   git checkout -b feature/update-styles
   ```
2. Open `style.css` and change `background-color` to `#e8f4f8`
3. Stage and commit:
   ```bash
   git add style.css
   git commit -m "Change background color to light blue"
   ```
4. Switch back to main:
   ```bash
   git checkout main
   ```
5. Open `style.css` — notice the background color is back to `#f5f5f5`! Your change is safely on the other branch.
6. Switch back:
   ```bash
   git checkout feature/update-styles
   ```
   The change is back. That's the power of branches.

---

## 11. Pull Requests

A **pull request** (PR) is how you propose changes from one branch to another on GitHub. It lets others review your code before it gets merged into the main branch.

### Creating a Pull Request — Web UI

1. Push your branch to GitHub:
   ```bash
   git push -u origin feature/update-styles
   ```
2. Go to your repository on GitHub
3. You'll see a banner saying your branch had recent pushes. Click **Compare & pull request**
   - If you don't see the banner, click the **Pull requests** tab, then **New pull request**
4. Set the **base** branch (where you want to merge INTO, usually `main`)
5. Set the **compare** branch (your feature branch)
6. Write a title and description explaining your changes
7. Click **Create pull request**

### Creating a Pull Request — GitHub CLI (`gh`)

First, install the GitHub CLI: https://cli.github.com/

Then authenticate:
```bash
gh auth login
```

Create a PR from your current branch:
```bash
gh pr create --title "Update background color" --body "Changed the background to light blue for better readability"
```

Or use interactive mode (it will prompt you for details):
```bash
gh pr create
```

### Reviewing a Pull Request — Web UI

1. Go to the **Pull requests** tab on your repository
2. Click on the PR you want to review
3. Click the **Files changed** tab to see the code changes
4. Click on a line to leave a comment
5. Click **Review changes** at the top right
6. Choose: **Approve**, **Request changes**, or **Comment**
7. Click **Submit review**

### Reviewing a Pull Request — GitHub CLI

```bash
# List open pull requests
gh pr list

# View a specific PR
gh pr view 1

# See the diff
gh pr diff 1

# Approve a PR
gh pr review 1 --approve

# Request changes
gh pr review 1 --request-changes --body "Please update the color variable name"
```

### Practice: Draft PR Workflow (Start to Finish)

A **draft PR** tells your team "I've started work — here's my direction, but it's not ready for review yet." This is the standard workflow at most companies: push early, open a draft, keep pushing commits, then mark it ready when you're done.

> **Important clarification:** Pushing a branch to GitHub does **not** create a pull request. GitHub shows a helpful banner suggesting you create one, but that's just a shortcut — no PR exists until you explicitly create it.

**Scenario:** You're going to add a navigation bar to `index.html`. You'll open a draft PR after your first commit, continue pushing updates, and then mark it ready for review.

**Step 1 — Create a branch and make your first change:**
```bash
git checkout main
git pull
git checkout -b feature/add-navbar
```

Open `index.html` and add a basic `<nav>` element inside the `<body>`, above the existing content:
```html
<nav>
    <a href="#">Home</a>
</nav>
```

Stage, commit, and push:
```bash
git add index.html
git commit -m "Add basic navbar structure"
git push -u origin feature/add-navbar
```

At this point your branch is on GitHub, but **no PR exists yet**. If you go to your repo on GitHub, you'll see a banner like "feature/add-navbar had recent pushes — Compare & pull request." That banner is just a suggestion, not a PR.

**Step 2 — Open a draft pull request:**

Using the GitHub CLI:
```bash
gh pr create --draft --title "Add navigation bar to index.html" --body "Adding a navbar with links to the page.

This is still a work in progress — more links and styling coming."
```

Or via the Web UI:
1. Click the **Compare & pull request** banner (or go to Pull requests > New pull request)
2. Fill in the title and description
3. Click the dropdown arrow on the green button and select **Create draft pull request**

Your PR now exists on GitHub but is clearly marked as a **Draft**. Teammates can see your progress and leave early comments, but the PR **cannot be merged** in this state.

**Step 3 — Keep working and pushing updates:**

Add more links to the `<nav>` in `index.html`:
```html
<nav>
    <a href="#">Home</a>
    <a href="#">About</a>
    <a href="#">Contact</a>
</nav>
```

```bash
git add index.html
git commit -m "Add About and Contact links to navbar"
git push
```

Now add some styling. Open `style.css` and add navbar styles:
```css
nav {
    background-color: #333;
    padding: 10px;
}

nav a {
    color: white;
    text-decoration: none;
    margin-right: 15px;
}
```

```bash
git add style.css
git commit -m "Add navbar styling"
git push
```

Each push automatically updates the existing PR — you don't need to create a new one. Go to your PR on GitHub and click the **Commits** tab to see all three commits listed.

**Step 4 — Mark the PR as ready for review:**

When you're satisfied with the changes:

Using the GitHub CLI:
```bash
gh pr ready
```

Or via the Web UI:
1. Go to your pull request on GitHub
2. Scroll to the bottom
3. Click **Ready for review**

The PR is now open for review and can be merged.

**Step 5 — Merge and clean up:**
```bash
# Merge the PR (from CLI)
gh pr merge --squash --delete-branch

# Update your local main
git checkout main
git pull --prune
```

> **Recap — what you practiced:**
> - Pushing a branch does **not** create a PR (the banner is just a shortcut)
> - `--draft` opens a PR that can't be merged yet — use it to share progress early
> - Every `git push` on the branch updates the existing PR automatically
> - `gh pr ready` (or the button on GitHub) converts the draft to a full PR
> - `--prune` on pull cleans up deleted remote-tracking branches

---

## 12. Merging Branches

Merging takes the changes from one branch and applies them to another.

### Merging Locally with Git
```bash
# First, switch to the branch you want to merge INTO
git checkout main

# Merge the feature branch into main
git merge feature/update-styles
```

If there are no conflicts, Git will either:
- **Fast-forward merge** — just moves the pointer forward (when main hasn't changed)
- **Merge commit** — creates a new commit combining both branches (when both branches have changes)

### Merging a Pull Request — Web UI

1. Go to the pull request on GitHub
2. Scroll to the bottom
3. If there are no conflicts, you'll see a green **Merge pull request** button
4. Choose your merge method:
   - **Create a merge commit** — keeps all commits and adds a merge commit
   - **Squash and merge** — combines all commits into one clean commit
   - **Rebase and merge** — replays commits on top of the base branch
5. Click **Merge pull request**, then **Confirm merge**
6. Optionally, click **Delete branch** to clean up

### Merging a Pull Request — GitHub CLI

```bash
# Merge with default method
gh pr merge 1

# Merge with squash
gh pr merge 1 --squash

# Merge with rebase
gh pr merge 1 --rebase

# Merge and delete the branch
gh pr merge 1 --delete-branch
```

### After Merging, Update Your Local Main
```bash
git checkout main
git pull origin main
```

---

## 13. Handling Merge Conflicts

A **merge conflict** happens when two branches change the same lines in the same file. Git can't decide which version to keep, so it asks you to choose.

### What Causes Merge Conflicts?
- Two people edit the same line in the same file on different branches
- One branch deletes a file that another branch modified

### Understanding Conflict Markers

When Git finds a conflict, it inserts markers into the file:

```javascript
<<<<<<< HEAD
    // Code from YOUR current branch (the branch you're merging INTO)
=======
    // Code from THEIR branch (the branch you're merging FROM)
>>>>>>> feature/some-branch
```

- `<<<<<<< HEAD` — Start of your current branch's version
- `=======` — Separator between the two versions
- `>>>>>>> branch-name` — End of the incoming branch's version

To resolve: delete the markers, keep the code you want (or combine both), save, then `git add` and `git commit`.

> **VS Code tip:** When you open a file with conflicts, VS Code highlights them in green (current) and blue (incoming) and shows clickable buttons: **Accept Current Change**, **Accept Incoming Change**, **Accept Both Changes**, and **Compare Changes**. These buttons just edit the file for you — you still need to `git add` and `git commit` after.

---

### Part 1: Resolving a Merge Conflict Locally

This is the simplest scenario — you merge two branches on your own machine and resolve the conflict right there.

**Step 1 — Make a change on main:**
```bash
git checkout main
```
Open `app.js` and change the `greet` function:
```javascript
function greet(name) {
    return "Hi there, " + name + "! Ready to learn Git?";
}
```
```bash
git add app.js
git commit -m "Update greeting message on main"
```

**Step 2 — Make a different change on a new branch:**
```bash
git checkout -b feature/new-greeting
```
Open `app.js` and change the **same** `greet` function differently:
```javascript
function greet(name) {
    return "Hey " + name + "! Let's practice Git together!";
}
```
```bash
git add app.js
git commit -m "Update greeting message on feature branch"
```

**Step 3 — Try to merge:**
```bash
git checkout main
git merge feature/new-greeting
```

You'll see:
```
Auto-merging app.js
CONFLICT (content): Merge conflict in app.js
Automatic merge failed; fix conflicts and then commit the result.
```

**Step 4 — See and resolve the conflict:**
Open `app.js`. You'll see conflict markers. Delete them and keep the version you want (or combine them):
```javascript
function greet(name) {
    return "Hey " + name + "! Ready to learn Git together?";
}
```

**Step 5 — Complete the merge:**
```bash
git add app.js
git commit -m "Resolve merge conflict in greet function"
```

**Step 6 — Clean up:**
```bash
git branch -d feature/new-greeting
```

> **Recap — Part 1:** You merged a feature branch into main locally, hit a conflict, resolved it in your editor, and committed the result. The feature branch only existed on your machine.

---

### Part 2: Resolving a Merge Conflict Through a Pull Request

In a real team workflow, you won't merge directly into main locally. You'll push your branch to GitHub and open a PR. If main has changed since you branched off, GitHub will detect the conflict and **block the merge** until you resolve it.

**Step 1 — Set up main with a change:**
```bash
git checkout main
```
Open `app.js` and change the `greet` function:
```javascript
function greet(name) {
    return "Hello, " + name + "! Welcome to the project.";
}
```
```bash
git add app.js
git commit -m "Update greeting on main"
git push
```

**Step 2 — Create a feature branch with a conflicting change:**

> **Important:** Create the branch *before* the main change above, so it doesn't have that commit. To simulate this, first go back one commit for the branch:

```bash
git checkout -b feature/change-greeting HEAD~1
```

Open `app.js` and change the **same** `greet` function differently:
```javascript
function greet(name) {
    return "Hey, " + name + "! Let's build something great.";
}
```
```bash
git add app.js
git commit -m "Update greeting on feature branch"
```

**Step 3 — Push the branch and open a PR:**
```bash
git push -u origin feature/change-greeting
gh pr create --title "Update greeting message" --body "Changing the greeting to be more engaging."
```

**Step 4 — See the conflict on GitHub:**

Go to your PR on GitHub. You'll see a warning:
> **This branch has conflicts that must be resolved**

The merge button is disabled. GitHub is telling you: "main has changed in a way that conflicts with your branch — fix it before I can merge."

**Step 5 — Resolve the conflict locally (best practice):**

The standard approach is to pull the latest main into your feature branch and resolve there:
```bash
# Make sure you're on your feature branch
git checkout feature/change-greeting

# Pull the latest main
git fetch origin

# Merge main INTO your feature branch
git merge origin/main
```

You'll see the conflict. Open `app.js`, resolve it (delete markers, keep the code you want), then:
```bash
git add app.js
git commit -m "Resolve conflict with main"
git push
```

> **Why merge main into your branch (not the other way around)?** This keeps main untouched. Your conflict resolution lives on the feature branch where it can be reviewed as part of the PR. Main only gets updated when the PR is approved and merged.

**Step 6 — Check GitHub:**

Go back to your PR. GitHub now sees no conflicts — the merge button is green. Your teammate (or you) can review and merge.

**Step 7 — Merge and clean up:**
```bash
gh pr merge --squash --delete-branch

git checkout main
git pull --prune
```

> **Recap — Part 2:**
> - GitHub **blocks PRs with conflicts** — you can't merge until they're resolved
> - The best practice is to merge `main` into your feature branch locally, resolve the conflict, and push
> - This keeps the conflict resolution visible in the PR and keeps main clean
> - After merging, clean up the branch and prune

### Tips for Handling Conflicts
- **Don't panic** — conflicts are normal and happen all the time
- **Read both versions carefully** before deciding what to keep
- **Run `git status`** to see which files have conflicts
- **Make sure you remove ALL conflict markers** (`<<<<<<<`, `=======`, `>>>>>>>`) before committing
- **Test your code** after resolving to make sure everything still works
- **Merge main into your branch** (not the other way around) when resolving PR conflicts

### Common Mistakes to Avoid

**1. Committing with conflict markers still in the file**

If you commit without removing all the `<<<<<<<`, `=======`, and `>>>>>>>` markers, your code will have literal marker text in it — and it will be broken. This is easy to do when you're rushing.

How to protect yourself:
- After resolving, **search the file** for `<<<<<<<` before committing to make sure none are left
- **Run your code** after resolving — conflict markers will usually cause syntax errors, so you'll catch it immediately
- Run `git diff --staged` before committing to review exactly what you're about to commit

If you accidentally commit with markers still in the file, just fix the file, `git add` it, and make a new commit.

**2. Committing unrelated changes on a feature branch**

If your branch has uncommitted changes from other work (or leftover issues from a previous conflict), those changes will show up in your PR alongside the actual fix. This makes PRs confusing for reviewers because they can't tell what's part of the fix and what's unrelated noise.

How to avoid this:
- **Always start a feature branch from an up-to-date main:**
  ```bash
  git checkout main
  git pull
  git checkout -b fix/my-fix
  ```
- **Check `git status` before creating a branch** — if you have uncommitted changes, either commit them to the correct branch, stash them (`git stash`), or discard them first
- **Check `git diff` before committing** to make sure you're only including changes related to your task

If it's too late and your PR already has unrelated changes, use **Squash and merge** on GitHub. Since the unrelated changes already match main, the squash will only include the meaningful diff.

**3. Not pulling main before creating a branch**

If you create a feature branch from an outdated main, your branch is missing recent changes. This increases the chance of merge conflicts later and may lead to "sync" commits that clutter your PR.

Always pull first:
```bash
git checkout main
git pull
git checkout -b feature/my-feature
```

---

## 14. GitHub Issues

**Issues** are GitHub's built-in way to track bugs, feature requests, and tasks. They connect directly to your branches and PRs, creating a paper trail from "we need to fix this" to "here's the code that fixed it."

### What's in an Issue?

- **Title** — a short description of the bug or task
- **Description** — details, steps to reproduce, expected behavior (supports Markdown)
- **Labels** — categories like `bug`, `enhancement`, `good first issue`
- **Assignees** — who's responsible for the work
- **Milestones** — group issues toward a release or deadline

### Scenario: Report and Fix a Bug

Imagine a user reports that the background color on your page is too dark. Here's the full workflow:

**Step 1 — Create an issue on GitHub (Web UI):**
1. Go to your repository on GitHub
2. Click the **Issues** tab
3. Click **New issue**
4. Title: `Background color is too dark and hard to read`
5. Description:
   ```
   The current background color (#333) makes text hard to read.
   Expected: A lighter background color for better readability.
   ```
6. Add the label `bug` (click the gear icon next to Labels)
7. Assign yourself (click the gear icon next to Assignees)
8. Click **Submit new issue**

GitHub assigns it a number (e.g., `#3`).

**Step 2 — Create a branch to fix it:**
```bash
git checkout main
git pull
git checkout -b fix/background-color
```

> **Tip:** You can also create a branch directly from the issue page on GitHub by clicking **Create a branch** in the right sidebar.

**Step 3 — Make the fix:**
Open `style.css` and change the background color to something lighter.

```bash
git add style.css
git commit -m "Fix background color for readability (Fixes #3)"
```

> **Key detail:** Writing `Fixes #3` (or `Closes #3`) in the commit message or PR description will **automatically close the issue** when the PR is merged.

**Step 4 — Push and open a PR:**
```bash
git push -u origin fix/background-color
```
Then create a PR on GitHub. In the PR description, write:
```
Fixes #3 — Changed background to a lighter color for better readability.
```

**Step 5 — Merge the PR:**
Once approved, merge the PR. Issue `#3` will automatically close because of the `Fixes #3` keyword.

### Linking Keywords

These keywords in a commit message or PR description auto-close the referenced issue on merge:

| Keyword | Example |
|---------|---------|
| `Fixes #3` | Closes issue #3 |
| `Closes #3` | Closes issue #3 |
| `Resolves #3` | Closes issue #3 |

### Referencing Without Closing

If you want to mention an issue without closing it, just use the number:
```
Related to #3 — this PR addresses part of the problem.
```

### Managing Issues — GitHub CLI

If you have the GitHub CLI (`gh`) installed:

```bash
# Create an issue
gh issue create --title "Background color is too dark" --body "Needs a lighter shade for readability" --label "bug"

# List open issues
gh issue list

# View a specific issue
gh issue view 3

# Close an issue
gh issue close 3
```

---

## 15. GitHub Projects

**Projects** are GitHub's built-in project management boards. They let you organize issues and PRs into visual workflows — like a kanban board or spreadsheet — so you can track what's planned, in progress, and done.

### How Projects Work

- **Items** — you add GitHub issues, PRs, or plain draft notes to the board
- **Views** — display items as a kanban board (columns) or a table (spreadsheet)
- **Custom fields** — add priority, status, due dates, estimates, etc.
- **Automation** — items can auto-move (e.g., when a PR merges, the item moves to "Done")

### Scenario: Set Up a Project for This Repo

**Step 1 — Create a project:**
1. Go to your GitHub profile and click the **Projects** tab (or go to your repo's **Projects** tab)
2. Click **New project**
3. Choose **Board** (kanban-style) for a visual workflow
4. Name it `Git Practice Tracker`
5. Click **Create project**

You'll see default columns: **Todo**, **In Progress**, **Done**.

**Step 2 — Add issues to the project:**
1. In your project board, click **+ Add item** at the bottom of the **Todo** column
2. Search for your existing issues by typing `#` — your repo's issues will appear
3. Select the issues you want to track
4. They appear as cards in the **Todo** column

**Step 3 — Create new issues directly from the board:**
1. Click **+ Add item** at the bottom of any column
2. Type a title and press Enter to create a draft item
3. Click the draft item and select **Convert to issue** to turn it into a full GitHub issue linked to your repo

**Step 4 — Track your work:**
As you start working on an issue:
1. Drag the card from **Todo** to **In Progress**
2. Create your branch, make changes, and open a PR
3. When the PR is merged, drag the card to **Done** (or set up automation to do this automatically)

### Setting Up Automation

1. Click the **...** menu on a column header (e.g., **Done**)
2. Click **Set column automation** (or go to project **Settings > Workflows**)
3. Enable rules like:
   - **Item closed** → move to **Done**
   - **Pull request merged** → move to **Done**
   - **Item reopened** → move to **In Progress**

With automation, your board stays up to date as you work — no manual dragging needed.

### Practice: Full Workflow with Issues and Projects

Here's a realistic scenario combining everything:

1. **Create 3 issues on GitHub:**
   - `#4` — "Add a footer to index.html" (label: `enhancement`)
   - `#5` — "Update font family in style.css" (label: `enhancement`)
   - `#6` — "Fix greeting function to use template literals" (label: `improvement`)

2. **Add all 3 issues to your Project board** in the **Todo** column

3. **Pick issue #4 to work on:**
   - Drag it to **In Progress** on the board
   - Create a branch locally:
     ```bash
     git checkout main
     git pull
     git checkout -b feature/add-footer
     ```
   - Add a footer to `index.html`
   - Commit and push:
     ```bash
     git add index.html
     git commit -m "Add footer to index.html (Closes #4)"
     git push -u origin feature/add-footer
     ```
   - Open a PR on GitHub
   - Merge the PR — issue `#4` auto-closes and moves to **Done** on the board

4. **Repeat for the other issues** — each gets its own branch, PR, and card movement

### Adding Custom Fields

To track more details:
1. In your project, click **+** next to the column headers to add a new field
2. Choose a field type:
   - **Single select** — for priority (Low, Medium, High)
   - **Date** — for due dates
   - **Number** — for effort estimates
   - **Text** — for notes
3. Fill in the fields for each item

### Table View

For a spreadsheet-style overview:
1. Click **New view** in your project
2. Choose **Table**
3. Now you can see all items with their custom fields in rows and columns — great for filtering and sorting

> **When to use each view:**
> - **Board view** — for tracking workflow status (what's in progress, what's done)
> - **Table view** — for sorting, filtering, and seeing all details at a glance

---

## 16. Useful Extras

### .gitignore
The `.gitignore` file tells Git which files to ignore (not track). This project already has one. Common patterns:

```
node_modules/     # Dependencies folder
.env              # Secret environment variables
*.log             # All log files
.DS_Store         # Mac system files
.claude/          # Claude Code local settings
```

> **Important:** `.gitignore` only prevents **untracked** files from being added. If a file is already tracked by Git (you committed it before adding it to `.gitignore`), Git will continue tracking it. See the section below on how to fix this.

### Removing Files Already Tracked by Git

A common situation: you commit a file (like `.env`, `.claude/`, or `node_modules/`), then later add it to `.gitignore`. The file is **still on GitHub** because `.gitignore` only prevents *new* files from being tracked — it doesn't remove files that Git already knows about.

**How to remove a file from GitHub but keep it locally:**

```bash
# Remove from Git tracking only (file stays on your machine)
git rm --cached path/to/file

# For an entire directory
git rm --cached -r path/to/directory/
```

Then commit and push:
```bash
git add .gitignore
git commit -m "Remove tracked file and update .gitignore"
git push
```

The file is now:
- Deleted from GitHub
- Still on your local machine
- Ignored by Git going forward (because of `.gitignore`)

**How to remove a file from both GitHub and locally:**

```bash
# Remove from Git AND delete the local file
git rm path/to/file

# For an entire directory
git rm -r path/to/directory/
```

Then commit and push the same way.

**The key difference:**
| Command | GitHub | Local machine |
|---------|--------|---------------|
| `git rm --cached file` | Deleted | **Kept** |
| `git rm file` | Deleted | Deleted |

> **Real-world example:** In this project, `.claude/settings.local.json` was committed before `.claude/` was added to `.gitignore`. We fixed it by running `git rm --cached .claude/settings.local.json`, updating `.gitignore`, and committing. The file is gone from GitHub but still works locally.

> **Tip:** Before your first commit on any project, set up your `.gitignore`. It's much easier to prevent files from being tracked than to remove them after the fact.

### Stash (Temporarily Save Changes)
Need to switch branches but aren't ready to commit?
```bash
# Save your uncommitted changes
git stash

# Do other work, switch branches, etc.

# Bring your changes back
git stash pop

# See all stashed changes
git stash list
```

### Pretty Log
```bash
# Compact log with branch graph
git log --oneline --graph --all
```

### Undoing Changes
```bash
# Discard changes to a file (before staging)
git restore index.html

# Unstage a file (after git add, before commit)
git restore --staged index.html

# Undo the last commit but KEEP the changes
git reset --soft HEAD~1

# Undo the last commit and DISCARD the changes (careful!)
git reset --hard HEAD~1
```

> **Warning:** `git reset --hard` permanently deletes uncommitted changes. Use with caution.

### Viewing a Specific Commit
```bash
# See what changed in a specific commit
git show abc1234
```

---

## 17. Cheat Sheet

### Setup
| Command | Description |
|---------|-------------|
| `git config --global user.name "Name"` | Set your name |
| `git config --global user.email "email"` | Set your email |
| `git init` | Initialize a new repository |
| `git clone <url>` | Clone a remote repository |

### Daily Workflow
| Command | Description |
|---------|-------------|
| `git status` | Check what's changed |
| `git add <file>` | Stage a file for commit |
| `git add .` | Stage all changed files |
| `git commit -m "message"` | Commit staged changes |
| `git log --oneline` | View commit history |
| `git diff` | See unstaged changes |

### Branching
| Command | Description |
|---------|-------------|
| `git branch` | List branches |
| `git checkout -b <name>` | Create and switch to a new branch |
| `git checkout <name>` | Switch to an existing branch |
| `git branch -d <name>` | Delete a merged branch |
| `git merge <branch>` | Merge a branch into current branch |

### Remote (GitHub)
| Command | Description |
|---------|-------------|
| `git remote add origin <url>` | Connect to a remote repo |
| `git push -u origin <branch>` | Push branch (first time) |
| `git push` | Push commits to remote |
| `git pull` | Pull latest changes |
| `git fetch` | Check for remote changes |

### GitHub CLI
| Command | Description |
|---------|-------------|
| `gh auth login` | Authenticate with GitHub |
| `gh pr create` | Create a pull request |
| `gh pr list` | List open pull requests |
| `gh pr merge <number>` | Merge a pull request |
| `gh pr view <number>` | View pull request details |

### GitHub Issues (CLI)
| Command | Description |
|---------|-------------|
| `gh issue create --title "Title"` | Create a new issue |
| `gh issue list` | List open issues |
| `gh issue view <number>` | View an issue |
| `gh issue close <number>` | Close an issue |

### Undo & Fix
| Command | Description |
|---------|-------------|
| `git restore <file>` | Discard uncommitted changes |
| `git restore --staged <file>` | Unstage a file |
| `git reset --soft HEAD~1` | Undo last commit, keep changes |
| `git stash` | Temporarily save changes |
| `git stash pop` | Restore stashed changes |

---

**Happy learning! The best way to learn Git is by using it. Make mistakes, break things, and fix them — that's how everyone learns.**
