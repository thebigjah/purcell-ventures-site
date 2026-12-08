import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /writing came down 26 Oct 2026 at Elijah's request. Old links land on the blog.
  async redirects() {
    // /services was a noindexed stub whose canonical pointed at the Mantle site. Field
    // services live there now, so the old URL goes straight to it (permanent, 308).
    return [
      { source: "/writing", destination: "/blog", permanent: true },
      { source: "/services", destination: "https://mantle-field-site.vercel.app", permanent: true },
      // Swipr's iPhone beta. TestFlight join codes are case-sensitive, and a copy of the link
      // shared on Instagram came out mangled and gave testers "Beta Not Found". This short
      // link has no case to get wrong. Temporary (307) so it can point at a new group later.
      ...["/swipr", "/Swipr", "/SWIPR"].map((source) => ({
        source,
        destination: "https://testflight.apple.com/join/6gqujVSZ",
        permanent: false,
      })),
    ];
  },
  async headers() {
    // Apple fetches this file to tie purcellventures.co to the PV Card app and App Clip
    // (~/pv-card). It has no extension, so it must be told it is JSON.
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
  async rewrites() {
    // THE NFC CARD LIVES HERE NOW, AND THE REASON IS PHYSICAL.
    //
    // The tap card was deployed as its own Vercel project, which gave it two problems that
    // only matter once the URL is printed onto something you cannot edit.
    //
    // First, that project sits behind Vercel Authentication, so every route including the
    // vCard itself returns a 302 to an SSO login. A tag pointing there hands a stranger a
    // sign-in page.
    //
    // Second, and worse, it had no custom domain, so the only URL was
    // tap-4t77dunlv-elijahs-projects-7ec74190.vercel.app. That hostname is tied to a
    // specific deployment. Writing it to a physical tag guarantees a dead tag the next
    // time anything is deployed, and a tag cannot be patched: it is in someone's wallet.
    //
    // purcellventures.co is already public, already has the domain, and is already the
    // thing he wants people to see. So the card is served from here, and the URL to write
    // to the tags is purcellventures.co/card. Next does not serve index.html for a
    // directory under public/, hence these rewrites.
    return [
      { source: "/card", destination: "/card/index.html" },
      { source: "/card/hire", destination: "/card/hire/index.html" },
      { source: "/card/campus", destination: "/card/campus/index.html" },
      { source: "/card/rep", destination: "/card/rep/index.html" },
    ];
  },
};

export default nextConfig;
