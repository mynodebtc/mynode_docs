---
title: "Setting Up Tor Remote Access"
description: "Reach your MyNode from anywhere over Tor: turn on Tor Remote Access, find each service's onion address, and set up Tor Browser, Orbot or a Tor proxy on your phone or computer."
tags:
- "Tor"
- "remote access"
- "onion address"
- "MyNode"
- "privacy"
---

# Setting Up Tor Remote Access

<p class="mn-availability">Premium</p>

MyNode publishes its web interface, apps, wallet servers and SSH as Tor onion services. With Tor on your phone or computer, you can reach your node from anywhere using those onion addresses. You don't need to open any ports on your router, and your node's IP address stays hidden.

Tor is slower than your home network. For a faster connection, see [Tailscale](/networking/tailscale), which compares all three, or the [VPN](/vpn/setup).

::: tip
This page is about reaching your node from outside your home. Whether Bitcoin and Lightning use Tor for their own connections to other nodes is a separate setting, covered in [Bitcoin and Lightning Networks](/networking/tor).
:::

## Step 1: Turn On Tor Remote Access

Tor Remote Access is on by default. To check it, click **Tor Services** on the Tor tile in the Remote Access section of the home page.

<center>
  <figure>
    <img src="/images/remote-access-tor/tor-remote-access.png" style="width: 600px" alt="Tor Remote Access card on the MyNode Tor page, marked Enabled, with its switch turned on and text saying the apps, web interface and SSH are published as Tor hidden services">
  </figure>
</center>

If it shows **Disabled**, turn on the switch and click **Save**. The same switch is in the Tor section of the Settings page.

Turning it off stops publishing your services over Tor, but Tor keeps running for Bitcoin and Lightning. Your onion addresses are kept, so they are the same when you turn it back on.

## Step 2: Find Your Onion Addresses

The **Tor Onion Addresses** table on the same page lists every service you can reach over Tor, with its port. Click **Show Onion URLs** to see the addresses.

<center>
  <figure>
    <img src="/images/remote-access-tor/tor-onion-addresses.png" style="width: 600px" alt="Tor Onion Addresses table on MyNode with the addresses hidden, listing services such as MyNode Web, Ride the Lightning, Electrum Server, SSH and the LND APIs with their ports, Link and QR columns, and a Show Onion URLs button">
  </figure>
</center>

- **Link** opens a web app at its onion address. Use it from Tor Browser.
- **QR** shows the address as a QR code, to scan with your phone.
- Only installed apps are listed.

Anyone with one of these addresses can reach that service, so keep them private. Some services, like the Electrum Server, have no login of their own.

Onion links use `http://`. That's fine: Tor already encrypts the connection end to end.

## Step 3: Get Tor on Your Device

| Device | What to install | Use it for |
|---|---|---|
| **Windows, Mac or Linux** | [Tor Browser](https://www.torproject.org/download/) | The web interface and web apps. While it's open, other apps can use its Tor proxy at `127.0.0.1:9150`. |
| **Linux** | The `tor` package | A Tor proxy at `127.0.0.1:9050` for wallets and SSH, without a browser. |
| **Android** | [Orbot](https://orbot.app/) | Tor for any app. Turn on VPN mode, and choose which apps go through Tor. |
| **iPhone or iPad** | [Onion Browser](https://onionbrowser.com/) or [Orbot](https://orbot.app/) | Onion Browser for web apps. Orbot for other apps. |

Some wallets have Tor built in and don't need any of these, including [Zeus](/tor/zeus) and [Sparrow](/wallets/sparrow#over-tor).

To install the Tor proxy on Debian or Ubuntu:

```bash
sudo apt install tor
```

## Step 4: Connect

| To use | Use this service | Guide |
|---|---|---|
| The MyNode web interface | MyNode Web | [Web Interface via Tor](/tor/web-gui) |
| Electrum and other Electrum wallets | Electrum Server, port 50002 | [Electrum Server via Tor](/tor/electrum) |
| Sparrow | Electrum Server, port 50002 | [Sparrow over Tor](/wallets/sparrow#over-tor) |
| Zeus and other Lightning wallets | LND API (REST) or LND API (gRPC) | [Zeus via Tor](/tor/zeus) |
| RTL, Thunderhub, LNbits and other web apps | The app's row | Open its **Link** in Tor Browser |
| SSH | SSH, port 22022 | [SSH over Tor](#ssh-over-tor) |

For Lightning wallets, it's easier to use the **Pair Wallet** page, which puts the onion address and credentials into one QR code. See [Pairing Wallets](/lightning/pairing-wallets).

## SSH over Tor

Your node's SSH service is published on port 22022 of its SSH onion address. With a Tor proxy running on your computer (the `tor` service, or Tor Browser open), connect with:

```bash
ssh -p 22022 -o ProxyCommand="nc -X 5 -x 127.0.0.1:9050 %h %p" admin@YOUR_SSH_ONION_ADDRESS.onion
```

Use port `9150` in that command if you're using Tor Browser's proxy. On Linux, `torsocks ssh -p 22022 admin@YOUR_SSH_ONION_ADDRESS.onion` also works. See [Accessing the Linux Terminal](/advanced/linux-terminal) for what to do once you're in.

## If It Won't Connect

- **Give it time.** The first connection to an onion address can take 30 seconds or more.
- **Check that Tor is running on your device.** In Orbot, check that it's connected and that VPN mode includes your app. On a computer, check that Tor Browser is open or the `tor` service is running.
- **Check the port.** Use the port shown on the Tor page, such as 22022 for SSH or 50002 for the Electrum Server.
- **Check the Tor app on your node.** Its status on the home page should be green. If it isn't, see [My App won't Start](/troubleshooting/app-wont-start).
