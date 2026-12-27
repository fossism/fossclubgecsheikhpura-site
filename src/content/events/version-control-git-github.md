---
title: "Version Control — Git and GitHub"
date: "2026-08-01"
displayDate: "1 Aug 2026"
time: "02:00 PM"
venue: "CSE Classroom 107, GEC S"
category: "git"
categoryLabel: "Git & Tools"
summary: "Practical hands-on workshop teaching commits, branching, pull requests, resolving merge conflicts, and collaborating on live open-source repositories."
fossUnitedUrl: "https://fossunited.org/c/gec-sheikhpura/git-and-github"
poster: "https://fossunited.org/files/11111111111111.png"
featured: false
highlights:
  - "Core Git commands: init, status, add, commit, branch, merge"
  - "Fork-and-PR workflow used by real open-source maintainers"
  - "Live troubleshooting of merge conflicts and commit hygiene"
---

## Overview

Every developer eventually hits a moment where `final_project_v3_REAL.zip` fails. In this hands-on workshop, students practiced real version control workflows directly from the terminal — moving from initializing local repositories to opening clean pull requests on GitHub.

## Starter Commands

```bash
git clone https://github.com/<org>/<repo>.git
git checkout -b feat/my-first-pr
git add .
git commit -m "docs: add my first contribution"
git push -u origin feat/my-first-pr
```
