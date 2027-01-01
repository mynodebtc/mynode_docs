---
title: "My Device cannot Find the Drive"
description: "Fix MyNode when it's stuck on Looking for Drive or asks to format a drive that has your data. Check the cable, USB port, power, enclosure and the drive itself."
tags:
- "drive issue"
- "storage"
- "MyNode"
- "troubleshooting"
---

# My Device cannot Find the Drive

If MyNode can't find its data drive when it starts, it waits on this screen:

<center>
  <figure>
    <img src="/images/troubleshooting/drive-looking.png" style="width: 400px" alt="MyNode screen reading Looking for Drive, Please attach a drive to your MyNode">
  </figure>
</center>

The cause is usually a loose cable, not enough power, or a USB enclosure that doesn't work well with Linux.

If the screen says **Repairing Drive** instead, MyNode has found the drive and is checking it. This can take several hours. Don't unplug anything.

## If MyNode Asks to Format the Drive

MyNode may show **Drive Found** and offer to format a drive you've already been using. This means it can see the drive, but can't find your MyNode data on it.

<center>
  <figure>
    <img src="/images/troubleshooting/drive-format-prompt.png" style="width: 500px" alt="MyNode Drive Found screen saying a new drive has been detected and will be formatted, that all existing data will be lost, with Format Drive and Reboot buttons">
  </figure>
</center>

**Don't click Format Drive if the drive holds your node's data.** It erases everything, including your Lightning wallet and channels. Click **Reboot**, then work through the steps below. A bad cable or weak power supply can cause this even when your data is fine.

## Step 1: Check the Connections

1. Shut down the device, or disconnect its power if you can't.
2. Unplug the data drive and plug it back in firmly at both ends. If the drive sits in an enclosure or adapter, reseat it there too, since that connection often comes loose.
3. Connect the drive directly to the device, without an unpowered USB hub.
4. Start the device and give it a few minutes.

If the drive is inside a mini PC, open the case and check that it's seated properly. Also check that the BIOS lists the drive.

## Step 2: Try a Different Port and Cable

Try another USB port, then another cable. On a Raspberry Pi, the blue USB 3 ports are the right ones to use. As a test, try a black USB 2 port. If the drive works there, the enclosure probably has a problem with USB 3. USB 2 is too slow to keep using, so replace the enclosure.

## Step 3: Check the Power

A drive that doesn't get enough power may not start, or may disconnect while it's running.

- **On a Raspberry Pi**, use the official power supply for your model. See [My Device has a Voltage Error](/troubleshooting/voltage-error).
- **Hard drives** need more power than SSDs, and often more than a Raspberry Pi can provide. Use a [powered USB hub](https://amzn.to/3idx5bn) or a [USB Y cable](https://amzn.to/2SMixF7), or better, replace the drive with an SSD.

## Step 4: Replace the Enclosure

Some USB enclosures and adapters are unreliable with Linux. This [UGREEN enclosure](https://amzn.to/3b2gowf) has worked well for MyNode users.

On a Raspberry Pi 4, also check **Enable UAS USB Driver** in the Data Drive section of the Settings page, if you can get to it. It's off by default. If you turned it on, turn it off again.

## Step 5: Test the Drive on a Computer

Connect the drive to another computer. MyNode drives use a Linux format, so Windows and macOS can't open them and may offer to format or initialize the drive. **Always decline.** You're only checking whether the computer detects a drive of the right size.

- **Not detected:** the drive or enclosure has failed. Try the drive in another enclosure before you give up on it.
- **Detected:** the drive works at a basic level. Go back over the cable, port and power on your MyNode.

If the drive has failed, see [Replacing a Failing Drive](/troubleshooting/drive-health#replacing-a-failing-drive).

## If the Drive Disconnects While Running

MyNode reboots by itself if the data drive disappears, so a drive that keeps disconnecting looks like random reboots. The fixes are the same: check the cable, power and enclosure.

Once the drive is stable, run a **Full Data Drive Filesystem Check** from the Settings page, because sudden disconnects can damage data. See [My Device has a Filesystem Error](/troubleshooting/fsck-error).

## Next Steps

[Test your data drive's speed and health](/troubleshooting/drive-health)
