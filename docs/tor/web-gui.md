---
title: "Web Interface via Tor"
description: "Open the MyNode web interface and web apps like RTL and Thunderhub from anywhere with Tor Browser, using your node's onion address, without opening ports on your router."
tags:
- "Tor"
- "Tor Browser"
- "web interface"
- "remote access"
- "MyNode"
---

# Web Interface via Tor

<p class="mn-availability">Premium</p>

You can open your MyNode web interface from anywhere using Tor Browser and your node's onion address. Web apps like RTL, Thunderhub and LNbits work the same way.

## Before You Start

- Tor Remote Access is turned on. It's on by default. See [Setting Up Tor Remote Access](/tor/setup).
- [Tor Browser](https://www.torproject.org/download/) is installed on your computer, or Onion Browser on your iPhone or iPad. On Android, Tor Browser is in Google Play.

## Open the Web Interface

1. While you're at home, open the MyNode home page and click **Tor Services** on the Tor tile.
2. Click **Show Onion URLs**.
3. In the **MyNode Web** row, copy the address, or click **QR** and scan it with your phone.
4. Paste the address into Tor Browser.

Save it as a bookmark in Tor Browser, so you don't need to be at home to find it next time.

<center>
  <figure>
    <img src="/images/remote-access-tor/web-gui-2.png" style="width: 400px;" alt="Tor Browser loading the MyNode login page from an .onion address, with a password field and Login button">
  </figure>
</center>

Log in with your MyNode password, the same as at home.

## Open Web Apps

Each installed web app has its own row in the onion table, with a **Link** that opens it in Tor Browser. Some apps share the MyNode Web address on a different port, and some have their own address. Copy the full link, including the port.

If a link doesn't load, try it with `https://` instead of `http://`. Some apps, like Lightning Terminal on port 8443, only accept HTTPS.

## Tips

- **Pages load slowly.** That's normal for Tor. The first page can take 30 seconds or more.
- **`http://` is safe over Tor.** Tor encrypts the connection end to end. When you use `https://`, Tor Browser may show a certificate warning. You can accept it, since the connection is still encrypted by Tor.
- **Don't share your onion addresses.** Anyone with the address can reach your login page.
