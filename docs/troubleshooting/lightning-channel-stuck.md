---
title: "My Lightning Channel is Stuck"
description: "Fix a MyNode Lightning channel that's stuck pending open, shows as inactive, is stuck closing, or was force-closed by a peer: what each state means and what to do."
tags:
- "Lightning channel"
- "force close"
- "pending channel"
- "MyNode"
---

# My Lightning Channel is Stuck

Lightning channels depend on Bitcoin transactions and on the node at the other end, so they sometimes take a while to change state. Most "stuck" channels are waiting on a confirmation, a timelock or an offline peer, and fix themselves. This page helps you work out which one, and what to do.

**Don't restore your Lightning wallet from your seed or channel backup to fix a stuck channel.** That closes every channel you have and doesn't speed up the stuck one.

## Find the Channel's State

Open the Lightning page from the Lightning tile on the MyNode home page.

- Under **Balances**, money in channels that are opening shows as **pending** next to the Channel Balance. Money in channels that are closing shows as **Closing Channels**.
- Under **Channels**, each open channel has a dot. **Green** means the channel is active. **Yellow** means it's inactive, usually because the peer is offline. Click **Show Details** to see more.

<center>
  <figure>
    <img src="/images/troubleshooting/lnd-channels.png" style="width: 700px" alt="Channels section of the MyNode Lightning page listing channels with local and remote balance bars. Most have a green dot, one has a yellow dot for an inactive channel, and one is expanded to show peer alias, Active True, capacity, local and remote capacity, commit fee and age">
  </figure>
</center>

[RTL](/lightning/rtl) and [Thunderhub](/lightning/thunderhub) show pending and closed channels in more detail. For the full details, open the [Linux terminal](/advanced/linux-terminal) and run:

```sh
sudo lncli --lnddir /mnt/hdd/mynode/lnd pendingchannels
```

## Stuck Opening

A new channel is pending until its funding transaction has a few confirmations, usually 3 to 6, which is about 30 to 60 minutes once it's in a block.

If it's been much longer:

1. **Find the funding transaction.** In `pendingchannels`, under `pending_open_channels`, the part of `channel_point` before the colon is the transaction ID. Look it up on your own [Mempool](/bitcoin/mempool) or [BTC RPC Explorer](/bitcoin/explorer).
2. **If it's unconfirmed with a low fee**, wait for fees to drop, or speed it up. If the transaction sends change back to your node, you can use child-pays-for-parent. See `lncli wallet bumpfee --help`.
3. **If it can't be found at all**, it may have dropped out of the network's mempools. Ask for help before doing anything else. Commands like `abandonchannel` can lose funds if used wrongly.

## Inactive Channel

A yellow dot means the channel is open but can't be used right now, almost always because the peer is offline. Your funds are safe in the channel.

- **Wait.** Most peers come back within hours or days.
- **Check your own node.** If all your channels are inactive, the problem is probably on your side. Check that LND is running and that your node can reach the network. See [My Device has a Lightning Network Error](/troubleshooting/lightning-network-error).
- **If the peer has been gone for weeks**, close the channel. A cooperative close isn't possible with an offline peer, so this is a force close, and your funds return after a timelock. See [When a Peer Is Offline](/lightning/closing-channels#when-a-peer-is-offline).

## Stuck Closing

A closing channel waits for its closing transaction to confirm. After a force close, the side that closed it also waits for a timelock, which can be up to two weeks.

See [Check on a Stuck Close](/lightning/closing-channels#check-on-a-stuck-close) for how to see how many blocks are left, and how to bump the fee if the closing transaction is stuck.

## Your Peer Force-Closed the Channel

A channel can close without you doing anything, because the peer closed it. Common reasons:

- Your node was offline for a long time.
- A payment through the channel didn't resolve in time.
- The two nodes disagreed about fees.
- The peer restored its node from a backup.

If the peer force-closed, your side of the balance usually comes back to your on-chain Lightning wallet quickly, without the long timelock. The timelock applies to the side that closed the channel. Payments that were in flight when it closed are settled separately and can take longer.

To avoid force closes, keep your node online and choose reliable peers. See [Pick a Peer](/lightning/opening-channels#step-2-pick-a-peer).

## Next Steps

[Closing Lightning channels](/lightning/closing-channels)

[Back up your Lightning node](/lightning/backups)
