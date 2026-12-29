---
title: "My Device is not Booting"
description: "Fix a MyNode device that won't boot or whose web page won't load. Check the power, network, screen and data drive, then re-flash the SD card or USB boot drive."
tags:
- "boot failure"
- "MyNode"
- "troubleshooting"
- "hardware"
---

# My Device is not Booting

If your MyNode's web page doesn't load, the device may not be starting, or it may be running but unreachable. These steps help you tell which.

If the web page does load but shows an error, the device is booting. Go to the page for that message instead:

| Message | See |
|---|---|
| **Starting...** with a Bitcoin error | [My Device has a Bitcoin Error](/troubleshooting/bitcoin-error) |
| **Looking for Drive** | [My Device cannot Find the Drive](/troubleshooting/drive-not-found) |
| **Drive Error** | [My Device has a Drive Error](/troubleshooting/drive-readonly-error) |
| **OS Drive Error** | [My Device has an SD Card Error](/troubleshooting/sd-card-readonly-error) |

**Repairing Drive** isn't an error. MyNode is checking the data drive, which can take several hours. Don't unplug it.

## Step 1: Check the Power

1. Look for lights on the device and on its Ethernet port.
2. If there are none, check that the power cable is firmly connected at both ends, and try a different outlet.
3. If the device is on but unresponsive, unplug it, wait 10 seconds, and plug it back in. Only do this if you can't shut it down normally, since cutting the power can damage data.

If there are still no lights after a minute, the power supply or the device has probably failed. On a Raspberry Pi, use a power supply made for your model, since a phone charger often isn't strong enough.

## Step 2: Find it on Your Network

Give the device 10 minutes to start. Then:

1. Open `http://mynode.local` in a browser on the same network.
2. If that doesn't work, find the device's IP address and open that instead. Your router may have given it a new one. See [Find your Device's IP Address](/advanced/find-device-ip).
3. If you can't find it, use an Ethernet cable instead of Wi-Fi, and try a different cable and router port.

If the device has an IP address but the web page doesn't load, try [connecting over SSH](/advanced/ssh). If that works, the device is booting, and an interrupted upgrade is one possible cause. See [My Device did not Upgrade Properly](/troubleshooting/device-did-not-upgrade).

## Step 3: Connect a Monitor and Keyboard

A screen shows you where the startup stops. Connect a monitor and keyboard, then restart the device.

- **Nothing on the screen:** check the power supply and boot drive. On a mini PC, check in the BIOS that it's set to start from the MyNode USB drive.
- **Error messages, or it stops partway:** the boot drive may be corrupted. Continue to Step 4.
- **A login prompt:** the device is booting. Log in as `admin` with your MyNode password, and run `hostname -I` to see its IP address. If nothing is shown, it isn't connected to your network.

## Step 4: Unplug the Data Drive

A failing data drive, or one that draws too much power, can stop a device from starting. Shut the device down or disconnect its power, unplug the data drive if it's external, and start it again.

If MyNode now loads and says **Looking for Drive**, the problem is the drive, its cable or its power. See [My Device cannot Find the Drive](/troubleshooting/drive-not-found).

## Step 5: Re-flash the Boot Drive

If the device has power but won't start, write a fresh copy of MyNode to the boot drive. That's the SD card on a Raspberry Pi, or the USB thumb drive on a mini PC. SD cards and thumb drives wear out, so use a new one if you have it.

The blockchain, your Lightning node and your app data are on the data drive, so they aren't erased. Be careful to flash the boot drive and not the data drive.

See [Upgrading by Re-flashing](/device/upgrading-device#upgrading-by-re-flashing-your-sd-card-or-os-drive). Afterwards, log in with the default password, `bolt`, and set a new one.

## Step 6: Replace the Hardware

If it still doesn't boot, replace one part at a time:

1. **The power supply**, if there are no lights or the device turns off by itself.
2. **The SD card or USB thumb drive**, if it has power but doesn't start.
3. **The device**, if neither helps.

You can move your data drive to a new device and keep your data. See [Backing Up and Moving Your Node](/device/backup-and-migrate).

## Next Steps

[Choose replacement hardware](/device/choosing-hardware)
