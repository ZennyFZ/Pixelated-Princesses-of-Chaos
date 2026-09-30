import type { Review } from "@/lib/reviews";

export const STEAM_GROUP_URL =
  "https://steamcommunity.com/groups/chaosPrincesses";
export const CURATOR_URL = "https://store.steampowered.com/curator/45773453/";

export const fallbackReviews: Review[] = [
  {
    imgAlt: "Devil May Cry 4 Special Edition",
    imgSrc:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/329050/capsule_616x353.jpg",
    text: "A bit different to the other games, but it is definitely great. It aged very well and, as always, the combat is Atomic!",
  },
  {
    imgAlt: "Devil May Cry 5",
    imgSrc:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601150/capsule_616x353.jpg",
    text: "Each playable character feels unique and the combat feels the best it ever has. Nero finally gets his moment.",
  },
  {
    imgAlt: "Devil May Cry HD Collection",
    imgSrc:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/631510/capsule_616x353.jpg",
    text: "Three timeless classics with great atmosphere, humour, good story and SSStylish combat.",
  },
  {
    imgAlt: "Wrathflame",
    imgSrc:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4836470/36531a135de0b573ad8923f7ca139781d0463186/header.jpg",
    text: "A fairly simple survivors-like with solid gameplay. It took some time to get used to, but it was fun.",
  },
  {
    imgAlt: "The Elder Scrolls Online",
    imgSrc:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/306130/465cc6917d2ed89c364ebfca85da07f79a2abfd6/header.jpg",
    text: "A very good alternative to WoW and the likes. There is plenty to do, even for solo players.",
  },
  {
    imgAlt: "Chrono Ark",
    imgSrc:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1188930/capsule_616x353.jpg",
    text: "An amazing game with a lot of skills to read, a great story and incredible art. Best to go in blind.",
  },
];

export const milestones = [
  {
    dateTime: "2025-09-09",
    date: "09 Sep 2025",
    title: "The curator story begins",
    text: "A tiny court of gamers decides to review everything from glorious RPGs to cursed shovelware.",
  },
  {
    dateTime: "2025-09-12",
    date: "12 Sep 2025",
    title: "The website launches",
    text: "The royal archive opens: reviews, screenshots and a suspicious amount of keyboard smashing.",
  },
];
