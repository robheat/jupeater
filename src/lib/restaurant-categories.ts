import { getRestaurants, type Restaurant } from "@/lib/restaurants";

export const HAPPY_HOUR_SLUG = "best-happy-hour-restaurants-jupiter-fl";

export type RestaurantCategory = {
  slug: string;
  keyword: string;
  title: string;
  description: string;
  seoParagraphs: string[];
};

const categories: RestaurantCategory[] = [
  {
    slug: "waterfront-dining-jupiter-fl",
    keyword: "Waterfront Restaurants in Jupiter FL",
    title: "Waterfront Restaurants in Jupiter FL",
    description:
      "Restaurants on the water in Jupiter, FL: Guanabanas, U-Tiki Beach and Jetty's on the inlet, Harbourside Place on the Intracoastal, and oceanfront Latitudes.",
    seoParagraphs: [
      "If you want to eat on the water in Jupiter, these are the restaurants to start with. Every one sits directly on the Jupiter Inlet, the Intracoastal, a marina basin, or the beach itself, rather than just near the water on a map.",
      "That includes [Guanabanas](/restaurants/guanabanas) and [U-Tiki Beach](/restaurants/u-tiki-beach), both built around open-air tiki seating near the Jupiter Inlet; [Jetty's](/restaurants/jettys-waterfront), [Lucky Shuck](/restaurants/lucky-shuck), and [1000 North](/restaurants/1000-north), a short walk apart with inlet- and lighthouse-facing views; [Dive Bar](/restaurants/dive-bar-restaurant), overlooking the Jupiter Yacht Club Marina; and [Zunzibar](/restaurants/zunzibar), [Ruth's Chris](/restaurants/ruths-chris-steak-house), and [Calaveras Cantina](/restaurants/calaveras-cantina), which trade the inlet view for Intracoastal settings a little further south, the latter two at Harbourside Place. Further out on the Intracoastal, [Tiki 52](/restaurants/tiki-52-tequesta) sits at a marina in Tequesta and [The Waterway Cafe](/restaurants/waterway-cafe) has a floating bar off PGA Boulevard in Palm Beach Gardens. [Latitudes](/restaurants/latitudes-jupiter-beach-resort), at Jupiter Beach Resort, is the one oceanfront option, with a verandah right beside the beach. Each listing notes which body of water it actually sits on, since \"waterfront\" in this area can mean ocean, inlet, Intracoastal, or a private marina, and the view - and the parking situation - differs by location. For a drink and live music after dinner, [Square Grouper](https://www.jupiterfl360.com/guide/activities/square-grouper), the tiki bar next to Castaways Marina, sits on the same stretch of the inlet, and our [tiki bars page](/categories/tiki-bars-jupiter-fl) covers the rest.",
      "Check the map link on each listing before you go; waterfront tables are the first to fill on weekend evenings, and a few of these spots don't take reservations for outdoor seating at all. This page gets updated as new inlet and Intracoastal restaurants open in the area.",
    ],
  },
  {
    slug: "best-seafood-restaurants-jupiter-fl",
    keyword: "Best Seafood Restaurants in Jupiter FL",
    title: "Best Seafood Restaurants in Jupiter FL",
    description:
      "Where to eat fresh fish in Jupiter, FL, Tequesta and Juno Beach: raw bars, fish houses, seafood shacks and sushi, with hours, prices and phone numbers for each.",
    seoParagraphs: [
      "Jupiter's fish restaurants come in a few different kinds. Some are raw bars built around oysters, some are sushi counters, and some are full dinner houses with a rotating fresh-catch board.",
      "The list splits roughly into two camps: classic Florida seafood kitchens serving mahi, snapper, and stone crab depending on the season, and sushi-forward spots where raw preparations are the main draw. A few - [Dive Bar](/restaurants/dive-bar-restaurant) and [Hog Snappers](/restaurants/hog-snappers-shack-and-sushi) among them - do both under one roof. In Juno Beach, [The Fish House](/restaurants/fish-house-juno-beach) is a dinner-only fish house with an early Sunset Menu from 5 to 6 PM. Price tier varies more here than in most categories on this site; you can get a casual fish sandwich for lunch or a full raw bar spread for a group dinner from restaurants on this same list.",
      "Market-driven specials mean the exact catch on offer can change day to day, so it's worth calling ahead if you have a specific dish in mind - stone crab season, for instance, runs roughly October through May in Florida. Use the neighborhood and price filters on the main restaurant list if you want to narrow this further by area.",
    ],
  },
  {
    slug: "date-night-restaurants-jupiter-fl",
    keyword: "Date Night Restaurants in Jupiter FL",
    title: "Date Night Restaurants in Jupiter FL",
    description:
      "Date night restaurants in Jupiter, FL and Palm Beach Gardens, from steakhouses and Italian dining rooms to waterfront tables and cocktail spots.",
    seoParagraphs: [
      "Date night restaurants get judged on more than food quality - noise level, lighting, and whether a table actually lets you talk to each other all matter. These are the upscale, chef-driven and cocktail-focused places in the area, picked for a longer evening out rather than a quick weeknight stop.",
      "The range here runs from steakhouse settings like [Ruth's Chris](/restaurants/ruths-chris-steak-house) and [Lewis Steakhouse](/restaurants/lewis-steakhouse), to intimate Italian dining rooms like [Tavolena](/restaurants/tavolena-ristorante), to newer upscale openings like [Eddie V's](/restaurants/eddie-vs-prime-seafood) and [Blackbird Modern Asian](/restaurants/blackbird-modern-asian). If waterfront ambiance matters to you as much as the cuisine, it's worth cross-referencing this list against the waterfront dining category - several restaurants qualify for both.",
      "Reservations move fast on Friday and Saturday nights during peak season, roughly November through April, so it's worth calling two or three options on this list rather than committing to just one. Each listing links directly to the restaurant's own site for booking.",
    ],
  },
  {
    slug: "family-friendly-restaurants-jupiter-fl",
    keyword: "Family Friendly Restaurants in Jupiter FL",
    title: "Family Friendly Restaurants in Jupiter FL",
    description:
      "Kid-friendly restaurants in Jupiter, FL, Tequesta, Juno Beach and Palm Beach Gardens: casual, moderately priced places for a family lunch or dinner.",
    seoParagraphs: [
      "A kid-friendly restaurant, in practice, usually means three things: a menu with something a picky eater will actually eat, a noise level where a stroller or a toddler meltdown doesn't stand out, and a bill that doesn't sting after a Tuesday dinner out. This list filters toward casual, moderately priced restaurants rather than the fine-dining end of the directory.",
      "That includes straightforward counter-service spots like [Dune Dog Cafe](/restaurants/dune-dog-cafe), easygoing neighborhood bars like [Nieko's](/restaurants/niekos-neighborhood-bar), and casual seafood shacks where kids' portions and outdoor seating are already the norm. A few, [Little Moir's Food Shack](/restaurants/little-moirs-food-shack) among them, stay casual on price but still run a serious kitchen - worth knowing if \"family-friendly\" for you also means \"actually good.\"",
      "Early dinner, generally before 6 PM, is your best bet for a table without a wait at the more popular spots on this list, especially on weekends. If a restaurant doesn't list a kids' menu on its site, it's still worth calling - most casual spots here will accommodate smaller portions on request.",
    ],
  },
  {
    slug: "best-italian-restaurants-jupiter-fl",
    keyword: "Best Italian Restaurants in Jupiter FL",
    title: "Best Italian Restaurants in Jupiter FL",
    description:
      "Italian restaurants in Jupiter, Tequesta and Juno Beach, FL: Lynora's, Tavolena, Evo, Arthur & Sons and Nick & Johnny's, for pasta, pizza and red sauce.",
    seoParagraphs: [
      "The restaurants on this list are built specifically around Italian cooking, ranging from a family restaurant that's been open since 1976 to a 2026 opening from a chef with a New York pedigree - a wider range than \"Italian restaurant\" usually implies.",
      "[Lynora's](/restaurants/lynoras-italian) has served the area since 1976 and is the closest thing to an institution on this list. [Tavolena](/restaurants/tavolena-ristorante) is known for elevated Italian classics and handmade pasta. [Evo Italian](/restaurants/evo-italian-tequesta), over in Tequesta, adds wood-fired, Neapolitan-style pizza to the mix. [Arthur & Sons](/restaurants/arthur-and-sons-ny-italian) is the newest addition, bringing a New York red-sauce approach to Jupiter. In Juno Beach, [Nick & Johnny's Osteria](/restaurants/nick-and-johnnys-osteria) makes handmade pasta and Jersey-style pizza. If fresh, in-house pasta is a requirement for you, check each listing's description directly - not every restaurant on this list makes it that way.",
      "Weekend dinner reservations are worth making a day or two ahead at the more established spots, particularly Lynora's. Every listing here includes a direct map link so you can compare drive times before picking one.",
    ],
  },
  {
    slug: "best-sushi-restaurants-jupiter-fl",
    keyword: "Best Sushi Restaurants in Jupiter FL",
    title: "Best Sushi in Jupiter FL",
    description:
      "Where to get sushi in Jupiter, Tequesta and Juno Beach, FL: Dive Bar, Hokkaido, 2 Vinez, Thai Lotus, AquaSan and more, plus where to find crispy rice.",
    seoParagraphs: [
      "The restaurants on this list treat sushi as a real part of the menu rather than an afterthought, and they split into two rough camps: Asian kitchens that pair sushi with Thai, Japanese, or fusion entrees, and seafood restaurants that added a sushi bar alongside a raw bar.",
      "[Thai Lotus](/restaurants/thai-lotus) pairs rolls with a full Thai menu, [2 Vinez](/restaurants/2-vinez) runs a sushi lounge alongside its wine bar, and [Hokkaido](/restaurants/hokkaido-hibachi-sushi) adds tableside hibachi grills to a full sushi bar in Abacoa. [AquaSan](/restaurants/aquasan-juno-beach), in Juno Beach, serves nigiri, sashimi and rolls next to dishes like Korean fried chicken and Tom Kha mussels. [Dive Bar](/restaurants/dive-bar-restaurant), [Hog Snappers](/restaurants/hog-snappers-shack-and-sushi), and [The Twisted Tuna](/restaurants/twisted-tuna) lean toward the second camp, treating sushi as one part of a broader seafood concept. If you're after crispy rice, [Blackbird Modern Asian](/restaurants/blackbird-modern-asian), near the Tequesta line, serves it two ways, topped with truffle salmon or tuna poke. It isn't on the list below because its current menu doesn't include sushi rolls.",
      "If you're bringing a group with mixed preferences, the fusion-style listings tend to have the broadest non-sushi menu to fall back on. For a deal, Dive Bar runs $5 sushi at its weekday happy hour from 3 to 6 PM; more times are on our [happy hour page](/categories/best-happy-hour-restaurants-jupiter-fl).",
    ],
  },
  {
    slug: "best-mexican-restaurants-jupiter-fl",
    keyword: "Best Mexican Restaurants in Jupiter FL",
    title: "Best Mexican Restaurants in Jupiter FL",
    description:
      "Mexican restaurants in Jupiter, FL and Palm Beach Gardens for tacos, tableside guacamole and margaritas: Calaveras, Casa Tequila, Taco Maki and Rocco's Tacos.",
    seoParagraphs: [
      "Jupeater's Mexican listings cover distinct occasions rather than variations on the same meal: a quick taco stop, a neighborhood cantina, an upscale Harbourside patio bar, and a tequila bar on PGA Boulevard.",
      "[Taco Maki](/restaurants/taco-maki-jupiter), in Abacoa, is built for a fast, casual meal of fusion tacos and bowls. [Casa Tequila](/restaurants/casa-tequila), out in Jupiter Farms, is more of a sit-down neighborhood spot. Calaveras Cantina, at [Harbourside Place](https://www.jupiterfl360.com/guide/activities/harbourside-place), is the most polished of the Jupiter options, with craft cocktails and Intracoastal patio seating that makes it a legitimate date-night option rather than just a casual Mexican dinner. [Rocco's Tacos](/restaurants/roccos-tacos-palm-beach-gardens), in Palm Beach Gardens, is known for tableside guacamole, more than 150 tequilas, and a bottomless weekend brunch.",
      "When deciding between them, distance and occasion matter more than menu differences - all of them do tacos and margaritas well, but [Calaveras Cantina](/restaurants/calaveras-cantina) and Rocco's are the ones built for a longer, drinks-forward evening out.",
    ],
  },
  {
    slug: "best-brunch-restaurants-jupiter-fl",
    keyword: "Best Brunch in Jupiter FL",
    title: "Best Brunch in Jupiter FL",
    description:
      "Where to get brunch in Jupiter, FL: Sunday brunch on the inlet at Guanabanas and Jetty's, bottomless brunch at Rocco's, and cafes that serve it every day.",
    seoParagraphs: [
      "This list only includes restaurants that run an actual brunch service, as opposed to just opening early, and they differ enough that it's worth knowing which kind you're after before you commit a weekend morning to one.",
      "[Guanabanas](/restaurants/guanabanas) runs its brunch dockside at the Jupiter Inlet from 10 AM to 2 PM on Sundays, with the tiki-bar atmosphere intact even in the morning, and [Jetty's](/restaurants/jettys-waterfront) serves Sunday brunch overlooking the inlet before switching over to dinner. [SaltBird](/restaurants/saltbird-kitchen-and-bar) does a Southern-style Sunday brunch on US-1, and [Rocco's Tacos](/restaurants/roccos-tacos-palm-beach-gardens) in Palm Beach Gardens runs a bottomless option on Saturdays and Sundays. [The Twisted Tuna](/restaurants/twisted-tuna) adds a weekend brunch menu to its usual sushi-and-seafood lineup, while three cafes are built around breakfast and brunch and serve it every day from 7 AM: [Berry Fresh Cafe](/restaurants/berry-fresh-cafe) on Military Trail, and [Juno Beach Cafe](/restaurants/juno-beach-cafe) and [Hurricane Cafe](/restaurants/hurricane-cafe) on US-1 in Juno Beach.",
      "Check each restaurant's current hours directly before you go - brunch service is the most likely thing on a menu to shift seasonally, and outside the daily cafes, most of these only run it on weekends. If you're planning the rest of the weekend around it, Jupiter FL 360 lists [what's on in Jupiter this weekend](https://www.jupiterfl360.com/events/this-weekend).",
    ],
  },
  {
    slug: "best-happy-hour-restaurants-jupiter-fl",
    keyword: "Best Happy Hour in Jupiter FL",
    title: "Happy Hour in Jupiter FL: Days & Times",
    description:
      "Happy hour days and times at restaurants in Jupiter, FL and nearby, including Guanabanas, U-Tiki Beach, Lucky Shuck, Calaveras, Lynora's and Ruth's Chris.",
    seoParagraphs: [
      "Every restaurant on this list runs a real, named happy hour - not just a restaurant that happens to have a bar - and there are enough of them to choose based on neighborhood rather than defaulting to whichever one you remember the name of.",
      "On weekdays, [U-Tiki Beach](/restaurants/u-tiki-beach) runs happy hour at the bar from 4:30 to 6 PM, [Guanabanas](/restaurants/guanabanas), [Lucky Shuck](/restaurants/lucky-shuck) and [Dune Dog Cafe](/restaurants/dune-dog-cafe) (at the bar) run theirs from 3 to 6 PM, and [Dive Bar](/restaurants/dive-bar-restaurant), by the marina, pours $4 drafts and serves $5 sushi over the same hours. At Harbourside Place, [Calaveras Cantina](/restaurants/calaveras-cantina) goes from 4 to 7 PM on weekdays and [Ruth's Chris](/restaurants/ruths-chris-steak-house) from 3:30 to 6 PM every day but Saturday. In Abacoa, [Nieko's](/restaurants/niekos-neighborhood-bar) has the longest weekday stretch, from 11 AM to 6 PM. In Tequesta, [Tiki 52](/restaurants/tiki-52-tequesta) runs its happy hour from 3 to 6 PM, Tuesday through Friday.",
      "For a weekend happy hour, look at the daily ones: [Lynora's](/restaurants/lynoras-italian) from 3 to 6 PM, [Brass Ring Pub](/restaurants/brass-ring-pub) from 3 to 7 PM, [The Twisted Tuna](/restaurants/twisted-tuna) from 3:30 to 6:30 PM, [Lewis Steakhouse](/restaurants/lewis-steakhouse) and [Hokkaido](/restaurants/hokkaido-hibachi-sushi) from 4 to 6 PM, and [Zunzibar](/restaurants/zunzibar) from 2 to 5 PM and again from 8 to 10 PM. In Juno Beach, [Thirsty Turtle](/restaurants/thirsty-turtle-seagrill) runs from 2 to 6 PM and [The Fish House](/restaurants/fish-house-juno-beach) from 5 to 6:30 PM. [Hap & Hooch](/restaurants/hap-and-hooch) starts when it opens and brings happy hour back at 9 PM, and [Blackbird](/restaurants/blackbird-modern-asian) runs its happy hour all evening on Mondays.",
      "In Palm Beach Gardens, [Stage](/restaurants/stage-kitchen-and-bar) runs a daily bar happy hour from 2 to 6 PM, [Eddie V's](/restaurants/eddie-vs-prime-seafood) goes daily from 4 to 6:30 PM, [Coolinary Cafe](/restaurants/coolinary-cafe) runs Monday through Saturday from 4 to 6 PM, and [The Waterway Cafe](/restaurants/waterway-cafe) calls its weekday version Social Hour. [Rocco's Tacos](/restaurants/roccos-tacos-palm-beach-gardens) goes until 7 PM, while [Voodoo Bayou](/restaurants/voodoo-bayou) keeps its bar open until 1 AM on Fridays and Saturdays. For a later start, [Stanza Lounge](/restaurants/stanza-lounge), a 25-and-over cocktail lounge inside Lynora's, pours half-price drinks from 6 to 8 PM, Wednesday through Saturday.",
      "Specials and time windows shift with the season more than almost anything else on this site, so treat the hours listed here as a starting point and confirm directly if a specific deal is the reason you're going.",
    ],
  },
  {
    slug: "live-music-restaurants-jupiter-fl",
    keyword: "Live Music Restaurants in Jupiter FL",
    title: "Live Music Restaurants in Jupiter FL",
    description:
      "Restaurants with live music in Jupiter, FL: every day at Square Grouper, the tiki stage at Guanabanas, Sunday jazz at SaltBird and karaoke at Nieko's.",
    seoParagraphs: [
      "The restaurants on this list regularly book live entertainment, and they're different enough in format that \"live music restaurant\" undersells the range: tiki-bar stages on the inlet, a strip-mall seafood shack with a nightly band, a neighborhood bar's karaoke night, Sunday-evening jazz, and a lounge trio at an upscale steakhouse.",
      "[Guanabanas](/restaurants/guanabanas) has an actual stage built into its open-air layout, and [Square Grouper](/restaurants/square-grouper-tiki-bar), at the end of Love Street, books live music every day of the week (it's 21 and over). [Tiki 52](/restaurants/tiki-52-tequesta), on the Intracoastal in Tequesta, books local bands and touring acts under its tiki huts and posts the dates on its site. [Little Moir's Food Shack](/restaurants/little-moirs-food-shack) runs live music nightly despite its no-frills setting. [Nieko's Neighborhood Bar](/restaurants/niekos-neighborhood-bar) is the karaoke-and-comedy-night option rather than a live band. [SaltBird](/restaurants/saltbird-kitchen-and-bar) brings in The Jupiter Jazz Society on Sunday evenings, and [Eddie V's](/restaurants/eddie-vs-prime-seafood), the most upscale of the group, features a lounge trio in its V Lounge rather than a full band.",
      "Lineups and performance nights change weekly at most of these - if a specific act or night, like Nieko's karaoke, is the reason you're going, it's worth a quick call or a look at the restaurant's own social media before you head out.",
    ],
  },
  {
    slug: "dog-friendly-restaurants-jupiter-fl",
    keyword: "Dog Friendly Restaurants in Jupiter FL",
    title: "Dog Friendly Restaurants in Jupiter FL",
    description:
      "Pet-friendly restaurants in Jupiter, FL and nearby where dogs can join you on the patio, including U-Tiki Beach, Jetty's, Dive Bar and Lucky Shuck.",
    seoParagraphs: [
      "Every restaurant on this list has a confirmed policy of welcoming dogs in their outdoor seating, verified restaurant-by-restaurant rather than assumed from \"has a patio\" - plenty of restaurants with outdoor tables still don't allow pets, so this list is deliberately narrower than it could be.",
      "Most of them cluster around waterfront and marina settings: [U-Tiki Beach](/restaurants/u-tiki-beach), [Jetty's](/restaurants/jettys-waterfront), [Dive Bar](/restaurants/dive-bar-restaurant), and [Lucky Shuck](/restaurants/lucky-shuck) are all inlet or marina-adjacent, [Zunzibar](/restaurants/zunzibar) sits on the Intracoastal further south (its policy varies by location, so call first), and [Thirsty Turtle Seagrill](/restaurants/thirsty-turtle-seagrill) is down in Juno Beach, where [The Fish House](/restaurants/fish-house-juno-beach) also welcomes dogs on its terrace and covered patio. [Calaveras Cantina](/restaurants/calaveras-cantina) and [Voodoo Bayou](/restaurants/voodoo-bayou) add patio seating at Harbourside Place and Downtown at the Gardens, respectively, and [Berry Fresh Cafe](/restaurants/berry-fresh-cafe) on Military Trail is the breakfast option, with dogs welcome at its patio tables. [The Twisted Tuna](/restaurants/twisted-tuna)'s dockside patio is one of the more spacious dog-friendly setups on this list.",
      "Policies can vary by day, weather, and how busy the patio is, so it's worth a quick call ahead if bringing your dog is the whole point of the trip - what's listed here reflects what could be verified, not a guarantee for every visit.",
    ],
  },
  {
    slug: "tiki-bars-jupiter-fl",
    keyword: "Tiki Bars in Jupiter FL",
    title: "Tiki Bars in Jupiter FL",
    description:
      "Tiki bars in Jupiter, Tequesta and Palm Beach Gardens, FL: Guanabanas, U-Tiki Beach, Square Grouper, Tiki 52 and The Waterway, with hours and happy hours.",
    seoParagraphs: [
      "Jupiter's best-known tiki bars are within a short stretch of the Jupiter Inlet, with two more on the Intracoastal in Tequesta and Palm Beach Gardens. Most are open-air and on the water, so the main differences are the music, the food, and whether you can bring kids or a dog.",
      "[Guanabanas](/restaurants/guanabanas) seats you under woven tiki huts and banyan trees and has a stage for live music. [U-Tiki Beach](/restaurants/u-tiki-beach), at Jupiter Inlet Marina, has tables in the sand, lighthouse views, and a dog-friendly policy. [Square Grouper](/restaurants/square-grouper-tiki-bar), at the end of Love Street, is the late-night one: it's 21 and over, has live music every day, and stays open until midnight or later. In Tequesta, [Tiki 52](/restaurants/tiki-52-tequesta) serves conch fritters and cracked conch at Blowing Rocks Marina, has a kids menu, and will cook your own catch. It's closed on Mondays.",
      "In Palm Beach Gardens, [The Waterway Cafe](/restaurants/waterway-cafe) has a thatched tiki bar next to a second bar that floats on the Intracoastal. Two others aren't on the water: [Ela Curry & Cocktails](/restaurants/ela-curry-and-cocktails) runs the Peacock Tiki Bar beside its Indian dining room, open daily from 3 to 11 PM, and [AquaSan](/restaurants/aquasan-juno-beach) in Juno Beach is a sit-down Asian restaurant and sushi bar with a tiki theme. Several of these run a happy hour, and the days and times are on our [happy hour page](/categories/best-happy-hour-restaurants-jupiter-fl).",
    ],
  },
  {
    slug: "juno-beach-restaurants",
    keyword: "Restaurants in Juno Beach FL",
    title: "Restaurants in Juno Beach FL",
    description:
      "Where to eat in Juno Beach, FL: seafood, sushi, Italian, and breakfast and brunch cafes along US-1, with hours, prices and phone numbers for each.",
    seoParagraphs: [
      "Juno Beach is the small town just south of Jupiter, and its restaurants line US Highway 1 rather than the beach. Most of the ones below are within a short walk of each other around Donald Ross Road, near Loggerhead Marinelife Center. Captain Charlie's is about a mile further south.",
      "For breakfast or brunch, [Juno Beach Cafe](/restaurants/juno-beach-cafe) and [Hurricane Cafe](/restaurants/hurricane-cafe) both open at 7 AM every day and close by mid-afternoon. Seafood is the town's strength at dinner: [The Fish House](/restaurants/fish-house-juno-beach) runs an early Sunset Menu from 5 to 6 PM, [Ke'e Grill](/restaurants/kee-grill) pairs fresh fish with prime rib and doesn't take reservations, and [Captain Charlie's Reef Grill](/restaurants/captain-charlies-reef-grill) also serves lunch Monday through Saturday. [Nick & Johnny's Osteria](/restaurants/nick-and-johnnys-osteria) covers handmade pasta and pizza, and [AquaSan](/restaurants/aquasan-juno-beach) covers sushi and Asian dishes.",
      "[Thirsty Turtle Seagrill](/restaurants/thirsty-turtle-seagrill) is the casual pick, with wings, craft beer, and a daily happy hour from 2 to 6 PM. The Fish House has one too, from 5 to 6:30 PM, and both welcome dogs outside. If you're planning a Monday dinner, note that AquaSan and Nick & Johnny's are closed that day.",
    ],
  },
];

