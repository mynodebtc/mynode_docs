---
title: "My Electrum Wallet is not Connecting"
description: "Fix an Electrum or Sparrow wallet that won't connect to MyNode. Check the server status, IP address, ports 50001 and 50002, and clear an old certificate."
tags:
- "Electrum"
- "connection issue"
- "MyNode"
- "troubleshooting"
---

# My Electrum Wallet is not Connecting

If Electrum, Sparrow or another wallet can't connect to the Electrum Server on your MyNode, work through these checks in order.

## Check the Electrum Server is Running

The Electrum Server tile on the MyNode home page should have a green dot and say **Running**. Wallets can't connect while it's still indexing, which can take hours after you first enable it.

<center>
  <figure>
    <img src="/images/troubleshooting/electrum-server-status.png" style="width: 350px" alt="Status tile on the Electrum Server page showing Status Running, the current block, the index size and a Restart button">
  </figure>
</center>

If it shows any other status, see [My Electrum Server is stuck Indexing](/troubleshooting/electrum-stuck-indexing). If its page says it needs a newer version of Bitcoin, switch **Custom Bitcoin Version** on the Settings page back to the default.

## Check the Address and Port

In your wallet's server settings, check:

- **Address:** your MyNode's current IP address, such as `192.168.1.100`. Your router may have given it a new one. See [Find your Device's IP Address](/advanced/find-device-ip).
- **Port:** `50002` with SSL turned on, or `50001` with SSL turned off. Mixing these up is a common mistake.
- **Network:** your computer or phone must be on the same network as your MyNode. Guest Wi-Fi networks usually can't reach other devices.

Away from home, the local IP address doesn't work. Use [Tor](/tor/electrum), the [VPN](/vpn/setup) or [Tailscale](/networking/tailscale).

## Clear the Old Certificate

Port 50002 uses a certificate that MyNode creates itself, and wallets remember it. If the certificate changes, your wallet refuses to connect. This happens after you regenerate the certificate in Settings, or start over with a new or formatted data drive. It can also happen if the IP address used to belong to a different node.

**In Electrum on a computer:**

1. Close Electrum.
2. Open its data folder. Electrum's documentation explains [where to find it](https://electrum.readthedocs.io/en/latest/faq.html#where-is-my-wallet-file-located).
3. Open the `certs` folder, and delete the file named after your MyNode's IP address. Don't touch the `wallets` folder.
4. Open Electrum and connect again.

**In Sparrow:** remove the old certificate in the server settings, then test the connection again. See [Connect Sparrow Wallet](/wallets/sparrow).

## Try Port 50001

To find out whether the certificate is the problem, connect without SSL. In Electrum, enter the server with `:t` at the end:

```
192.168.1.100:50001:t
```

If this works, the server is fine and the problem is the certificate or SSL setting. Port 50001 isn't encrypted, so only use it on your home network or over the VPN or Tailscale.

## Restart the Electrum Server

If the settings are right and neither port works, click **Restart** on the Electrum Server's app page and wait until it says **Running** again. Then check its log under **Service Status** on the Status page.

## Connected, but the Wallet Shows an Error

If the wallet connects but a wallet with a long history won't load, raise the **TX Lookup Limit**. See [Wallet Errors After Indexing](/troubleshooting/electrum-stuck-indexing#wallet-errors-after-indexing).

## Next Steps

[Set up the Electrum Server and connect a wallet](/electrum/electrum)
