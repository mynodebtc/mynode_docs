---
title: "My Device is stuck at Copying Files"
description: "Fix an older MyNode stuck at Copying Files. This was part of QuickSync, which has been removed. Move to the current version and sync Bitcoin normally."
tags:
- "setup issue"
- "copying files"
- "MyNode"
- "troubleshooting"
---

# My Device is stuck at Copying Files

**Copying Files** was a step in QuickSync, a feature of older MyNode versions that downloaded a ready-made copy of the blockchain. QuickSync has been removed from MyNode, which now always syncs directly from the Bitcoin network. If you see this screen, your device is running an old version.

## Move to a Current Version

The simplest fix is to put the latest MyNode on your boot drive. This doesn't erase your data drive.

1. Shut down the device, and remove the SD card or USB thumb drive that MyNode starts from.
2. Flash it with the latest image. See [Upgrading by Re-flashing](/device/upgrading-device#upgrading-by-re-flashing-your-sd-card-or-os-drive).
3. Put it back and start the device. Log in with `bolt`, and set a new password.

MyNode removes the leftover QuickSync files by itself, and Bitcoin syncs normally.

## If Bitcoin doesn't Start or Sync

The interrupted copy may have left damaged files behind. See [My Device has a Bitcoin Error](/troubleshooting/bitcoin-error). If you have no data you need on the drive, **Reset Blockchain** gives you a clean start. See [Troubleshooting Bitcoin](/bitcoin/troubleshoot#reset-blockchain).

## If the Problem was the Drive

QuickSync often got stuck because of a slow drive, a weak power supply or a poor USB enclosure, and those also slow down a normal sync. See [Bitcoin is Syncing Slowly](/troubleshooting/bitcoin-sync-slow) and [My Data Drive is Slow or Failing](/troubleshooting/drive-health).

## Next Steps

[Upgrade your MyNode](/device/upgrading-device)
