type TopicRole = "school" | "library" | "art" | "code" | "science" | "engineering" | "nature" | "music";

type ArtworkRole = "home" | "explore" | "school" | "support" | "profile" | "saved" | "filters" | "map" | "library" | "art" | "code" | "science" | "engineering" | "ideas" | "volunteer" | "calendar" | "offline" | "access" | "about";

/** Original approved GTA artwork. Labels belong to the surrounding control. */
export function GtaArtwork({ role, illustration = false }: { role: ArtworkRole; illustration?: boolean } | { role: TopicRole; illustration: true }) {
  if (illustration && (role === "nature" || role === "music" || role === "school" || role === "library" ||
    role === "art" || role === "code" || role === "science" || role === "engineering")) {
    return <span className="gta-artwork gta-artwork-illustration gta-topic-art" aria-hidden="true">
      <img src={`/artwork/v4/topics/${role}.svg`} alt="" width={80} height={80} />
    </span>;
  }
  const variant = illustration ? "illustration" : "compact";
  return <span className={`gta-artwork${illustration ? " gta-artwork-illustration" : ""}`} aria-hidden="true">
    <img className="gta-artwork-light" src={`/artwork/v3/gta_${role}_${variant}_light.svg`} alt="" width={illustration ? 80 : 28} height={illustration ? 80 : 28} />
    <img className="gta-artwork-dark" src={`/artwork/v3/gta_${role}_${variant}_dark.svg`} alt="" width={illustration ? 80 : 28} height={illustration ? 80 : 28} />
  </span>;
}
