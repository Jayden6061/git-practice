# Git & GitHub: A Complete Beginner's Guide

A step-by-step guide to learning Git and GitHub from scratch. This guide uses the sample files in this project (`index.html`, `style.css`, `app.js`) for hands-on practice.

---

## Table of Contents

1. [What is Git & GitHub?](#1-what-is-git--github)
2. [Installing Git](#2-installing-git)
3. [Initial Setup](#3-initial-setup)
4. [Basic Terminal Commands](#4-basic-terminal-commands)
5. [Creating Your First Repository](#5-creating-your-first-repository)
6. [Tracking Changes](#6-tracking-changes)
7. [Connecting to GitHub](#7-connecting-to-github)
8. [Pushing & Pulling](#8-pushing--pulling)
9. [Branching](#9-branching)
10. [Pull Requests](#10-pull-requests)
11. [Merging Branches](#11-merging-branches)
12. [Handling Merge Conflicts](#12-handling-merge-conflicts)
13. [Useful Extras](#13-useful-extras)
14. [Cheat Sheet](#14-cheat-sheet)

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

# Move into the git_practice folder (adjust path to match your setup)
cd path/to/git_practice

# List the project files
ls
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

> **This project:** This `git_practice` folder is already a Git repo. You can start using Git commands right away.

---

## 6. Tracking Changes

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

## 7. Connecting to GitHub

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

## 8. Pushing & Pulling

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

## 9. Branching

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

## 10. Pull Requests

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

---

## 11. Merging Branches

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

## 12. Handling Merge Conflicts

A **merge conflict** happens when two branches change the same lines in the same file. Git can't decide which version to keep, so it asks you to choose.

### What Causes Merge Conflicts?
- Two people edit the same line in the same file on different branches
- One branch deletes a file that another branch modified

### Practice: Create a Merge Conflict

Follow these steps to intentionally create and resolve a conflict:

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

**Step 4 — See the conflict:**
Open `app.js`. You'll see conflict markers:
```javascript
function greet(name) {
<<<<<<< HEAD
    return "Hi there, " + name + "! Ready to learn Git?";
=======
    return "Hey " + name + "! Let's practice Git together!";
>>>>>>> feature/new-greeting
}
```

Here's what the markers mean:
- `<<<<<<< HEAD` — Start of YOUR changes (the branch you're merging into)
- `=======` — Separator between the two versions
- `>>>>>>> feature/new-greeting` — End of THEIR changes (the branch you're merging from)

**Step 5 — Resolve the conflict:**
Delete the conflict markers and keep the version you want (or combine them):
```javascript
function greet(name) {
    return "Hey " + name + "! Ready to learn Git together?";
}
```

**Step 6 — Complete the merge:**
```bash
git add app.js
git commit -m "Resolve merge conflict in greet function"
```

### Tips for Handling Conflicts
- **Don't panic** — conflicts are normal and happen all the time
- **Read both versions carefully** before deciding what to keep
- **Run `git status`** to see which files have conflicts
- **Make sure you remove ALL conflict markers** (`<<<<<<<`, `=======`, `>>>>>>>`) before committing
- **Test your code** after resolving to make sure everything still works

---

## 13. Useful Extras

### .gitignore
The `.gitignore` file tells Git which files to ignore (not track). This project already has one. Common patterns:

```
node_modules/     # Dependencies folder
.env              # Secret environment variables
*.log             # All log files
.DS_Store         # Mac system files
```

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

## 14. Cheat Sheet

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