export function getRestaurantCategories(): RestaurantCategory[] {
  return categories;
}

export function getRestaurantCategoryBySlug(slug: string): RestaurantCategory | undefined {
  return categories.find((category) => category.slug === slug);
}

function matchesWaterfront(restaurant: Restaurant): boolean {
  return restaurant.waterfront === true;
}

function matchesSeafood(restaurant: Restaurant): boolean {
  return restaurant.cuisines.some((cuisine) =>
    ["seafood", "sushi"].includes(cuisine.toLowerCase()),
  );
}

function matchesDateNight(restaurant: Restaurant): boolean {
  const keywordSource = `${restaurant.tagline} ${restaurant.description}`.toLowerCase();
  const hasDateNightKeyword = [
    "upscale",
    "elevated",
    "cocktail",
    "wine",
    "romantic",
    "chef-driven",
  ].some((keyword) => keywordSource.includes(keyword));

  return restaurant.priceTier === "$$$" || hasDateNightKeyword;
}

function matchesFamilyFriendly(restaurant: Restaurant): boolean {
  const keywordSource = `${restaurant.tagline} ${restaurant.description}`.toLowerCase();
  const hasFamilyKeyword = [
    "family",
    "casual",
    "neighborhood",
    "local",
    "lunch",
  ].some((keyword) => keywordSource.includes(keyword));

  return restaurant.priceTier !== "$$$" && hasFamilyKeyword;
}

