---
title: "My Device has an SD Card Error"
description: "Fix the MyNode OS Drive Error, shown when the SD card or USB boot drive becomes read-only. Reboot, then flash a new card without losing your node's data."
tags:
- "SD card"
- "read-only error"
- "MyNode"
- "troubleshooting"
---

# My Device has an SD Card Error

MyNode runs from an SD card, or from a USB thumb drive on a mini PC. If that drive becomes read-only, MyNode can't save settings or run properly. SD cards and thumb drives wear out, so this is fairly common on older devices.

Your blockchain, Lightning and app data are on the separate data drive, so this error doesn't affect them.

## Which Message Do You See?

**OS Drive Error** means the drive is read-only now, and your node can't run:

<center>
  <figure>
    <img src="/images/troubleshooting/os-drive-readonly.png" style="width: 500px" alt="MyNode OS Drive Error screen reading The root filesystem is read only. Your SD card or USB thumbdrive may be corrupt">
  </figure>
</center>

**A warning on the home page** means the drive was read-only when the device started, but MyNode made it writable again. Your node still works, but the drive may be starting to fail:

<center>
  <figure>
    <img src="/images/troubleshooting/warning_sd_card_readonly_1.png" style="width: 700px" alt="MyNode home page with a warning that there may be an error with the filesystem on the OS drive, which was mounted as read-only and has been updated to read/write">
  </figure>
</center>

## Step 1: Reboot

Reboot from the Settings page, or disconnect the power for 10 seconds if the page doesn't work. If the message doesn't come back, keep using your node, but have a spare SD card or thumb drive ready.

## Step 2: Flash a New Card or Thumb Drive

If the error returns, write a fresh copy of MyNode. Use a new card or thumb drive if you can, because one that has become read-only often fails again. Choose 32 GB or larger, from a well-known brand.

1. Flash the latest MyNode image onto it. See [Flash MyNode OS Image](/advanced/flash-os-drive).
2. Shut down the device, and disconnect the power.
3. Swap the old card or thumb drive for the new one, and reconnect the power.
4. Log in with the default password, `bolt`, and set a new one.

MyNode finds your data drive and picks up where it left off. Some apps may need to be reinstalled, and your device may get a new IP address. See [Find your Device's IP Address](/advanced/find-device-ip).

If MyNode shows **Drive Found** and asks to format your data drive, **don't format it**. See [My Device cannot Find the Drive](/troubleshooting/drive-not-found#if-mynode-asks-to-format-the-drive).

## Step 3: Check the Power

If a new card fails as well, a weak power supply may be corrupting it. See [My Device has a Voltage Error](/troubleshooting/voltage-error). Always shut down from the Settings page before you unplug the device.

## Next Steps

[Back up and move your node](/device/backup-and-migrate)
