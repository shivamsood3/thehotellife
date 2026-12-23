/**
 * Themed hotel collections. Shown in full on The Edit and as door hangers on
 * the homepage, which link to each collection's anchor.
 */
export interface Collection {
  /** Anchor on /the-edit. */
  id: string;
  /** Short reason to travel, used on the homepage. */
  label: string;
  title: string;
  blurb: string;
  slugs: string[];
  /** Hotel whose photograph fronts the collection; defaults to the first. */
  cover?: string;
}

export const collections: Collection[] = [
  {
    id: "pools",
    label: "For the pool",
    title: "Pools Worth the Airfare",
    blurb:
      "Some swimming pools are amenities. These are destinations, carved into cliffs, cantilevered over oceans, wrapped around ancient rock.",
    slugs: ["belmond-hotel-caruso", "amangiri-utah", "marina-bay-sands", "hotel-du-cap-eden-roc"],
  },
  {
    id: "grande-dames",
    label: "For the history",
    title: "The Great Grande Dames",
    blurb:
      "The historic institutions that more or less invented the luxury hotel, and still set the standard a century later.",
    slugs: ["the-ritz-paris", "claridges-london", "peninsula-hong-kong", "the-plaza-new-york"],
  },
  {
    id: "honeymoon",
    cover: "soneva-fushi-maldives",
    label: "For a honeymoon",
    title: "Where to Honeymoon",
    blurb:
      "Rooms and views engineered for romance, from a lakeside palace in Udaipur to a jungle island in the Baa Atoll.",
    slugs: ["oberoi-udaivilas-udaipur", "soneva-fushi-maldives", "belmond-hotel-caruso", "la-mamounia"],
  },
  {
    id: "design",
    label: "For the architecture",
    title: "For the Design-Obsessed",
    blurb:
      "Architecture you can sleep inside: monastic concrete in the desert, a modernist ark on the Atlantic, silence engineered above Tokyo.",
    slugs: ["amangiri-utah", "fogo-island-inn", "aman-tokyo", "park-hyatt-tokyo"],
  },
  {
    id: "wild",
    label: "For the wild",
    title: "Into the Wild",
    blurb:
      "Luxury that comes with a landscape: leopards, granite towers, drifting icebergs and giraffes at the window.",
    slugs: ["singita-sabi-sand", "explora-patagonia", "giraffe-manor-nairobi", "fogo-island-inn"],
  },
];
