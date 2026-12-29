---
title: "My Device did not Upgrade Properly"
description: "Fix a MyNode upgrade that failed or stopped partway. Retry it from Settings or the command line, read the upgrade log, reinstall an app or re-flash."
tags:
- "upgrade failure"
- "MyNode"
- "troubleshooting"
- "maintenance"
---

# My Device did not Upgrade Properly

An upgrade can stop partway if a download fails or a server is unavailable. Some parts are then new and others are old. Running the upgrade again usually fixes it.

Signs of an incomplete upgrade:

- The Settings page says **It appears a recent upgrade may not have fully completed** (Premium only).
- MyNode still shows the old version.
- An app stopped working, or kept its old version, after the upgrade.

<center>
  <figure>
    <img src="/images/troubleshooting/upgrade-incomplete.png" style="width: 700px" alt="Version section of the MyNode Settings page with a Retry Upgrade button, Upgrade Logs and Change Log links, and the message It appears a recent upgrade may not have fully completed">
  </figure>
</center>

After an upgrade, wait before you change anything. Docker apps, such as BTCPay Server and Mempool, continue installing after the reboot and can take an hour or more on a slower device.

## Retry the Upgrade

<p class="mn-availability">Premium</p>

1. Open the **Settings** page. The version section is at the top.
2. Click **Retry Upgrade**. If you see **Upgrade** instead, click that.
3. Wait for the upgrade to finish and the device to reboot.

If there's no retry button but something is still wrong, go to the **Developer** section and click **Install Latest Version**. This installs the current release again.

If it fails again, wait a few hours in case a server is down. With automatic updates turned on, MyNode also retries failed upgrades by itself.

## Retry from the Command Line

<p class="mn-availability">Community Edition and Premium</p>

Use this if the web page doesn't load, or on Community Edition.

1. Connect to your device [over SSH](/advanced/ssh).
2. Run the upgrade, and stay connected until it finishes:

   ```bash
   sudo /usr/bin/mynode_upgrade.sh
   ```

3. Reboot:

   ```bash
   sudo mynode-reboot
   ```

If the last lines of the output say the post upgrade script failed, look further up for the first error.

## Reinstall One App

If MyNode is up to date and only one app has a problem, reinstall that app. Click **Reinstall** on the **Manage Applications** page, which you can open from the Settings page. Your device reboots, and the app's data is normally kept. See [My App won't Start](/troubleshooting/app-wont-start).

## Check the Upgrade Log

In the version section of the Settings page, click **Upgrade Logs**. Click **Show** to read a log, or **Download** to save it. **Latest Upgrade** is the most recent one.

- **Download or connection errors:** check your internet connection, then retry.
- **Errors while updating Tor:** the Tor package can't be downloaded in some locations. Turn off **Upgrade Tor** on the Settings page, then retry.
- **No space left on device:** the OS drive is full. See [My Device has SD Card Full Warning](/troubleshooting/sd-card-full-error).

If you [contact support](https://mynodebtc.com/support), include the latest upgrade log.

## Re-flash the Boot Drive

<p class="mn-availability">Community Edition and Premium</p>

If upgrades keep failing, write a fresh copy of the latest MyNode to your SD card or USB thumb drive. This also fixes a corrupted boot drive. Your Bitcoin, Lightning and app data stays on the data drive, but some apps may need to be reinstalled, and your password is reset to `bolt`.

See [Upgrading by Re-flashing](/device/upgrading-device#upgrading-by-re-flashing-your-sd-card-or-os-drive).

## Next Steps

[See all the ways to upgrade MyNode](/device/upgrading-device)
