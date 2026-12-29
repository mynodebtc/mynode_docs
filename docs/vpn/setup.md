---
title: "Remote Access via VPN"
description: "Turn on MyNode's OpenVPN server, forward UDP port 51194 on your router, and import the OVPN file on your phone or laptop to reach your node and every app from anywhere."
tags:
- "VPN"
- "OpenVPN"
- "remote access"
- "port forwarding"
- "MyNode"
---

# Remote Access via VPN

<p class="mn-availability">Premium</p>

MyNode can run an OpenVPN server. Once your phone or laptop is connected to it, you can use your node from anywhere just like you do at home: the web interface, every app, and wallets paired with the Local IP option.

The VPN is fast and doesn't rely on any outside service, but it needs a port forwarded on your router. If you can't do that, use [Tailscale](/networking/tailscale) or [Tor](/tor/setup) instead. The Tailscale page compares all three.

## Step 1: Turn On the VPN

1. On the MyNode home page, click **VPN** on the VPN tile in the Remote Access section.

<center>
  <figure>
    <img src="/images/remote-access-tor/home-remote-access.png" style="width: 300px" alt="Remote Access section of the MyNode home page with Tor and VPN tiles, each with a green status dot, and Tor Services and VPN buttons">
  </figure>
</center>

2. Turn on the **VPN Server** switch, and click **Save**.

MyNode creates the server's keys and your VPN client file. This can take a few minutes, and the status shows **Setting up** until it's done. Refresh the page to check.

## Step 2: Forward the Port on Your Router

On your router, forward **UDP** port **51194** to port 51194 on your node's local IP address. The VPN page shows the address to use. Every router is different, so look for "port forwarding" or "virtual server" in your router's settings.

<center>
  <figure>
    <img src="/images/remote-access-vpn/vpn2.png" class="app_screenshot" alt="Router port management screen with a forwarding rule sending UDP port 51194 to port 51194 on the MyNode local IP">
  </figure>
</center>

Give your node a fixed local IP address in your router (often called a DHCP reservation), so the forward keeps working after a restart.

When the forward works, the VPN page shows **Port Forwarding: Detected**.

<center>
  <figure>
    <img src="/images/remote-access-vpn/vpn-page.png" style="width: 600px" alt="MyNode VPN page showing the VPN Server Running with its switch on, the public IP address, port 51194 UDP and Port Forwarding Detected, and a VPN Client File card with Download OVPN File and Regenerate VPN Files buttons">
  </figure>
</center>

## Step 3: Download Your VPN Client File

Under **VPN Client File**, click **Download OVPN File**, and enter your MyNode password. Do this while you're at home.

**Anyone with this file can reach your node and your home network.** Don't share it, and don't store it anywhere public.

## Step 4: Connect

Install the OpenVPN Connect app, and import your OVPN file:

| Device | How |
|---|---|
| **iPhone, iPad or Android** | Install **OpenVPN Connect**. Open the OVPN file, or in the app tap **+**, choose **Upload File**, and pick the file. |
| **Windows or Mac** | Install [OpenVPN Connect](https://openvpn.net/client/). Drag the OVPN file onto the app, or use **Import Profile**. |
| **Linux** | Install the `openvpn` package, and run `sudo openvpn --config mynode.ovpn`. Or import the file in your network settings. |

Turn the connection on in the app. To test it, turn off WiFi on your phone, connect the VPN, and open your node's local IP address in your browser, such as `http://192.168.1.100`.

<center>
  <figure>
    <img src="/images/remote-access-vpn/vpn5.png" class="app_screenshot" alt="OpenVPN app showing the myNode profile connected, with connection stats for bytes in and out and the session duration">
  </figure>
</center>

## Using the VPN

- **Use your node's IP address.** `mynode.local` usually doesn't work over a VPN.
- **Wallets work like at home.** Pair them with the Local IP options, such as **Lightning (REST + Local IP)** for [Zeus](/lightning/zeus) or your node's IP and port 50002 for the [Electrum Server](/electrum/electrum).
- **All your traffic goes through home.** While connected, your device's internet traffic goes through your home connection, which also protects you on public WiFi.

## Regenerating the VPN Files

Click **Regenerate VPN Files** if you think your OVPN file has been shared, or the VPN stops working. Every device then needs the new file.

## If It Won't Connect

- **Port Forwarding shows Not detected.** Check the forward on your router: UDP, port 51194, to the local IP on the VPN page.
- **Your internet provider uses carrier-grade NAT.** Some providers, especially mobile and satellite internet, share one public IP address between many customers, so you can't forward ports. If the public IP address on the VPN page doesn't match the WAN address in your router, this is probably why. Use [Tailscale](/networking/tailscale) or [Tor](/tor/setup) instead.
- **Your home's public IP address changed.** Your OVPN file points to the IP address your home had when it was made. If your provider changed it, regenerate the VPN files and import the new one.
- **You're testing from home.** Many routers can't connect out and back in to their own public IP address. Test from your phone's mobile data instead.
- **Both networks use the same addresses.** If the network you're on uses the same address range as your home, such as `192.168.1.x`, you may not reach your node. Try another network, or change the range on your home router.
