---
title: "Lightning Terminal"
description: "Open Lightning Terminal on MyNode to see your channel liquidity and run Loop In and Loop Out swaps: find its password, log in, and fix certificate and login problems."
tags:
- "Lightning Terminal"
- "Lightning Loop"
- "inbound liquidity"
- "Lightning"
- "MyNode"
---

# Lightning Terminal

<p class="mn-availability">Community Edition and Premium</p>

[Lightning Terminal](https://github.com/lightninglabs/lightning-terminal) (LiT) is a web interface from Lightning Labs for managing your channels' liquidity. It comes with MyNode and runs alongside your Lightning node, so there's nothing to install.

Use it to:

- **See your liquidity.** Your total inbound and outbound capacity, and the balance of each channel.
- **Loop Out.** Move funds out of a channel to an on-chain address, which gives you more inbound liquidity to receive payments.
- **Loop In.** Move on-chain funds into a channel, which gives you more outbound liquidity to send payments.

For when and why to use Loop, see [Inbound Liquidity](/lightning/inbound-liquidity).

## Before You Start

[Create a Lightning wallet](/lightning/create) on your MyNode, and wait for Lightning to finish syncing.

## Step 1: Get the Password

Lightning Terminal has its own password, separate from your MyNode password. MyNode creates a random one for you.

1. Open the Lightning page by clicking **Wallet** on the Lightning tile.
2. Next to **Lightning Terminal**, click **show password**.
3. Click the copy icon next to the password.

<center>
  <figure>
    <img src="/images/lightning/lnd-lightning-terminal.png" style="width: 400px" alt="Lightning Terminal row on the MyNode Lightning page, with open and show password buttons">
  </figure>
</center>

## Step 2: Open Lightning Terminal

Click **open** next to Lightning Terminal on the Lightning page, or click the Lightning Terminal icon on the Lightning tile on the home page.

<center>
  <figure>
    <img src="/images/lightning/home-lightning-tile.png" style="width: 400px" alt="Lightning tile on the MyNode home page showing it Running, with the Lightning Terminal icon and the Pair Wallet QR icon above the Wallet button">
  </figure>
</center>

Lightning Terminal opens in a new tab on port 8443. It always uses HTTPS, so your browser may show a certificate warning. See [Using HTTPS](/device/https) to install your node's certificate and stop the warning.

If you aren't logged in to MyNode in that browser, it asks for your MyNode password first.

## Step 3: Log In

Paste the Lightning Terminal password, and click **Submit**.

<center>
  <figure>
    <img src="/images/lightning/lightning-terminal-2.png" style="width: 500px" alt="Lightning Terminal login screen with a password field and a Submit button">
  </figure>
</center>

You'll see your node's liquidity and your channels.

<center>
  <figure>
    <img src="/images/lightning/lightning-terminal-4.png" style="width: 600px" alt="Lightning Terminal dashboard showing node status, loop history, inbound and outbound liquidity totals, and a Loop button">
  </figure>
</center>

Lightning Terminal's screens change between versions, so yours may look different.

## Running a Loop

1. Click **Loop**.
2. Choose **Loop Out** or **Loop In**.
3. Select the channels to use, and enter an amount.
4. Review the fees, and confirm.

A Loop takes a while to finish, because it waits for on-chain confirmations. Loop has a minimum amount, and its fees are shown before you confirm. Lightning Terminal shows each swap's progress in its history.

## Using Lightning Terminal Away from Home

To open it over Tor, use Tor Browser with `https://`, your MyNode Web onion address and port 8443, such as `https://abc...xyz.onion:8443`. See [Web Interface via Tor](/tor/web-gui) to find the address. It also works over the [VPN](/vpn/setup) or [Tailscale](/networking/tailscale), using your node's IP address and port 8443.

## If It Won't Open

- **"Connection refused" or the page won't load.** Lightning Terminal starts after Lightning is running and your wallet is unlocked. Wait a few minutes after a reboot, and check that the Lightning tile shows it running.
- **Wrong password.** Use the password from the Lightning page, not your MyNode password.
- **Lightning Terminal isn't running.** Check its status on the Status page. If it's stopped, see [My App won't Start](/troubleshooting/app-wont-start).
