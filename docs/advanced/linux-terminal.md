---
title: "Accessing the Linux Terminal"
description: "Open a Linux terminal on your MyNode from your browser with the Terminal app, or over SSH from Windows, Mac or Linux, and run bitcoin-cli, lncli and other useful commands."
tags:
- "Linux terminal"
- "SSH"
- "bitcoin-cli"
- "lncli"
- "MyNode"
- "advanced setup"
---

# Accessing the Linux Terminal

Some fixes and advanced settings need a command typed into your node's Linux terminal. There are two ways to open one:

- **The Terminal app** runs in your browser. Nothing to install on your computer.
- **SSH** connects from a terminal on your computer. It's faster for long sessions and copying text.

Both log in as the `admin` user with your MyNode password.

::: warning
Commands run with `sudo` can change or delete anything on your node, including your Lightning funds. Only run commands you understand, from guides you trust.
:::

## Using the Terminal App

1. If **Terminal** isn't on your home page, install it from the Marketplace.
2. Click **Open** on its tile or app page. You can also click **Linux Terminal** on the Status page.

<center>
  <figure>
    <img src="/images/advanced/terminal-app.png" style="width: 600px" alt="Terminal app page on MyNode showing it Running with Open, Restart and Disable buttons, version v4.2.1 by Cian Butler, and instructions to log in with admin and your MyNode password">
  </figure>
</center>

3. The terminal opens in a new tab on port 2225. It always uses HTTPS, so your browser may show a certificate warning. See [Using HTTPS](/device/https) to install your node's certificate and stop the warning.
4. Log in with the username `admin` and your MyNode password. The password doesn't show as you type.

<center>
  <figure>
    <img src="/images/advanced/status-linux-terminal.png" style="width: 600px" alt="System section of the MyNode Status page with CPU, RAM, disk, temperature and uptime tiles, and Open Glances, Linux Terminal and Settings buttons below them">
  </figure>
</center>

## Using SSH

SSH is built into Windows 10 and 11, Mac and Linux.

1. Open a terminal on your computer: **PowerShell** on Windows, **Terminal** on Mac or Linux.
2. Connect to your node:

    ```bash
    ssh admin@mynode.local
    ```

    If `mynode.local` doesn't work, use your node's IP address instead, such as `ssh admin@192.168.1.100`. See [Find your Device's IP Address](/advanced/find-device-ip).

3. The first time you connect, SSH asks if you trust the node's key. Type `yes` and press Enter.
4. Enter your MyNode password. It doesn't show as you type.

Once you're connected, you'll see the MyNode banner and a prompt.

<center>
  <figure>
    <img src="/images/advanced/terminal4.png" alt="Terminal after connecting over SSH, showing the myNode ASCII art banner, system load, memory usage, IP address, and web interface addresses">
  </figure>
</center>

To disconnect, type `exit` and press Enter.

### SSH from Outside Your Home

- **Over the VPN or Tailscale:** connect as above, using your node's local IP address or Tailscale IP address. See [VPN](/vpn/setup) and [Tailscale](/networking/tailscale).
- **Over Tor:** your node publishes SSH on port 22022 of its SSH onion address. See [SSH over Tor](/tor/setup#ssh-over-tor).

To log in with a key instead of a password, see [Using SSH Key Authentication](/advanced/ssh).

## Useful Commands

| Command | What it does |
|---|---|
| `bitcoin-cli getblockchaininfo` | Bitcoin Core's sync progress, block height and more |
| `bitcoin-cli getnetworkinfo` | Bitcoin Core's version and connections |
| `lncli getinfo` | Your Lightning node's ID, alias, channels and sync status |
| `lncli listchannels` | Your open channels and their balances |
| `lncli pendingchannels` | Channels that are opening or closing |
| `mynode-get-status` | Whether each MyNode service is running |
| `sudo journalctl -u lnd -f` | Follow LND's log. Replace `lnd` with `bitcoin`, `electrs` and so on. Press Ctrl+C to stop. |
| `df -h` | Free space on each drive. Your data drive is `/mnt/hdd`. |
| `sudo mynode-reboot` | Stop MyNode's services safely, then reboot |

`bitcoin-cli` and `lncli` work as the `admin` user without `sudo`. Lightning commands need your Lightning wallet to be unlocked, which MyNode does after it starts.

You can also run `bitcoin-cli` commands from the Bitcoin page in the web interface, without a terminal.

## Tips

- **Paste with a right-click or Ctrl+Shift+V.** Ctrl+V doesn't paste in most terminals. On a Mac, Cmd+V works.
- **Use the web interface to reboot or shut down.** If you need to from the terminal, use `sudo mynode-reboot`, which stops services safely first.
- **Lost the connection?** Long-running commands stop when you disconnect. For those, run them in `screen` or `tmux`, or use the web interface.
