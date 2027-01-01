---
title: "My Device has a Voltage Error"
description: "Fix the Device Undervoltage, CPU Throttled and CPU Capped warnings on MyNode. Choose the right Raspberry Pi power supply, reduce the load and improve cooling."
tags:
- "power issue"
- "voltage error"
- "MyNode"
- "troubleshooting"
---

# My Device has a Voltage Error

A Raspberry Pi reports when it isn't getting enough power, and MyNode shows a warning:

<center>
  <figure>
    <img src="/images/troubleshooting/warning_voltage.png" style="width: 500px" alt="MyNode Warning screen reading Device Undervoltage, saying the power supply may be going bad or is not powerful enough and this can lead to data corruption, with a Continue button">
  </figure>
</center>

Take it seriously if it comes back. Low power can cause crashes, random reboots and corrupted data. Click **Continue** to use your node in the meantime.

## What Each Warning Means

| Warning | Meaning | What to do |
|---|---|---|
| **Device Undervoltage** | The voltage dropped too low | Follow the steps below |
| **Device CPU Throttled** | The device slowed itself down, usually because of low power | Follow the steps below |
| **Device CPU Capped** | The device got hot and slowed itself down | Improve the cooling, as described below |

The warnings cover everything since the last reboot, so one brief drop is enough to trigger them. To see what's happening now, open the **Status** page and look at the **Power** and **Temperature** checks under Health.

## Step 1: Reboot and Watch

Reboot the device, which clears the warning. If it doesn't come back within a few days, it was probably a one-time event.

Check **Uptime** on the Status page as well. If it keeps going back to zero, the device is rebooting by itself, which also points to a power problem.

## Step 2: Replace the Power Supply

This fixes most voltage warnings. Use the official Raspberry Pi power supply for your model:

| Device | Power supply |
|---|---|
| **Raspberry Pi 4** | 5.1V, 3A USB-C (15W) |
| **Raspberry Pi 5** | 5.1V, 5A USB-C (27W) |

Phone and laptop chargers often don't work well, even when their wattage looks high enough. Plug the power supply directly into the Pi and the wall, without an extension cable or USB hub in between.

## Step 3: Reduce the Load

USB devices draw their power from the Pi. If the warning continues with a good power supply:

- Unplug any USB devices you don't need.
- If your data drive is a hard drive, replace it with an SSD, or connect it through a [powered USB hub](https://amzn.to/3idx5bn).

## Step 4: Replace the Device

If the warning continues with a new official power supply and a different outlet, the board itself may be failing. See [Choosing Hardware for MyNode](/device/choosing-hardware). You can move your data drive to the new device. See [Backing Up and Moving Your Node](/device/backup-and-migrate).

## Fix Overheating

If you see **Device CPU Capped** or a high temperature:

- Move the device somewhere open, away from other warm equipment.
- Clean dust from the vents and fan.
- Use a case with a fan or a large heatsink.

## Check for Damage

Low power can corrupt the data drive. If your node behaves strangely after a voltage problem, run a **Full Data Drive Filesystem Check** from the Settings page. See [My Device has a Filesystem Error](/troubleshooting/fsck-error).

## Next Steps

[Choose hardware for your node](/device/choosing-hardware)
