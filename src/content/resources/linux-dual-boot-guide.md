---
order: 2
code: "TRACK 02"
title: "Linux Dual-Boot & Terminal Mastery"
category: "linux"
difficulty: "Beginner"
readTime: "7 min"
summary: "Safely back up Windows, create a bootable Linux USB, pick your first distribution, and learn the shell commands every developer uses daily."
checklist:
  - "Back up critical files to cloud or external drive"
  - "Shrink disk partition cleanly (60–100 GB recommended)"
  - "Download ISO & flash bootable USB with Ventoy"
  - "Boot live USB to verify Wi-Fi, audio & trackpad"
  - "Update packages & install Git, curl, and your editor"
externalLinks:
  - label: "April Installfest Notes"
    url: "https://fossunited.org/c/gec-sheikhpura/linux-installation-party-april"
  - label: "FOSS Hack"
    url: "https://fossunited.org/fosshack"
---

## Choosing Your First Distro

- **Linux Mint / Ubuntu** — Easiest transition, huge community answers.
- **Fedora Workstation** — Polished GNOME desktop, modern packages, rock-solid for devs.
- **Pop!_OS** — Great tiling workflow and NVIDIA laptop support.

## Essential Day-1 Shell Commands

```bash
# Check where you are and list files
pwd && ls -la

# Navigate & create project folders
mkdir -p ~/coding/foss-club && cd ~/coding/foss-club

# Update your system (Ubuntu / Debian)
sudo apt update && sudo apt upgrade -y

# Update your system (Fedora)
sudo dnf upgrade --refresh
```

> Stuck on Secure Boot or BitLocker? Bring your laptop to our next **Linux Installation Party** — volunteers help side by side.
