---
title: "My Device is stuck at Formatting Drive"
description: "Fix MyNode when it's stuck on Drive Formatting during setup or keeps asking to format the drive. Check the connections, power, USB enclosure and the drive."
tags:
- "formatting drive"
- "storage setup"
- "MyNode"
- "troubleshooting"
---

# My Device is stuck at Formatting Drive

When you set up a new data drive, MyNode formats it before anything else. This usually takes a few minutes or less.

<center>
  <figure>
    <img src="/images/troubleshooting/drive-formatting.png" style="width: 400px" alt="MyNode Drive Formatting screen reading MyNode is preparing the drive for use">
  </figure>
</center>

If this screen doesn't change after 15 minutes, or you keep returning to **Drive Found**, MyNode can't write to the drive properly. The cause is usually the connection, the enclosure or the drive itself.

These steps are for a new or empty drive. **If the drive already has your node's data, don't format it.** See [My Device cannot Find the Drive](/troubleshooting/drive-not-found).

## Step 1: Restart and Try Again

Reboot the device. If you can't reach the web page, disconnect the power, wait 10 seconds and reconnect it. When **Drive Found** appears, click **Format Drive** again.

## Step 2: Check the Connections

Shut down the device and reconnect the drive firmly at both ends. If it's in an enclosure or adapter, reseat the drive there too, since that connection often comes loose. Then try a different USB port and cable.

## Step 3: Check the Power

On a Raspberry Pi, use the official power supply for your model. A hard drive may need more power than the Pi can provide, so connect it through a [powered USB hub](https://amzn.to/3idx5bn) or use an SSD instead.

## Step 4: Replace the Enclosure

Some USB enclosures and adapters are unreliable with Linux. As a test, plug the drive into a black USB 2 port. If it formats there, the enclosure probably has a problem with USB 3, so replace it. This [UGREEN enclosure](https://amzn.to/3b2gowf) has worked well for MyNode users.

## Step 5: Try the Drive on a Computer

Connect the drive to another computer and format it there. If that fails too, the drive is faulty or write-protected, and needs to be replaced. If it works, connect it to your MyNode again. MyNode formats it once more for its own use.

## Next Steps

[Set up your node](/intro/getting-started)
