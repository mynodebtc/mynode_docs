---
title: "My Device has a Drive Error"
description: "Fix the MyNode Drive Error screen, shown when the data drive becomes read-only. Reboot, run a full filesystem check, then check the cable, enclosure and drive."
tags:
- "drive error"
- "storage"
- "MyNode"
- "troubleshooting"
---

# My Device has a Drive Error

If your data drive becomes read-only, MyNode can't save anything to it and shows this screen:

<center>
  <figure>
    <img src="/images/troubleshooting/drive-readonly.png" style="width: 500px" alt="MyNode Drive Error screen reading The external drive filesystem is read only. Try rebooting the device">
  </figure>
</center>

Linux switches a drive to read-only when it finds a problem, to protect the data on it. The cause is usually a filesystem error, a poor USB connection or a failing drive.

## Step 1: Reboot

Reboot from the **Settings** link at the bottom of the page. MyNode checks the drive as it starts, and repairs most problems. If you see **Repairing Drive**, let it finish. This can take several hours.

If the error doesn't come back, you may not need to do anything else. Keep an eye on the **Data Drive** check on the Status page.

## Step 2: Run a Full Filesystem Check

The check at startup can skip a drive that looks clean. To check everything, go to the **Data Drive** section of the Settings page and click **Run Full Check**. Your device reboots, and shows the results on the home page when it's done.

<center>
  <figure>
    <img src="/images/troubleshooting/drive-check-settings.png" style="width: 700px" alt="Data Drive settings with a switch for Automatically Check Data Drive, and Full Data Drive Filesystem Check with a Run Full Check button">
  </figure>
</center>

See [My Device has a Filesystem Error](/troubleshooting/fsck-error) for what the results mean.

## Step 3: Check the Cable, Enclosure and Power

If the error comes back, the connection to the drive may be unreliable.

- Try a different cable and USB port.
- Replace the USB enclosure or adapter. This [UGREEN enclosure](https://amzn.to/3b2gowf) has worked well for MyNode users.
- On a Raspberry Pi, use the official power supply. See [My Device has a Voltage Error](/troubleshooting/voltage-error).

MyNode may also show this warning on the home page when it sees repeated read or write problems:

<center>
  <figure>
    <img src="/images/troubleshooting/usb-error.png" style="width: 700px" alt="USB Error Detected warning on the MyNode home page saying the USB to SATA adapter may be having issues or it may be a bad USB cable, with an OK button">
  </figure>
</center>

## Step 4: Test the Drive

Run the health test in the Data Drive section of the Settings page. If the drive is failing, back up your Lightning node and replace the drive soon. See [My Data Drive is Slow or Failing](/troubleshooting/drive-health).

## Make the Drive Writable for Now

**Remount Data Drive** on the Settings page tries to make the drive writable again without a reboot. It doesn't repair anything, so the error is likely to come back. It's useful if you need the drive to work briefly, such as to make a backup.

<center>
  <figure>
    <img src="/images/troubleshooting/drive-remount-setting.png" style="width: 700px" alt="Remount Data Drive setting, which attempts to remount the data drive as read/write if it is read-only, with a Remount Drive button">
  </figure>
</center>

## Last Resort: Format the Drive

If the drive is healthy but its data can't be repaired, you can format it and start over.

**This erases everything on the drive**, including the blockchain, your Lightning wallet and channels, and all app data. Make sure you have your Lightning seed phrase and channel backup first. See [Backing Up a Lightning Node](/lightning/backups).

1. In the Data Drive section of the Settings page, click **Format Drive** and enter your password. Your device reboots.
2. When **Drive Found** appears, click **Format Drive** to confirm.
3. Let Bitcoin sync again from the beginning.
4. [Restore your Lightning wallet](/lightning/restore).

## Next Steps

[Test your data drive's speed and health](/troubleshooting/drive-health)
