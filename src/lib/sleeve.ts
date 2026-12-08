export const SLEEVE = {
  name: "Sleeve line",
  tagline: "Dry school sleeves for the ward sleeve line — school sleeve, house sleeve, PE sleeve, spare sleeve.",
  note: "Four ward lines on loop mornings. Dry the sleeve and keep the cuff clear. Credits wait until staff accept the dry sleeve — never a damp monsoon cuff.",
} as const;

export const SLEEVE_SITES = [
  {
    id: "gachi",
    ward: "Gachibowli",
    place: "Botanical garden uniform-room sleeve rail",
    hours: "Walk-in 09:00–12:00 Mon · Wed · Fri",
    note: "Same morning as the society crate. The sleeve line does not hold damp cuffs at the gate.",
  },
  {
    id: "madha",
    ward: "Madhapur",
    place: "Ayyappa society office sleeve stand",
    hours: "Walk-in 09:00–12:00 Tue · Thu · Sat",
    note: "Dry sleeves only. A monsoon-damp cuff waits until the fold is clear.",
  },
  {
    id: "konda",
    ward: "Kondapur",
    place: "Kondapur main-road hall sleeve line",
    hours: "Walk-in 09:00–12:00 Mon · Wed · Fri",
    note: "Dry them before the window. Staff do not sort a damp sleeve from the bag.",
  },
  {
    id: "mani",
    ward: "Manikonda",
    place: "Alkapur township classroom sleeve rail",
    hours: "Walk-in 09:30–12:30 Tue · Thu · Sat",
    note: "Society sleeve points to the line. Households do not mix sleeves with collars or plackets.",
  },
] as const;

export const SLEEVE_LOAD = [
  {
    item: "School sleeve",
    keep: "Dry the sleeve and keep the cuff clear. Travel it so the fold is light, not damp.",
    skip: "Sleeves still filmed with monsoon damp, or a collar that belongs on the collar line.",
  },
  {
    item: "House sleeve",
    keep: "Dry the sleeve and keep the cuff clear. Stand it so staff see one dry house sleeve.",
    skip: "House sleeves still soft from rain, or a shirt that belongs on the shirt line.",
  },
  {
    item: "PE sleeve",
    keep: "Dry the sleeve and keep the cuff clear. Travel it so staff can see the fold is dry, not wet.",
    skip: "PE sleeves still holding rain, or a jersey that belongs on the jersey line.",
  },
  {
    item: "Spare sleeve",
    keep: "Dry the sleeve and keep the cuff clear. Carry it only if the cloth is light.",
    skip: "Spare sleeves still rain-wet, or a cuff that belongs on the cuff line.",
  },
] as const;

export const SLEEVE_STEPS = [
  {
    n: "01",
    title: "Dry the sleeve before the loop",
    body: "Rain, wet hands, and a damp cuff come off first. Sleeves that still smell of monsoon wait on the shelf, not on the line.",
  },
  {
    n: "02",
    title: "Carry it to the ward line",
    body: "Four ward lines open on loop mornings. Do not mix sleeves with collars or plackets. Staff take dry cuffs, not a damp fold.",
  },
  {
    n: "03",
    title: "Wait for the receipt",
    body: "Credits follow the shade scale after staff accept the sleeve. A kerb drop, a damp cuff, or a self-count is not a credit.",
  },
] as const;

export const SLEEVE_RULES = [
  "Dry school sleeves, house sleeves, PE sleeves and spare sleeves only.",
  "Dry the sleeve and clear the cuff before the window.",
  "No damp monsoon sleeve, wet fold, or soft cuff.",
  "Do not mix with collars, plackets, or hems.",
  "Credits wait on the shade scale — never a self-weigh or a kerb drop.",
] as const;
