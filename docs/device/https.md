---
title: "Using HTTPS"
description: "Switch the MyNode web interface to HTTPS, get past the browser warning, install your node's certificate authority so the warning goes away, and turn on Force HTTPS."
tags:
- "HTTPS"
- "certificate"
- "MyNode security"
- "MyNode"
---

# Using HTTPS

<p class="mn-availability">Community Edition and Premium</p>

When you open your MyNode at `http://`, the connection isn't encrypted. Anyone on your network could read the pages you load and the password you type. HTTPS encrypts that traffic. This guide covers switching to HTTPS, the browser warning you'll see, and how to make the warning go away for good.

## Switch to HTTPS

While you're using HTTP, the MyNode home page shows a warning. Click **Use HTTPS**.

<center>
  <figure>
    <img src="/images/https/https-banner.png" style="width: 600px" alt="Warning on the MyNode home page reading You are not using HTTPS, explaining that the page was loaded over an unencrypted connection, with Learn More, Use HTTPS and Dismiss buttons">
  </figure>
</center>

You can also type the address with `https://` yourself, such as `https://mynode.local` or `https://192.168.1.100`. **Learn More** opens MyNode's own Using HTTPS page, which has the same steps as this guide.

## The Browser Warning

The first time you connect over HTTPS, your browser says the connection isn't private:

- Chrome: "Your connection is not private"
- Firefox: "Warning: Potential Security Risk Ahead"
- Safari: "This Connection Is Not Private"

This is expected. Websites get their certificates from an authority that checks they own a public domain name. Your MyNode is on your own network with no public domain name, so it acts as its own certificate authority. Your browser doesn't know that authority yet, so it warns you. **The connection is still encrypted.** The warning is about identity, not encryption.

### Continue Past the Warning

| Browser | What to click |
|---|---|
| Chrome, Edge and Brave | **Advanced**, then **Proceed to ... (unsafe)** |
| Firefox | **Advanced**, then **Accept the Risk and Continue** |
| Safari | **Show Details**, then **visit this website**, and confirm |
| iPhone and Android | The advanced or details option on the warning page, then continue to the site |

You need to do this once per browser and device, and again whenever your node renews its certificate. That happens about every two years, and whenever your node's IP address changes.

If the warning has no option to continue, your browser remembers an earlier certificate for that address and won't accept a new one. Open your node by its IP address instead, or install the certificate authority as described below.

## Make the Warning Go Away

Install your MyNode's certificate authority on each computer and phone you use. Your browser then trusts your node's HTTPS pages, with a padlock and no warning. You only do this once per device. When your node renews its certificate, the new one is trusted automatically.

### 1. Download It

Log in to MyNode, open the **Settings** page, and click **Download** under **HTTPS Certificates**, in the Advanced section. The download is only offered once you're logged in. You can also download it from the Using HTTPS page.

The certificate authority is created once your data drive is set up. Until then, MyNode uses a temporary certificate that you shouldn't install.

### 2. Check It's Yours

The settings page shows the certificate's **Name** and **SHA-256** fingerprint. After you install it, your system shows the same details, so you can check they match. If you have more than one MyNode, the name tells them apart.

Only install a certificate authority you downloaded from your own MyNode.

### 3. Install It

| System | How to install |
|---|---|
| **macOS** | Open the downloaded file to add it to Keychain Access. Double-click the certificate, open **Trust**, and set **When using this certificate** to **Always Trust** |
| **Windows** | Open the file, click **Install Certificate**, choose **Current User**, and place it in **Trusted Root Certification Authorities** |
| **iPhone and iPad** | Open the file in Safari and allow the profile download. Install it in Settings under **Profile Downloaded**. Then turn it on in **Settings > General > About > Certificate Trust Settings**. It isn't trusted until this last step |
| **Android** | Open **Settings > Security > Encryption & credentials > Install a certificate > CA certificate**. Menu names vary by phone |
| **Firefox**, on any system | Open **Settings > Privacy & Security > View Certificates > Authorities > Import**, and tick **Trust this CA to identify websites** |

**On Linux**, copy the file into the system's certificate folder and refresh it. On Debian and Ubuntu:

```bash
sudo cp mynode_ca.crt /usr/local/share/ca-certificates/ && sudo update-ca-certificates
```

On Fedora:

```bash
sudo cp mynode_ca.crt /etc/pki/ca-trust/source/anchors/ && sudo update-ca-trust
```

Some Linux browsers keep their own list. If Chrome still warns, import the file as a trusted authority under **Settings > Privacy and security > Security > Manage certificates**.

### Is This Safe?

Your MyNode's certificate authority is created on your node and is unique to it. It can only vouch for local network names and addresses, so it can't be used to impersonate other websites.

## Turn On Force HTTPS

Once HTTPS works, make it permanent. On the Settings page, turn on **Force HTTPS** and save. Your node then redirects every HTTP request to HTTPS, so your password is never sent unencrypted. You may need to log in again afterwards.

<center>
  <figure>
    <img src="/images/https/settings-force-https.png" style="width: 700px" alt="Force HTTPS setting explaining that it makes the MyNode web interface use only HTTPS, and that you may be logged out and need to log in again, with a switch to turn it on">
  </figure>
</center>

With Force HTTPS on, MyNode's Using HTTPS page is still reachable over HTTP, so you can read the steps before you log in. You can turn Force HTTPS off again on the Settings page.

## Regenerating and Reinstalling

- **Regenerate**, under HTTPS Certificates on the Settings page, issues a new certificate from the same authority. Devices that trust your authority keep trusting your node, with nothing to reinstall.
- **Re-flashing your boot drive** keeps the certificate authority, because it's stored on the data drive.
- **Formatting the data drive or setting up a new node** creates a new certificate authority. Remove the old one from your devices and install the new one. Until you do, your browser warns again, and for up to an hour it may refuse to open your node by name. The IP address always works.

## Next Steps

[My web browser shows an error](/troubleshooting/https-error)

[Change your password](/device/changing-password)
