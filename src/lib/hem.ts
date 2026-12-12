export const HEM = {
  name: "Hem line",
  tagline: "Dry school hems for the ward hem line — school hem, house hem, PE hem, spare hem.",
  note: "Four ward lines on loop mornings. Dry the hem and keep the edge clear. Credits wait until staff accept the dry hem — never a damp monsoon edge.",
} as const;

export const HEM_SITES = [
  {
    id: "gachi",
    ward: "Gachibowli",
    place: "Botanical garden uniform-room hem rail",
    hours: "Walk-in 09:00–12:00 Mon · Wed · Fri",
    note: "Same morning as the society crate. The hem line does not hold damp edges at the gate.",
  },
  {
    id: "madha",
    ward: "Madhapur",
    place: "Ayyappa society office hem stand",
    hours: "Walk-in 09:00–12:00 Tue · Thu · Sat",
    note: "Dry hems only. A monsoon-damp edge waits until the fold is clear.",
  },
  {
    id: "konda",
    ward: "Kondapur",
    place: "Kondapur main-road hall hem line",
    hours: "Walk-in 09:00–12:00 Mon · Wed · Fri",
    note: "Dry them before the window. Staff do not sort a damp hem from the bag.",
  },
  {
    id: "mani",
    ward: "Manikonda",
    place: "Alkapur township classroom hem rail",
    hours: "Walk-in 09:30–12:30 Tue · Thu · Sat",
    note: "Society hem points to the line. Households do not mix hems with sleeves or cuffs.",
  },
] as const;

export const HEM_LOAD = [
  {
    item: "School hem",
    keep: "Dry the hem and keep the edge clear. Travel it so the fold is light, not damp.",
    skip: "Hems still filmed with monsoon damp, or a sleeve that belongs on the sleeve line.",
  },
  {
    item: "House hem",
    keep: "Dry the hem and keep the edge clear. Stand it so staff see one dry house hem.",
    skip: "House hems still soft from rain, or a skirt that belongs on the skirt line.",
  },
  {
    item: "PE hem",
    keep: "Dry the hem and keep the edge clear. Travel it so staff can see the fold is dry, not wet.",
    skip: "PE hems still holding rain, or a track that belongs on the track line.",
  },
  {
    item: "Spare hem",
    keep: "Dry the hem and keep the edge clear. Carry it only if the cloth is light.",
    skip: "Spare hems still rain-wet, or a cuff that belongs on the cuff line.",
  },
] as const;

export const HEM_STEPS = [
  {
    n: "01",
    title: "Dry the hem before the loop",
    body: "Rain, wet hands, and a damp edge come off first. Hems that still smell of monsoon wait on the shelf, not on the line.",
  },
  {
    n: "02",
    title: "Carry it to the ward line",
    body: "Four ward lines open on loop mornings. Do not mix hems with sleeves or cuffs. Staff take dry edges, not a damp fold.",
  },
  {
    n: "03",
    title: "Wait for the receipt",
    body: "Credits follow the shade scale after staff accept the hem. A kerb drop, a damp edge, or a self-count is not a credit.",
  },
] as const;

export const HEM_RULES = [
  "Dry school hems, house hems, PE hems and spare hems only.",
  "Dry the hem and clear the edge before the window.",
  "No damp monsoon hem, wet fold, or soft edge.",
  "Do not mix with sleeves, cuffs, or collars.",
  "Credits wait on the shade scale — never a self-weigh or a kerb drop.",
] as const;
