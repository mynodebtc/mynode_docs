---
title: "Troubleshooting Bitcoin"
description: "Fix Bitcoin problems on MyNode. Compare Reset Peers, Rebuild Chainstate, Full Reindex and Reset Blockchain, what each one does and how long it takes."
tags:
- "Bitcoin troubleshooting"
- "MyNode"
- "sync issues"
- "node maintenance"
---

# Troubleshooting Bitcoin

<p class="mn-availability">Community Edition and Premium</p>

Start with the page that matches your problem:

- [My Device has a Bitcoin Error](/troubleshooting/bitcoin-error), if Bitcoin won't start
- [Bitcoin is Syncing Slowly](/troubleshooting/bitcoin-sync-slow), if the sync is slow or stuck

This page explains the repair options those pages refer to, and when to use each one.

## Check Bitcoin's Status

The Bitcoin tile on the home page shows its status:

| Status | Meaning |
|---|---|
| **Running** | Bitcoin is synced and working |
| **Syncing** | Bitcoin is catching up, and shows how many blocks remain |
| **Reindexing...** or **Rebuilding chainstate...** | A repair is in progress. Let it finish |
| **Waiting for info...** | Bitcoin is starting. Give it a few minutes |
| **Stale chain** | Bitcoin rejected a block and can't sync past it. [Contact support](https://mynodebtc.com/support) before you reset anything |
| **Inactive** | Bitcoin isn't running. See [My Device has a Bitcoin Error](/troubleshooting/bitcoin-error) |

## Compare the Repair Options

Reboot first, since that solves many problems on its own. If it doesn't help, pick the option that matches your problem, and leave **Reset Blockchain** for last.

| Option | Use it when | Downloads the blockchain again? | Time |
|---|---|---|---|
| **Reset Peers** | Bitcoin can't find or keep peers | No | A few minutes |
| **Rebuild Chainstate** | The log reports a damaged chainstate or coins database | No | Many hours |
| **Full Reindex** | The log reports damaged or unreadable block files | Only damaged blocks | A day or more |
| **Reset Blockchain** | The other options didn't help | Yes, all of it | Under a day to about a week |

They're all in the **Bitcoin** section of the Settings page. None of them delete your Bitcoin wallets.

<center>
  <figure>
    <img src="/images/troubleshooting/bitcoin-repair-settings.png" style="width: 700px" alt="Bitcoin section of the MyNode Settings page with the Reset Peers, Reset Blockchain, Rebuild Chainstate and Full Reindex options and a button for each">
  </figure>
</center>

Before a long repair, make sure the drive is healthy. A failing drive will damage the data again. See [My Data Drive is Slow or Failing](/troubleshooting/drive-health).

## Reset Peers

Deletes the list of nodes Bitcoin knows about and reboots your device. Bitcoin then finds new peers.

## Rebuild Chainstate

The chainstate is Bitcoin's database of all unspent coins. This option rebuilds it from the blocks already on your drive.

MyNode asks for your password, then restarts Bitcoin. Most of MyNode, including Lightning, is unavailable until it finishes. The home page shows the progress.

## Full Reindex

Reads every block file on the drive again, rebuilds Bitcoin's databases from them, and downloads any damaged blocks from peers. It also fixes a damaged chainstate, but takes longer than Rebuild Chainstate.

It works the same way: MyNode asks for your password, and most features are unavailable until it finishes. The home page shows two stages, **Reading Block Files** and **Verifying Blocks**.

## Reset Blockchain

Deletes the blocks, chainstate and indexes, reboots, and starts the initial download from the beginning. Lightning and most apps are unavailable until the sync finishes.

If you have another synced node, you can [copy its blockchain data](/bitcoin/using-existing-bitcoin-data) instead of downloading it all again.

## If Bitcoin Broke After an Upgrade

If Bitcoin stopped working right after a MyNode upgrade, the upgrade may not have finished. See [My Device did not Upgrade Properly](/troubleshooting/device-did-not-upgrade).

If you chose a different version under **Custom Bitcoin Version** in the Bitcoin section, try switching back to the default.

## Next Steps

[Compare all reset, reinstall and format options](/device/reset-reinstall-format)
