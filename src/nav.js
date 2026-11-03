export const pages = [
  {
    section: "Getting started",
    items: [
      { slug: "getting-started", title: "Welcome to nexq", icon: "🙂" },
      { slug: "check", title: "Technology", icon: "💻" },
      { slug: "hardware", title: "Hardware", icon: "⚙️" },
      { slug: "roadmap", title: "Roadmap", icon: "📌" },
      { slug: "tokenomics", title: "Tokenomics", iconClass: "fa-solid fa-chart-pie" },
      { slug: "developers", title: "Developers", iconClass: "fa-solid fa-code" },
    ],
  },
  {
    section: "Products",
    items: [
      { slug: "quantum-gateway", title: "Quantum Gateway", icon: "⚛️" },
      { slug: "nexq-wallet", title: "nexq Wallet", icon: "⚛️" },
      { slug: "nexq-vault", title: "nexq Vault", icon: "⚛️" },
      {
        slug: "quantum-id",
        title: "Quantum ID",
        icon: "⚛️",
        children: [
          ["mint-a-quantum-id", "Mint a Quantum ID"],
          ["falcon-key-and-activation", "Falcon key and activation"],
          ["falcon-wallets", "Falcon wallets"],
          ["send-receive-and-look-up", "Send, receive and look up"],
          ["manage-your-falcon-key", "Manage your Falcon key"],
          ["renew-sell-and-transfer", "Renew, sell and transfer"],
          ["how-falcon-512-works", "How Falcon-512 works"],
          ["contracts-and-addresses", "Contracts and addresses"],
        ],
      },
      { slug: "nexq-rng", title: "nexq RNG", icon: "⚛️" },
      { slug: "solana-qsim", title: "solana-qsim", icon: "⚛️" },
      { slug: "nexq-multisig", title: "nexq Multisig", icon: "⚛️" },
      { slug: "nexq-messages", title: "nexq Messages", icon: "⚛️" },
      { slug: "nexq-lab", title: "nexq Lab", icon: "⚛️" },
    ],
  },
  {
    section: "Socials",
    items: [
      { title: "X", href: "https://x.com/NexqPro", external: true, iconClass: "fa-brands fa-x-twitter" },
      { title: "Telegram", href: "https://t.me/nexqpro", external: true, iconClass: "fa-brands fa-telegram" },
      { title: "Github", href: "https://github.com/Nexq-Pro", external: true, iconClass: "fa-brands fa-github" },
      { title: "Web", href: "https://nexq.pro/", external: true, iconClass: "fa-solid fa-globe" },
      { title: "Qexplorer", href: "https://explorer.nexq.pro/", external: true, iconClass: "fa-solid fa-magnifying-glass" },
      { title: "Quantum Lab", href: "https://lab.nexq.pro/", external: true, iconClass: "fa-solid fa-flask" },
    ],
  },
  {
    section: "Misc",
    items: [
      { slug: "terms-and-conditions", title: "Terms and Conditions" },
      { slug: "privacy-policy", title: "Privacy Policy" },
    ],
  },
];

export const flat = pages.flatMap((group) =>
  group.items.flatMap((item) => {
    if (!item.slug) return [];
    const self = { slug: item.slug, title: item.title, section: group.section };
    const kids = (item.children || []).map(([slug, title]) => ({
      slug,
      title,
      section: group.section,
      parent: item.slug,
    }));
    return [self, ...kids];
  }),
);

const linkAliases = {
  wallet: "nexq-wallet",
  vault: "nexq-vault",
  multisig: "nexq-multisig",
  messages: "nexq-messages",
  rng: "nexq-rng",
  qsim: "solana-qsim",
  gateway: "quantum-gateway",
  lab: "nexq-lab",
  readme: "getting-started",
};

export function slugFromHref(href) {
  if (!href || href.startsWith("http") || href.startsWith("mailto:")) return null;
  const path = href.split("#")[0].replace(/^\.\//, "").replace(/^\/?docs\//, "");
  if (!path || path.startsWith("#")) return null;
  const base = path.split("/").pop().replace(/\.md$/, "").toLowerCase();
  const slug = linkAliases[base] || base;
  return flat.some((page) => page.slug === slug) ? slug : null;
}
