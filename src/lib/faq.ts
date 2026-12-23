export type FaqItem = {
  slug: string;
  question: string;
  answer: string;
  linkHref?: string;
  linkLabel?: string;
};

const faqs: FaqItem[] = [
  {
    slug: "waterfront-restaurants",
    question: "What are the best waterfront restaurants in Jupiter, FL?",
    answer:
      "Jupiter has several restaurants directly on the Jupiter Inlet, the Intracoastal, or a marina - places like Guanabanas, U-Tiki Beach, Jetty's, and 1000 North sit right on the inlet, while others like Zunzibar and the restaurants at Harbourside Place are on the Intracoastal a little further south. The full list, with notes on which body of water each one sits on, is on our waterfront dining page.",
    linkHref: "/categories/waterfront-dining-jupiter-fl",
    linkLabel: "Browse waterfront dining in Jupiter FL",
  },
  {
    slug: "best-seafood",
    question: "Where can I find good seafood in Jupiter, FL?",
    answer:
      "Jupiter's seafood restaurants split into two camps: classic Florida seafood kitchens serving fresh local catch, and sushi-forward spots where raw preparations are the focus. Some restaurants, like Dive Bar and Hog Snappers, do both. See our full seafood category for the current list, sorted with neighborhood and price tier.",
    linkHref: "/categories/best-seafood-restaurants-jupiter-fl",
    linkLabel: "Browse seafood restaurants in Jupiter FL",
  },
  {
    slug: "date-night",
    question: "What are the best restaurants for a date night in Jupiter?",
    answer:
      "Date-night restaurants in Jupiter range from steakhouse settings like Ruth's Chris and Lewis Steakhouse, to intimate Italian dining rooms like Tavolena, to newer upscale spots like Eddie V's and Blackbird Modern Asian. If waterfront ambiance matters to you too, several of these also appear on our waterfront dining page.",
    linkHref: "/categories/date-night-restaurants-jupiter-fl",
    linkLabel: "Browse date night restaurants in Jupiter FL",
  },
  {
    slug: "family-friendly",
    question: "Are there family-friendly restaurants in Jupiter, FL?",
    answer:
      "Yes - Jupiter has a range of casual, moderately priced restaurants suited to eating out with kids, from counter-service spots like Dune Dog Cafe to easygoing neighborhood bars and casual seafood shacks with outdoor seating. Early dinner, generally before 6 PM, is usually the easiest time to get a table without a wait.",
    linkHref: "/categories/family-friendly-restaurants-jupiter-fl",
    linkLabel: "Browse family-friendly restaurants in Jupiter FL",
  },
  {
    slug: "italian-food",
    question: "Where can I get good Italian food in Jupiter, FL?",
    answer:
      "Jupeater lists several restaurants built specifically around Italian cooking, from Lynora's, which has served the area since 1976, to Arthur & Sons, a New York red-sauce transplant, with Evo Italian covering Tequesta and Nick & Johnny's Osteria covering Juno Beach. Not every one makes fresh pasta in-house, so it's worth checking each listing's description if that matters to you.",
    linkHref: "/categories/best-italian-restaurants-jupiter-fl",
    linkLabel: "Browse Italian restaurants in Jupiter FL",
  },
  {
    slug: "sushi",
    question: "What's the best sushi in Jupiter, FL?",
    answer:
      "Jupiter's sushi restaurants split between Asian kitchens that pair rolls with Thai, Japanese, or fusion menus (like Thai Lotus, 2 Vinez, and Hokkaido, which adds tableside hibachi) and seafood restaurants with a sushi bar alongside the rest of the menu (like Dive Bar and Hog Snappers).",
    linkHref: "/categories/best-sushi-restaurants-jupiter-fl",
    linkLabel: "Browse sushi restaurants in Jupiter FL",
  },
  {
    slug: "brunch",
    question: "Where can I find brunch in Jupiter, FL?",
    answer:
      "Several Jupiter-area restaurants run a real brunch service rather than just opening early. Guanabanas and Jetty's both do Sunday brunch overlooking the Jupiter Inlet, SaltBird serves a Southern-style Sunday brunch, and Rocco's Tacos in Palm Beach Gardens offers a bottomless weekend brunch. For an everyday option, Berry Fresh Cafe in Jupiter and both Juno Beach Cafe and Hurricane Cafe in Juno Beach serve breakfast and brunch from 7 AM daily.",
    linkHref: "/categories/best-brunch-restaurants-jupiter-fl",
    linkLabel: "Browse brunch restaurants in Jupiter FL",
  },
  {
    slug: "happy-hour",
    question: "Where can I find happy hour specials in Jupiter, FL?",
    answer:
      "On weekdays, Guanabanas, Lucky Shuck and Dive Bar run happy hour from 3 to 6 PM, U-Tiki Beach from 4:30 to 6 PM, and Calaveras Cantina from 4 to 7 PM. Daily options include Lynora's (3 to 6 PM), Zunzibar (2 to 5 PM and 8 to 10 PM), Thirsty Turtle in Juno Beach (2 to 6 PM) and The Twisted Tuna (3:30 to 6:30 PM). Times can change with the season, so confirm with the restaurant before you go.",
    linkHref: "/categories/best-happy-hour-restaurants-jupiter-fl",
    linkLabel: "Browse happy hour restaurants in Jupiter FL",
  },
  {
    slug: "live-music",
    question: "What restaurants in Jupiter, FL have live music?",
    answer:
      "Several Jupiter restaurants regularly book live entertainment - Guanabanas has an outdoor tiki stage, Square Grouper has live music every day (21 and over), Tiki 52 in Tequesta books bands under its tiki huts, Little Moir's Food Shack runs live music nightly, Nieko's Neighborhood Bar hosts karaoke and comedy nights, SaltBird has jazz on Sunday evenings, and Eddie V's features a lounge trio. Lineups change weekly, so it's worth checking directly if a specific night matters to you.",
    linkHref: "/categories/live-music-restaurants-jupiter-fl",
    linkLabel: "Browse live music restaurants in Jupiter FL",
  },
  {
    slug: "dog-friendly",
    question: "Are there dog-friendly restaurants in Jupiter, FL?",
    answer:
      "Yes - we've confirmed a number of Jupiter-area restaurants that welcome dogs in their outdoor seating, mostly clustered around waterfront and marina settings like U-Tiki Beach, Jetty's, and Dive Bar. Policies can vary by day and how busy the patio is, so it's worth calling ahead if bringing your dog is the main plan.",
    linkHref: "/categories/dog-friendly-restaurants-jupiter-fl",
    linkLabel: "Browse dog-friendly restaurants in Jupiter FL",
  },
  {
    slug: "tiki-bars",
    question: "Where are the tiki bars in Jupiter, FL?",
    answer:
      "The best-known ones are around the Jupiter Inlet: Guanabanas, U-Tiki Beach, and Square Grouper, which is 21 and over. Tiki 52 is on the Intracoastal in Tequesta, and The Waterway Cafe in Palm Beach Gardens has both a tiki bar and a floating bar.",
    linkHref: "/categories/tiki-bars-jupiter-fl",
    linkLabel: "Browse tiki bars in Jupiter FL",
  },
  {
    slug: "juno-beach",
    question: "What restaurants are in Juno Beach, FL?",
    answer:
      "Most Juno Beach restaurants are on US Highway 1 near Donald Ross Road. Juno Beach Cafe and Hurricane Cafe serve breakfast and brunch, The Fish House, Ke'e Grill, and Captain Charlie's focus on seafood, AquaSan does sushi, Nick & Johnny's does Italian, and Thirsty Turtle is the casual spot for wings and craft beer.",
    linkHref: "/categories/juno-beach-restaurants",
    linkLabel: "Browse restaurants in Juno Beach FL",
  },
  {
    slug: "coverage-area",
    question: "Does Jupeater cover restaurants outside of Jupiter, like Tequesta or Palm Beach Gardens?",
    answer:
      "Yes. Jupeater covers Jupiter and the surrounding coastal towns, including Tequesta, Juno Beach, and Palm Beach Gardens. You can filter the full restaurant list by neighborhood to see what's nearby in each area.",
    linkHref: "/restaurants",
    linkLabel: "Browse all Jupiter-area restaurants",
  },
  {
    slug: "submit-listing",
    question: "How do I submit or update a restaurant listing on Jupeater?",
    answer:
      "If you run a restaurant in the Jupiter area and want to be added to Jupeater, or need to correct details on an existing listing, use our submission form and we'll review it.",
    linkHref: "/submit",
    linkLabel: "Submit or update a listing",
  },
  {
    slug: "things-to-do",
    question: "What else is there to do in Jupiter, FL besides eating out?",
    answer:
      "Jupeater focuses specifically on restaurants, but our sister site Jupiter FL 360 covers the rest of the area - beaches, parks and nature trails, boating and wildlife viewing, the Jupiter Inlet Lighthouse, and a regularly updated local events calendar.",
    linkHref: "https://www.jupiterfl360.com",
    linkLabel: "Explore things to do in Jupiter FL",
  },
];

export function getFaqs(): FaqItem[] {
  return faqs;
}
