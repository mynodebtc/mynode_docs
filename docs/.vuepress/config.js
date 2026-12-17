const path = require('path')
const matter = require('gray-matter')

// gray-matter (VuePress's frontmatter parser) eval()s any frontmatter fenced
// as `---js` / `---javascript` on the build machine. Pages here use YAML only;
// replacing the shared engine makes such a page fail the build instead of
// running. scripts/check-markdown.js rejects these fences before the build too.
matter.engines.javascript = {
  parse () { throw new Error('JavaScript frontmatter is disabled (see docs/.vuepress/config.js)') },
  stringify () { throw new Error('JavaScript frontmatter is disabled') },
}

const siteUrl = 'https://docs.mynodebtc.com'
const defaultSocialImage = '/images/og-image-docs.png'

module.exports = {
  title: "MyNode Knowledge Base",
  description: "Helpful guides and documentation for using MyNode and getting the most out of all it has to offer!",
  base: "/",
  // `fsevents` (chokidar's native macOS watcher) isn't installed for this
  // Node/arch combo — it's an old native module with no build for newer
  // Node on Apple Silicon. Without it, webpack's file watcher (watchpack,
  // which watches per-directory with `atomic: false`) can lose track of
  // a file after a few edits, especially if the editor saves atomically
  // (write-temp-then-rename), leaving `yarn docs:dev` showing stale/blank
  // content until it's restarted. `poll` forces polling instead, which
  // just re-stats files on an interval — slower to notice a change (up to
  // ~1s) but immune to missed/misordered native fs events.
  //
  // This also excludes .vuepress/dist from the watcher, since running
  // `yarn docs:build` while `yarn docs:dev` is running would otherwise
  // flood it with the build's writes.
  //
  // Note: this key replaces (does not merge with) VuePress's default
  // devServer.watchOptions, so the `ignored` fn below also reimplements
  // the default node_modules exclusion — and its carve-out for VuePress's
  // own temp dir, which lives under node_modules and must stay watched
  // for HMR of generated routes/theme files to keep working.
  devServer: {
    watchOptions: {
      poll: 1000,
      ignored: [
        (testPath) => {
          if (testPath.includes(path.join('node_modules', '@vuepress', '.temp'))) {
            return false
          }
          if (testPath.includes(path.join('.vuepress', 'dist'))) {
            return true
          }
          return /node_modules/.test(testPath)
        }
      ]
    }
  },
  head: [
    // The two inline <script>s below (theme snippet and gtag config) are
    // allowed by sha256 hash in the site's Content-Security-Policy, which is
    // set on the nginx proxy outside this repo. Changing a single character of
    // either one gets it blocked in production until the hash is updated there.
    // Must be first — sets data-theme before any CSS renders to prevent flash.
    ['script', {}, `(function(){var t=localStorage.getItem('mn-theme');if(t==='light')document.documentElement.setAttribute('data-theme','light');})()`],
    ['meta', { name: 'theme-color', content: '#F08E20' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&display=swap' }],
    ['link', { rel : 'stylesheet', href: '/css/mynode.css' }],
    ['script',{async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-871EBBS9WR'},],
    ['script',{},["window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'G-871EBBS9WR');",],],
  ],
  themeConfig: {
    // Shown in the navbar next to the logo; kept shorter than `title` above
    // (used for <title>/og:site_name) since the logo already conveys "MyNode".
    // See .vuepress/theme/components/Navbar.vue.
    navbarTitle: "Knowledge Base",
    domain: siteUrl,
    repo: 'mynodebtc/mynode_docs',
    repoLabel: 'Contribute',
    editLinks: true,
    editLinkText: 'Help us improve this page!',
    docsDir: 'docs',
    lastUpdated: false,
    sidebarDepth: 0,
    nav: [
      { text: "Back to MyNode", link: "https://www.mynodebtc.com/"},
      { text: "Order Now", link: "https://www.mynodebtc.com/order_now"}
    ],
    logo: "/images/logo.png",
    sidebar: [
      {
        title: "Getting Started",
        children: [
          ["/intro/introduction", 'Introduction'],
          ["/intro/getting-started", 'Getting Started'],
          ["/videos/guides", 'Video Guides'],
          ["/community/guides", 'Community Guides'],
        ]
      },
      {
        title: "Device",
        children: [
          "/device/choosing-hardware",
          ["/device/changing-password", 'Changing your Password'],
          ["/device/forgot-password", 'Forgot your Password'],
          ["/device/upgrading-device", 'Upgrading your Device'],
          "/device/backup-and-migrate",
          "/device/https",
          "/device/connect-wifi",
        ]
      },
      {
        title: "Bitcoin",
        children: [
          "/bitcoin/overview",
          "/bitcoin/bitcoin-status",
          "/bitcoin/manage",
          {
            title: "Connecting Wallets",
            children: [
              "/wallets/why-use-your-own-node",
              "/wallets/choosing-a-wallet",
              "/wallets/sparrow",
            ]
          },
          {
            title: "Bitcoin Apps",
            children: [
              "/electrum/electrum",
              "/bitcoin/explorer",
              "/bitcoin/mempool",
              "/btcpay-server/setup.md",
              "/coinjoin/joinmarket",
              //"/multisig/caravan", // Not ready
              "/multisig/specter",
            ]
          },
          {
            title: "Mining",
            children: [
              "/mining/solo-mining",
              "/mining/public-pool",
              "/mining/datum",
            ]
          },
          {
            title: "Advanced",
            children: [
              "/bitcoin/using-existing-bitcoin-data",
              "/bitcoin/troubleshoot",
            ]
          }
        ]
      },
      {
        title: "Lightning",
        children: [
          "/lightning/create",
          "/lightning/restore",
          {
            title: "Lightning Guides",
            children: [
              "/lightning/basics",
              "/lightning/opening-channels",
              "/lightning/inbound-liquidity",
              "/lightning/payments",
              "/lightning/closing-channels",
              "/lightning/backups",
              "/lightning/watchtowers",
              "/lightning/routing",
              "/lightning/glossary",
            ]
          },
          {
            title: "Connecting Wallets",
            children: [
              "/lightning/pairing-wallets",
              "/lightning/zeus",
              "/lightning/zap",
            ]
          },
          {
            title: "Lightning Apps",
            children: [
              '/lightning/alby',
              '/lightning/bluewallet',
              '/lightning/rtl',
              '/lightning/lightning-terminal',
              '/lightning/lnbits',
              '/lightning/thunderhub',
            ]
          },
          {
            title: "Advanced",
            children: [
              "/lightning/lnd-alias",
            ]
          }
        ]
      },
      {
        title: "Networking",
        children: [
          "/networking/tor",
          "/advanced/find-device-ip",
          {
            title: "Firewall",
            children: [
              "/networking/reachable-from-internet",
              "/networking/allowed-host-names",
            ]
          },
          {
            title: "Remote Access via Tor",
            children: [
              "/tor/setup",
              "/tor/web-gui",
              "/tor/electrum",
              ["/tor/zeus", 'Zeus Wallet via Tor'],
            ]
          },
          {
            title: "Remote Access via VPN",
            children: [
              "/vpn/setup",
            ]
          },
          {
            title: "Remote Access via Tailscale",
            children: [
              "/networking/tailscale",
            ]
          },
        ]
      },
      {
        title: "Premium+",
        children: [
            "/premium_plus/premium_plus",
            "/premium_plus/connect",
        ]
      },
      {
        title: "Advanced",
        children: [
          "/advanced/flash-os-drive",
          "/advanced/linux-terminal",
          "/advanced/customize-config",
          "/advanced/clone-tool",
          "/advanced/custom-app-versions",
          "/advanced/verify-restore-bluewallet.md",
          "/advanced/netdata",
          "/advanced/ssh",
          "/advanced/install-pc-server",
          "/advanced/install-virtual-box",
          "/advanced/upgrade-to-beta"
        ]
      },
      {
        title: "Troubleshooting",
        children: [
          "/troubleshooting/device-not-booting",
          "/troubleshooting/device-did-not-upgrade",
          "/troubleshooting/https-error",
          "/troubleshooting/stuck-formatting",
          "/troubleshooting/stuck-copying-files",
          "/troubleshooting/drive-not-found",
          "/troubleshooting/app-wont-start",
          "/device/reset-reinstall-format",
          "/troubleshooting/bitcoin-error",
          "/troubleshooting/bitcoin-sync-slow",
          "/troubleshooting/lightning-network-error",
          "/troubleshooting/lightning-channel-stuck",
          "/troubleshooting/electrum-connection-error",
          "/troubleshooting/electrum-stuck-indexing",
          "/troubleshooting/voltage-error",
          "/troubleshooting/drive-full",
          "/troubleshooting/drive-health",
          "/troubleshooting/sd-card-full-error",
          "/troubleshooting/sd-card-readonly-error",
          "/troubleshooting/drive-readonly-error",
          "/troubleshooting/fsck-error"
        ]
      },
      {
        title: "Developer",
        children: [
          "/developer/add-app.md",
          "/developer/custom-scripts.md"
        ]
      }
    ]
  },
  plugins: [
    '@vuepress/plugin-back-to-top',
    '@vuepress/plugin-medium-zoom',
    ['sitemap', {
      hostname: siteUrl,
      changefreq: 'weekly',
      exclude: [
        '/404.html'
      ],
    }],
    [require('./plugins/robots'), {
      host: siteUrl,
      allowAll: true,
      sitemap: '/sitemap.xml',
    }],
    //['@vuepress/google-analytics', {'ga': 'G-871EBBS9WR'}],
    ['seo', {
        siteTitle: (_, $site) => $site.title,
        title: ($page, $site) => $page.title + " | MyNode Knowledge Base",
        description: ($page, $site) => $page.frontmatter.description || ($page.title + " - " + $site.description),
        author: (_, $site) => $site.themeConfig.author,
        tags: $page => $page.frontmatter.tags,
        twitterCard: _ => 'summary_large_image',
        type: $page => ['articles', 'posts', 'blog'].some(folder => $page.regularPath.startsWith('/' + folder)) ? 'article' : 'website',
        url: (_, $site, path) => ($site.themeConfig.domain || '') + path,
        image: ($page, $site) => {
          const pageImage = $page.frontmatter.og_image || defaultSocialImage

          return ($site.themeConfig.domain && !pageImage.startsWith('http') ? $site.themeConfig.domain : '') + pageImage
        },
        publishedAt: $page => $page.frontmatter.date && new Date($page.frontmatter.date),
        modifiedAt: $page => $page.lastUpdated && new Date($page.lastUpdated),

        customMeta: (add, context) => {
            const {
                $site, // Site configs provided by Vuepress
                $page, // Page configs provided by Vuepress

                // All the computed options from above:
                siteTitle, title, description, author, tags,
                twitterCard, type, url, image, publishedAt, modifiedAt,
            } = context

            add('twitter:site', '@mynodebtc')
            add('twitter:creator', '@mynodebtc')
            add('og:image:secure_url', image, 'property')
            add('og:image:alt', title, 'property')
            add('twitter:image:alt', title)

            add('google-site-verification','5e94KreZz8Uzer4hwYMp3vodynZ5Yw7pLYXcXGtn8SA')
        },
    }],
  ]
}