function matchesCuisine(restaurant: Restaurant, cuisine: string): boolean {
  return restaurant.cuisines.some(
    (c) => c.toLowerCase() === cuisine.toLowerCase(),
  );
}

function matchesItalian(restaurant: Restaurant): boolean {
  return matchesCuisine(restaurant, "Italian");
}

function matchesSushi(restaurant: Restaurant): boolean {
  return matchesCuisine(restaurant, "Sushi");
}

function matchesMexican(restaurant: Restaurant): boolean {
  return matchesCuisine(restaurant, "Mexican");
}

function matchesBrunch(restaurant: Restaurant): boolean {
  const keywordSource = `${restaurant.tagline} ${restaurant.description}`.toLowerCase();
  return keywordSource.includes("brunch");
}

function matchesHappyHour(restaurant: Restaurant): boolean {
  const keywordSource = `${restaurant.tagline} ${restaurant.description}`.toLowerCase();
  return Boolean(restaurant.happyHour) || keywordSource.includes("happy hour");
}

function matchesLiveMusic(restaurant: Restaurant): boolean {
  const keywordSource = `${restaurant.tagline} ${restaurant.description}`.toLowerCase();
  const hasLiveMusicKeyword = ["live music", "karaoke", "live bands", "lounge trio"].some(
    (keyword) => keywordSource.includes(keyword),
  );

  return hasLiveMusicKeyword;
}

