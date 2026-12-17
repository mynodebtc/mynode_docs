---
title: "My Web Browser shows an Error"
description: "Fix the Your connection is not private warning when opening the MyNode web interface over HTTPS: why it appears, how to continue safely, and how to stop it for good."
tags:
- "HTTPS"
- "browser error"
- "MyNode"
- "troubleshooting"
---

# My Web Browser shows an Error

If your browser shows a warning like "Your connection is not private" when you open your MyNode over HTTPS, nothing is broken. Your node uses its own certificate, which your browser doesn't know yet. The connection is still encrypted.

For the full picture, including how to make the warning go away for good, see [Using HTTPS](/device/https).

## "Your connection is not private"

You may see an error like this, and it may look like the MyNode interface can't load.

<center>
  <figure>
    <img src="/images/troubleshooting/https_error_2.png" alt="Chrome warning page reading Your connection is not private with the error NET::ERR_CERT_AUTHORITY_INVALID, and the Advanced button highlighted">
  </figure>
</center>

Click **Advanced** to show more options.

<center>
  <figure>
    <img src="/images/troubleshooting/https_error_3.png" alt="Chrome warning page with the advanced details open, explaining the certificate is not trusted, and a Proceed to 192.168.86.204 (unsafe) link highlighted">
  </figure>
</center>

Then click the link to proceed. Even though it says unsafe, the connection between your browser and your node is encrypted. Other browsers have similar options. See [Continue Past the Warning](/device/https#continue-past-the-warning).

## There's No Option to Continue

Your browser remembers an earlier certificate for that address, for example from before your node renewed its certificate or before you set up a new node, and refuses the new one. Open your node by its IP address instead. See [Finding Your Device's IP Address](/advanced/find-device-ip).

To fix it for good, install your node's certificate authority. See [Make the Warning Go Away](/device/https#make-the-warning-go-away).

## "Not Secure" in the Address Bar

After you continue past the warning, your browser may still show "Not secure" next to the address.

<center>
  <figure>
    <img src="/images/troubleshooting/https_error_1.png" alt="Chrome address bar showing a Not Secure warning next to the node's IP address">
  </figure>
</center>

This has the same cause. Once you install your node's certificate authority, the browser shows a padlock instead. See [Using HTTPS](/device/https).

## The Page Won't Load at All

- Check you're using the right address, such as `https://mynode.local` or your node's IP address.
- If your node's clock is wrong, HTTPS can fail. Check the **Clock** item under **Health** on the Status page.
- If you just turned on **Force HTTPS**, log in again over `https://`.

## Next Steps

[Set up HTTPS](/device/https)
