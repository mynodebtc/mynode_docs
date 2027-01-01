---
title: "My Device has SD Card Full Warning"
description: "Fix the MyNode warning that the OS drive is almost full. See what uses the space, uninstall apps you don't need, or move to a larger SD card or USB drive."
tags:
- "SD card"
- "storage warning"
- "MyNode"
- "troubleshooting"
---

# My Device has SD Card Full Warning

MyNode runs from an SD card, or from a USB thumb drive on a mini PC. It calls this the OS drive. When it's 95% full or more, the home page shows a warning:

<center>
  <figure>
    <img src="/images/troubleshooting/warning_sd_card_full_1.png" style="width: 700px" alt="Warning on the MyNode home page that the OS drive is 96% full and free space is running low">
  </figure>
</center>

If the OS drive fills up completely, upgrades fail and apps can stop working.

This is separate from the data drive, which holds the blockchain. If the warning says **Your drive** instead of **Your OS drive**, see [My Drive is running out of Space](/troubleshooting/drive-full).

## Step 1: See What Uses the Space

Open the **Status** page from the link at the bottom of any MyNode page. Under **System**, click **OS Disk** to see how much space each folder uses. The details appear once Bitcoin has synced.

<center>
  <figure>
    <img src="/images/troubleshooting/status-os-disk.png" style="width: 700px" alt="System section of the MyNode Status page with tiles for CPU, RAM, Data Disk at 61%, OS Disk at 96% with a red warning mark, Temperature and Uptime">
  </figure>
</center>

- **App Storage** is your installed apps. You can free this space by uninstalling apps.
- **User Storage** includes files you've saved to the device yourself, such as downloads or large logs in `/home/admin`.

## Step 2: Uninstall Apps You Don't Use

Open the **Manage Applications** page from the Applications section of the Settings page, and click **Uninstall** next to each app you don't need. Disabling an app doesn't free any space.

<center>
  <figure>
    <img src="/images/device/manage-apps.png" style="width: 700px" alt="Manage Applications page on MyNode listing each app with its version and buttons to disable, restart, reinstall or uninstall it">
  </figure>
</center>

Before you uninstall an app that holds funds, such as a wallet, make sure you have its backup.

## Step 3: Move to a Larger OS Drive

This is the lasting fix, especially if your SD card is 16 GB. Use a card or thumb drive of at least 32 GB. A [64 GB SD card](https://amzn.to/3NAPvPQ) gives you plenty of room and costs little more.

1. Flash the latest MyNode image onto the new card or thumb drive. See [Flash MyNode OS Image](/advanced/flash-os-drive).
2. Shut down the device from the Settings page.
3. Swap the old card or thumb drive for the new one, and start the device.
4. Log in with the default password, `bolt`, and set a new one.

Your blockchain, Lightning and app data stay on the data drive. Some apps may need to be reinstalled, and your device may get a new IP address. Keep the old card until everything works.

## Next Steps

[See all the ways to upgrade MyNode](/device/upgrading-device)
