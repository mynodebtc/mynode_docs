---
title: "My Data Drive is Slow or Failing"
description: "Check your MyNode data drive's health: read the Status page health checks, run the disk benchmark and SMART test, understand the results, and know when to replace the drive."
tags:
- "SSD health"
- "SMART test"
- "disk benchmark"
- "MyNode"
---

# My Data Drive is Slow or Failing

Your data drive holds the blockchain and all your apps' data, and it's written to constantly. If your node is unusually slow, shows drive errors, or keeps restarting apps, check the drive. MyNode has built-in tools for this.

## Signs of a Drive Problem

- The initial sync or the Electrum Server's indexing is much slower than expected.
- MyNode reports a [filesystem error](/troubleshooting/fsck-error) or a [read-only drive](/troubleshooting/drive-readonly-error).
- The **Data Drive** check on the Status page shows a warning or error.
- Apps crash or restart for no clear reason.

On a Raspberry Pi, a weak power supply can cause the same symptoms. Rule it out first. See [My Device has a Voltage Error](/troubleshooting/voltage-error).

## Check the Status Page

Open the **Status** page from the link at the bottom of any MyNode page. The **Health** section runs a set of checks, including one for the data drive.

<center>
  <figure>
    <img src="/images/troubleshooting/status-health.png" style="width: 700px" alt="Health section of the MyNode Status page with a summary of 1 warning across 13 checks, and a list of checks including MyNode Upgrade, Kernel Security, Services, Temperature, Memory, Data Drive at 61% used, OS Drive, Operating System and Tor, each with a colored dot">
  </figure>
</center>

The **Data Drive** check can show:

| Result | Meaning |
|---|---|
| **The filesystem check at startup found a problem** | The automatic check found errors. See [My Device has a Filesystem Error](/troubleshooting/fsck-error) |
| **Several read/write errors were detected** | The USB adapter or cable may be failing. Try a different cable, port or enclosure |
| **90% full** or more | The drive is filling up. See [My Drive is running out of Space](/troubleshooting/drive-full) |
| **Percentage used** | No problems found |

The **Memory** check is also worth a look. If your device is short of memory, it swaps to the data drive, which makes everything slow even on a healthy drive.

## Test the Drive

The **Data Drive** section of the Settings page has two tests. Neither one changes your data, and MyNode keeps running while they run.

<center>
  <figure>
    <img src="/images/hardware/data-drive-settings.png" style="width: 600px" alt="Data Drive section of the MyNode Settings page with buttons to Run Disk Benchmark, Run SMART Short Test, toggle automatic checks, run a full filesystem check, remount the drive, enable the UAS USB driver, open the Clone Tool and format the drive">
  </figure>
</center>

### Benchmark Data Drive

Click **Run Disk Benchmark** to measure how fast the drive reads. You'll see two results:

- **Timing cached reads** measures your device's memory, not the drive. You can ignore it.
- **Timing buffered disk reads** is the drive's read speed. This is the one that matters.

As a rough guide:

| Buffered disk reads | What it suggests |
|---|---|
| Several hundred MB/sec or more | A healthy SSD |
| Around 100 to 200 MB/sec | A hard drive, or an SSD held back by its USB enclosure |
| Under about 50 MB/sec | A USB 2 port or cable, a poor enclosure, or a failing drive |

On a Raspberry Pi, make sure the drive is in a blue USB 3 port. Results vary between runs, so run it two or three times.

### Data Drive Health Test

Click **Run SMART Short Test** to ask the drive to test itself. It takes about two minutes. MyNode then summarizes the result:

| Result | What to do |
|---|---|
| **The drive passed the SMART short test** | The drive is healthy. Look elsewhere for the problem |
| **A self-test could not be completed, but it reports its health as PASSED** | Probably fine. Some drives can't run the test over USB |
| **SMART data could not be read from this drive** | Some USB adapters don't pass SMART data through. This doesn't mean the drive is bad |
| **The SMART short test reported a problem** | Back up your data, and plan to replace the drive soon |
| **The drive reports that it is failing** | Back up your data and replace the drive now |

The full SMART data is shown below the summary, if you want to look closer.

## Other Data Drive Tools

- **Automatically Check Data Drive** checks the filesystem for errors every time the device starts. It's on by default. Leave it on.
- **Full Data Drive Filesystem Check** reboots the device and checks the whole drive, repairing errors it finds. It usually takes a few minutes, but can take a couple of hours on a damaged drive. The results show on the home page and under **Last Results**.
- **Remount Data Drive** tries to make a read-only drive writable again. See [My Device has a Drive Error](/troubleshooting/drive-readonly-error).
- **Enable UAS USB Driver** changes how a Raspberry Pi 4 talks to USB drives. It can help or hurt, depending on the enclosure. Saving it reboots the device.

## Replacing a Failing Drive

If the tests point to a failing drive, replace it before it stops working:

1. Back up your Lightning seed phrase and channel backup. See [Backing Up a Lightning Node](/lightning/backups).
2. Copy your data to a new drive with the [Clone Tool](/advanced/clone-tool), while the old drive still works.
3. If the old drive is too damaged to clone, set up the new drive from scratch and restore Lightning from your backup. See [Backing Up and Moving Your Node](/device/backup-and-migrate).

For advice on choosing a replacement, see [Choosing Hardware for MyNode](/device/choosing-hardware).

## Next Steps

[Back up and move your node](/device/backup-and-migrate)