function matchesDogFriendly(restaurant: Restaurant): boolean {
  return restaurant.dogFriendly === true;
}

function matchesTiki(restaurant: Restaurant): boolean {
  const keywordSource = `${restaurant.tagline} ${restaurant.description}`.toLowerCase();
  return keywordSource.includes("tiki");
}

function matchesJunoBeach(restaurant: Restaurant): boolean {
  return restaurant.neighborhood === "Juno Beach";
}

export function getRestaurantsForCategory(slug: string): Restaurant[] {
  const restaurants = getRestaurants();

  switch (slug) {
    case "waterfront-dining-jupiter-fl":
      return restaurants.filter(matchesWaterfront);
    case "best-seafood-restaurants-jupiter-fl":
      return restaurants.filter(matchesSeafood);
    case "date-night-restaurants-jupiter-fl":
      return restaurants.filter(matchesDateNight);
    case "family-friendly-restaurants-jupiter-fl":
      return restaurants.filter(matchesFamilyFriendly);
    case "best-italian-restaurants-jupiter-fl":
      return restaurants.filter(matchesItalian);
    case "best-sushi-restaurants-jupiter-fl":
      return restaurants.filter(matchesSushi);
    case "best-mexican-restaurants-jupiter-fl":
      return restaurants.filter(matchesMexican);
    case "best-brunch-restaurants-jupiter-fl":
      return restaurants.filter(matchesBrunch);
    case "best-happy-hour-restaurants-jupiter-fl":
      return restaurants.filter(matchesHappyHour);
    case "live-music-restaurants-jupiter-fl":
      return restaurants.filter(matchesLiveMusic);
    case "dog-friendly-restaurants-jupiter-fl":
      return restaurants.filter(matchesDogFriendly);
    case "tiki-bars-jupiter-fl":
      return restaurants.filter(matchesTiki);
    case "juno-beach-restaurants":
      return restaurants.filter(matchesJunoBeach);
    default:
      return [];
  }
}

/** Categories whose page lists this restaurant, so a listing never links to a page it isn't on. */
export function getCategoriesForRestaurant(slug: string): RestaurantCategory[] {
  return categories.filter((category) =>
    getRestaurantsForCategory(category.slug).some((restaurant) => restaurant.slug === slug),
  );
}

/** Every other category, the ones sharing the largest part of their listings first. */
export function getRelatedCategories(slug: string): RestaurantCategory[] {
  const own = new Set(getRestaurantsForCategory(slug).map((restaurant) => restaurant.slug));

  return categories
    .filter((category) => category.slug !== slug)
    .map((category) => {
      const listed = getRestaurantsForCategory(category.slug);
      const shared = listed.filter((restaurant) => own.has(restaurant.slug)).length;
      return { category, overlap: shared / (own.size + listed.length - shared || 1) };
    })
    .sort((a, b) => b.overlap - a.overlap)
    .map((entry) => entry.category);
}
