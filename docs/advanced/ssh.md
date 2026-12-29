---
title: "Using SSH Key Authentication"
description: "Log in to your MyNode over SSH with a key instead of a password: create an ed25519 key on Windows, Mac or Linux, copy it to your node, and optionally turn off password logins."
tags:
- "SSH"
- "SSH keys"
- "key authentication"
- "MyNode"
- "security"
---

# Using SSH Key Authentication

With an SSH key, your computer proves who you are with a key file instead of your MyNode password. It's more secure, and you don't have to type your password every time.

This guide assumes you can already connect with a password. If not, start with [Accessing the Linux Terminal](/advanced/linux-terminal).

## Step 1: Create a Key on Your Computer

Skip this step if you already have a key in the `.ssh` folder in your home folder, such as `id_ed25519.pub`.

Open **PowerShell** on Windows or **Terminal** on Mac or Linux, and run:

```bash
ssh-keygen -t ed25519
```

Press Enter to save it in the default place. When it asks for a passphrase, enter one. The passphrase protects the key if someone copies it off your computer.

This creates two files in your `.ssh` folder:

- `id_ed25519`, your private key. Never share it or copy it to another computer you don't trust.
- `id_ed25519.pub`, your public key. This is the one you copy to your node.

## Step 2: Copy Your Public Key to Your Node

On Mac or Linux:

```bash
ssh-copy-id admin@mynode.local
```

On Windows, in PowerShell:

```bash
type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh admin@mynode.local "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

Use your node's IP address instead of `mynode.local` if that doesn't work. Enter your MyNode password when it asks. This is the last time you'll need it for SSH from this computer.

## Step 3: Test It

```bash
ssh admin@mynode.local
```

It should log you in without your MyNode password. If you set a passphrase on your key, it asks for that instead. Mac, Windows and most Linux desktops can remember the passphrase for you.

Repeat steps 1 to 3 on each computer you want to log in from.

## Step 4 (Optional): Turn Off Password Logins

Once your key works, you can stop SSH from accepting passwords at all, so a stolen password can't be used to log in over SSH.

::: warning
- **The Terminal app stops working.** It logs in over SSH with your password, so you'll only have SSH with your key.
- **Don't lose your key.** If you lose it, the only way to get password logins back is to [re-flash your boot drive](/device/reset-reinstall-format). Your data drive is not affected.
- **Stay logged in while you test.** Keep your current SSH session open until you've confirmed a new one works.
:::

While logged in with your key, create a settings file:

```bash
echo "PasswordAuthentication no" | sudo tee /etc/ssh/sshd_config.d/no-passwords.conf
sudo systemctl reload ssh
```

Check that it took effect. It should print `passwordauthentication no`:

```bash
sudo sshd -T | grep -i passwordauthentication
```

If it prints `passwordauthentication yes`, your node isn't reading that folder. Delete the file with the commands below, and leave password logins on.

Then open a new terminal window and connect again to confirm your key still works.

To turn password logins back on, delete the file and reload SSH:

```bash
sudo rm /etc/ssh/sshd_config.d/no-passwords.conf
sudo systemctl reload ssh
```

Your MyNode password still works for the web interface either way.

## "Remote Host Identification Has Changed"

If SSH shows this warning, your node's SSH host key has changed. That happens after you re-flash the boot drive, or after you click **Regenerate** next to **SSH Keys** on the Settings page. (That button regenerates the node's own keys, not your login key.)

If you know why it changed, remove the old entry on your computer and connect again:

```bash
ssh-keygen -R mynode.local
```

Use your node's IP address in that command if that's how you connect. If you don't know why it changed, don't connect until you've checked you're on your own network and reaching your own node.
