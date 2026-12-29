---
title: "Zeus Wallet via Tor"
description: "Use Zeus with your MyNode Lightning node from anywhere over Tor: pair with the REST + Tor QR code, let Zeus's built-in Tor connect, and fix slow or failed connections."
tags:
- "Zeus"
- "Tor"
- "Lightning wallet"
- "remote access"
- "MyNode"
---

# Zeus Wallet via Tor

<p class="mn-availability">Premium</p>

[Zeus](https://zeusln.com) can control your MyNode's Lightning node from anywhere over Tor. Zeus has Tor built in, so you don't need Orbot or any other Tor app on your phone.

## Before You Start

- [Create a Lightning wallet](/lightning/create) on your MyNode.
- Tor Remote Access is turned on. It's on by default. See [Setting Up Tor Remote Access](/tor/setup).
- Install Zeus from the App Store or Google Play.

## Pair Zeus over Tor

1. On the MyNode home page, click the QR code icon on the Lightning tile, and enter your password.
2. Choose **Lightning (REST + Tor)**.

<center>
  <figure>
    <img src="/images/lightning/pair-wallet-3.png" style="width: 300px" alt="Pair Wallet page with the pairing option dropdown open, listing Lightning gRPC and REST options and Blue Wallet LNDHub and Electrum options over local IP or Tor">
  </figure>
</center>

3. In Zeus, add a new wallet or node, and choose to scan an lndconnect QR code.
4. Scan the QR code shown on your MyNode, and save the node configuration.

Zeus sees the onion address in the QR code and connects through its built-in Tor. The first connection can take a minute.

<center>
  <figure>
    <img src="/images/remote-access-tor/zeus-wallet-4.png" class="app_screenshot" alt="Zeus main screen connected to MyNode over Tor, showing Lightning and on-chain balances with Send and Receive buttons">
  </figure>
</center>

**The pairing QR code gives full control of your Lightning wallet.** Don't share it or take a screenshot of it.

For more on pairing, including the gRPC options, see [Pairing Wallets](/lightning/pairing-wallets) and [Zeus](/lightning/zeus).

## Using Tor and Your Home Network

A Tor connection works everywhere, including at home, but it's slower. Zeus can store more than one node, so you can add your node twice: once with **Lightning (REST + Local IP)** for home, and once with **Lightning (REST + Tor)** for everywhere else. Switch between them in Zeus's node list.

For a faster connection away from home, see [Tailscale](/networking/tailscale).

## If It Won't Connect

- **Wait for Tor to start.** Zeus has to start Tor before it can connect, which can take a minute after opening the app.
- **Check that Zeus is using Tor.** In Zeus's settings for your node, Tor should be on. Zeus usually does this on its own for onion addresses.
- **Pair again.** If you've regenerated your LND TLS certificate or macaroons, scan a new QR code.
- **Check Lightning on your node.** The Lightning tile on the MyNode home page should show it running. If not, see [My Device has a Lightning Network Error](/troubleshooting/lightning-network-error).
