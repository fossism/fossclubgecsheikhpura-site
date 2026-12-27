---
order: 1
code: "TRACK 01"
title: "Your First Open-Source Pull Request"
category: "git"
difficulty: "Beginner"
readTime: "6 min"
summary: "Set up Git, generate SSH keys, fork a repository, branch cleanly, and ship your first real pull request with confidence."
checklist:
  - "Install Git and configure your name and email"
  - "Generate an Ed25519 SSH key and add it to GitHub"
  - "Fork a repository and clone it locally"
  - "Create a feature branch and commit your change"
  - "Push your branch and open a clear pull request"
externalLinks:
  - label: "FOSS United Docs"
    url: "https://docs.fossunited.org"
  - label: "Git Workshop Archive"
    url: "https://fossunited.org/c/gec-sheikhpura/git-and-github"
---

## 1. Configure Git Identity

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
```

## 2. Generate & Add an SSH Key

Using SSH saves you from typing tokens on every push:

```bash
ssh-keygen -t ed25519 -C "you@example.com"
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
cat ~/.ssh/id_ed25519.pub
```

Copy the printed public key into **GitHub → Settings → SSH and GPG keys**.

## 3. Fork, Branch, Commit & PR

Never commit directly to `main`. Always create a focused branch:

```bash
git clone git@github.com:<your-username>/<repo>.git
cd <repo>
git checkout -b fix/typo-readme
git add README.md
git commit -m "docs: fix typo in setup guide"
git push -u origin fix/typo-readme
```

> **Pro tip:** Write PR descriptions explaining *what* changed and *why*. Screenshots help reviewers merge your PR faster!
