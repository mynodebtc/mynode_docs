---
title: "My Device has a Bitcoin Error"
description: "Fix the message Bitcoin has experienced an error on MyNode. Read the Bitcoin log, match the error to the right repair, and check the drive, power and memory."
tags:
- "Bitcoin error"
- "MyNode"
- "troubleshooting"
- "node maintenance"
---

# My Device has a Bitcoin Error

If Bitcoin can't start, MyNode stays on the **Starting...** screen and shows this message:

<center>
  <figure>
    <img src="/images/troubleshooting/bitcoin-error-screen.png" style="width: 500px" alt="MyNode Starting screen with the red message Bitcoin has experienced an error. Please check the Bitcoin log on the status page">
  </figure>
</center>

Lightning and most apps wait until Bitcoin is running again. The cause is usually damaged blockchain data after a power cut, or a drive problem.

## Step 1: Reboot

Reboot your device from the Settings page, and give it at least 15 minutes. Bitcoin can take a while to start after an unclean shutdown, and a reboot is sometimes all it needs.

## Step 2: Read the Bitcoin Log

1. Open the **Status** page from the link at the bottom of any MyNode page.
2. Under **Service Status**, click the **Bitcoin** card to show its log. The newest lines are at the top.
3. Look for lines that mention an error, corruption or a failure to read or open something.

Check the **Health** section on the same page too. Fix any Data Drive, Power or Memory problem it shows before you repair Bitcoin, or the damage is likely to come back.

## Step 3: Match the Error to a Fix

| The log mentions | What to try |
|---|---|
| A corrupted or damaged chainstate or coins database | [Rebuild Chainstate](/bitcoin/troubleshoot#rebuild-chainstate) |
| A block that can't be read from disk, an I/O error or damaged block files | Check the drive, then run a [Full Reindex](/bitcoin/troubleshoot#full-reindex) |
| No space left on the device | [Free up space](/troubleshooting/drive-full) |
| A read-only file system | [Fix the drive error](/troubleshooting/drive-readonly-error) |
| An unknown or invalid setting | Undo your changes to the [Bitcoin config](/advanced/customize-config) |

If you aren't sure what an error means, [contact support](https://mynodebtc.com/support) or ask the community, and include the relevant lines from the log.

## Step 4: Check the Hardware

If the error comes back after a repair, the hardware is the likely cause:

- **Drive:** test it, and replace it if it's failing. See [My Data Drive is Slow or Failing](/troubleshooting/drive-health).
- **Power:** a weak power supply can corrupt data. See [My Device has a Voltage Error](/troubleshooting/voltage-error).
- **Memory:** bad RAM can also damage the blockchain. If your Settings page has **Memory Test** in the Advanced section, run it. The device reboots, and each pass can take over an hour.

## Step 5: Reset the Blockchain

If nothing else works, [Reset Blockchain](/bitcoin/troubleshoot#reset-blockchain) deletes the blockchain and downloads it again. This can take about a week on an older device, so try the repairs above first. Your Bitcoin wallets are kept.

## Bitcoin Shows "Stale chain"

This is a different problem. It means Bitcoin rejected a block that other nodes accepted, and won't sync past it. Rebuilding the chainstate doesn't fix it. [Contact support](https://mynodebtc.com/support) before you reset the blockchain.

## Next Steps

[Compare the Bitcoin repair options](/bitcoin/troubleshoot)
