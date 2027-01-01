---
title: "My Device has a Filesystem Error"
description: "Understand the MyNode filesystem error warning. Read the fsck result code, run a full data drive check, and find out why the error keeps coming back."
tags:
- "filesystem error"
- "disk repair"
- "MyNode"
- "troubleshooting"
---

# My Device has a Filesystem Error

MyNode checks the data drive for errors every time it starts, and repairs what it can. If it finds a problem, the home page shows a warning with the results:

<center>
  <figure>
    <img src="/images/troubleshooting/fsck-warning.png" style="width: 700px" alt="Warning on the MyNode home page saying there may be an error with the filesystem on your drive, with the check results ending in Code: 1, and an OK button">
  </figure>
</center>

The warning often means the problem is already fixed. If you've only seen it once, especially after a power cut, click **OK** and carry on.

## Read the Result

The **Code** at the end of the results tells you what happened:

| Code | Meaning | What to do |
|---|---|---|
| **1** | Errors were found and repaired | Click **OK**. Nothing else is needed unless it comes back |
| **2** or **3** | Errors were repaired, and a reboot is needed | Reboot your device |
| **4** or higher | Some errors weren't repaired, or the check couldn't finish | Run a full check |

## Run a Full Check

1. Open the **Settings** page and find the **Data Drive** section.
2. Next to **Full Data Drive Filesystem Check**, click **Run Full Check**. Your device reboots.
3. Wait while it shows **Repairing Drive**. It usually takes a few minutes, but can take a couple of hours on a damaged drive.
4. Read the results on the home page. You can see them again later under **Last Results**.

<center>
  <figure>
    <img src="/images/troubleshooting/drive-check-settings.png" style="width: 700px" alt="Data Drive settings with a switch for Automatically Check Data Drive, and Full Data Drive Filesystem Check with Last Results and a Run Full Check button">
  </figure>
</center>

Leave **Automatically Check Data Drive** turned on, so MyNode keeps finding problems early.

## If the Warning Keeps Coming Back

Something is damaging the drive's data. Check these, most likely first:

- **Power cuts:** always shut down from the Settings page instead of unplugging the device. If you lose power often, a battery backup (UPS) helps.
- **The USB enclosure or cable:** try different ones. This [UGREEN enclosure](https://amzn.to/3b2gowf) has worked well for MyNode users.
- **A weak power supply:** see [My Device has a Voltage Error](/troubleshooting/voltage-error).
- **A failing drive:** run the drive's health test. See [My Data Drive is Slow or Failing](/troubleshooting/drive-health).

## If Bitcoin Stops Working

A repair fixes the filesystem, but can't recover data that was already lost. If Bitcoin doesn't start afterwards, see [My Device has a Bitcoin Error](/troubleshooting/bitcoin-error).

If the drive is healthy but errors remain after a full check, formatting it is the last resort. This erases all your data, so read [Format the Drive](/troubleshooting/drive-readonly-error#last-resort-format-the-drive) first.

## Next Steps

[Test your data drive's speed and health](/troubleshooting/drive-health)
