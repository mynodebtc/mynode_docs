---
title: "Bitcoin is Syncing Slowly"
description: "Speed up a slow Bitcoin sync on MyNode. Check the progress and peers, then rule out a slow drive, USB port, Tor connection, low memory or weak power supply."
tags:
- "Bitcoin sync"
- "performance"
- "MyNode"
- "troubleshooting"
---

# Bitcoin is Syncing Slowly

The first sync downloads and checks every Bitcoin block since 2009. It can finish in under a day on a mini PC, but takes about a week on an older device like a Raspberry Pi 4. Your drive and connection also make a difference. Early blocks go quickly because they're mostly empty, and later ones take much longer, so it's normal for the sync to slow down as it goes.

## Check the Progress

While Bitcoin syncs, the MyNode home page shows the current stage, a progress bar and the number of peers.

<center>
  <figure>
    <img src="/images/troubleshooting/bitcoin-sync-progress.png" style="width: 500px" alt="MyNode sync progress showing Syncing, 6 peers, and Stage 3 of 3: Synchronizing Blocks with a progress bar at block 595,123 of 905,123, about 51 percent">
  </figure>
</center>

There are three stages: **Pre-synchronizing Headers**, **Synchronizing Headers** and **Synchronizing Blocks**. The last one takes nearly all the time.

Write down the block number and check again in an hour. If it's going up, the sync is working, and the sections below can help speed it up. If it isn't moving, check the peers first.

## No Peers

Bitcoin downloads blocks from other nodes, called peers. If the page says no peers are connected:

1. Check that your device has a working internet connection.
2. Look at the **Clock** check on the **Status** page. Tor and I2P need the correct date and time.
3. If you only use Tor or I2P, your network may be blocking them. Turn on clearnet, as described below.
4. Under **Bitcoin** on the Settings page, click **Reset Peers**. Your device reboots and Bitcoin looks for new peers.

## Slow Tor Connection

Tor hides your IP address from peers, but it's slower than a regular connection. If you use Tor only:

- **Get new connections.** Click **Reset Tor Connections** in the Tor section of the Settings page. Your onion addresses stay the same.
- **Use clearnet during the sync.** Turn on clearnet for Bitcoin, then switch back to Tor only when the sync finishes. Peers can see your home IP address while clearnet is on. See [Bitcoin and Lightning Networks](/networking/tor).

## Slow Drive

The drive is the most common bottleneck. Bitcoin constantly reads and writes small pieces of data while it checks blocks.

- **Hard drives are too slow.** Use an SSD. See [Choosing Hardware for MyNode](/device/choosing-hardware).
- **Use a USB 3 port.** On a Raspberry Pi, these are the blue ones. The black USB 2 ports are much slower.
- **Check the enclosure.** Some USB adapters work poorly with Linux, which makes the drive slow or unreliable.

To measure your drive's speed and test its health, see [My Data Drive is Slow or Failing](/troubleshooting/drive-health).

The Status page may say that the device spends much of its time waiting on the data drive. That's expected during the sync. If it continues afterwards, the drive may be too slow.

## Not Enough Memory or Power

- **Memory:** Bitcoin syncs faster with more RAM. Disable apps you don't need until the sync finishes, especially if the **Memory** check on the Status page shows a warning.
- **Power:** a weak power supply slows down a Raspberry Pi and can corrupt data. See [My Device has a Voltage Error](/troubleshooting/voltage-error).
- **Heat:** a hot device slows itself down. Check **Temperature** on the Status page, and give the device more airflow if it shows a warning.

## Don't Restart the Sync

Avoid **Reset Blockchain** when the sync is only slow. It deletes everything downloaded so far and starts again from the first block. Rebooting is safe, and the sync continues where it left off.

If the sync stops at the same block every time, or Bitcoin keeps restarting, see [My Device has a Bitcoin Error](/troubleshooting/bitcoin-error).

## Next Steps

[Find and fix other Bitcoin problems](/bitcoin/troubleshoot)
