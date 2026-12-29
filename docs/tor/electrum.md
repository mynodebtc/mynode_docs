---
title: "Electrum Server via Tor"
description: "Connect Electrum on your computer or Android phone to your MyNode Electrum Server over Tor, using its onion address and a Tor proxy, for private wallet access from anywhere."
tags:
- "Electrum"
- "Tor"
- "Electrum Server"
- "MyNode"
- "remote access"
---

# Electrum Server via Tor

<p class="mn-availability">Premium</p>

Your Electrum Server has its own onion address, so Electrum and other Electrum wallets can use your node from anywhere. Your wallet's balances and addresses stay between your wallet and your node.

## Before You Start

- The Electrum Server is installed and has finished its first sync. See [Electrum Server](/electrum/electrum).
- Tor Remote Access is turned on. It's on by default. See [Setting Up Tor Remote Access](/tor/setup).
- You have a Tor proxy on the device running Electrum: Tor Browser or the `tor` service on a computer, or Orbot on Android.

Using Sparrow? It has Tor built in. See [Sparrow over Tor](/wallets/sparrow#over-tor).

## Find the Onion Address

Open the Electrum Server page on your MyNode, and copy the **Hostname** under "Electrum Tor Service". The same address is in the Electrum Server rows on the Tor page.

Use port **50002**, which adds SSL inside the Tor connection. Port 50001 also works, for wallets that can't use SSL.

## Electrum on Windows, Mac or Linux

1. Start Tor Browser, or the `tor` service on Linux.
2. In Electrum, open **Tools → Network**.
3. On the **Proxy** tab, turn on **Use proxy**, and set:
    - Type: `SOCKS5`
    - Address: `127.0.0.1`
    - Port: `9150` for Tor Browser, or `9050` for the `tor` service
4. On the **Server** tab, uncheck **Select server automatically**, and enter your onion address with `:50002:s` on the end, such as `abc...xyz.onion:50002:s`.
5. Close the dialog. The connection icon in the bottom right corner turns green once it connects. The first connection can take a minute.

<center>
  <figure>
    <img src="/images/remote-access-tor/remote-electrum-access-8.png" style="width: 400px;" alt="Electrum desktop wallet on Linux connected through Tor, showing the History tab for default_wallet">
  </figure>
</center>

You can also start Electrum with the same settings from the command line:

```bash
electrum --oneserver --server YOUR_ELECTRUM_ONION_ADDRESS.onion:50002:s --proxy socks5:127.0.0.1:9050
```

`--oneserver` stops Electrum from also connecting to public servers, which would share your addresses with them.

## Electrum on Android

1. Install [Orbot](https://orbot.app/), and tap **Start** to connect to Tor.
2. In Electrum, open **Settings → Network**.
3. Turn **Auto-connect** off and **One-server mode** on.
4. Set the proxy to mode `socks5`, host `localhost`, port `9050`.
5. Set the server to your onion address, port `50002`.

<center>
  <figure>
    <img src="/images/remote-access-tor/remote-electrum-access-5.png" class="app_screenshot" alt="Network settings in Electrum for Android showing one connection to an .onion server through the localhost:9050 proxy with one-server mode on">
  </figure>
</center>

Once it connects, your wallet syncs from your MyNode.

## If It Won't Connect

- **Check the proxy port.** Tor Browser uses 9150. The `tor` service and Orbot use 9050.
- **Check the server string.** On desktop, the address needs `:50002:s` for SSL, or `:50001:t` for port 50001.
- **Check that One-server mode is on**, or Electrum may connect to a public server instead.
- **Check the Electrum Server.** If wallets on your home network can't connect either, see [My Electrum Server is Stuck Indexing](/troubleshooting/electrum-stuck-indexing).

For more tips, see [All The Reasons You've Failed To Connect Electrum to Your Node Via Tor](https://armantheparman.com/tor/) by Arman the Parman.
