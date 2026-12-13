/*
 * Per-article structured sections (product grids, spotlights, stats, tables).
 *
 * Extracted from the article template verbatim so other routes can read it.
 * The blog and home cards derive their "from $X" price from the product-grid
 * items here, which is why this is data rather than markup.
 */
export interface CustomSection {
  type: "product-grid" | "checklist" | "callout" | "stats" | "spotlight" | "tips" | "table" | "hack-list";
  title?: string;
  subtitle?: string;
  icon?: string;
  items?: Array<{ label: string; link?: string; icon?: string; category?: string; asin?: string }>;
  checkItems?: string[];
  calloutType?: "save" | "splurge" | "tip" | "warning";
  calloutTitle?: string;
  calloutBody?: string;
  stats?: Array<{ value: string; label: string }>;
  spotlightItem?: { name: string; asin?: string; why: string; category: string };
  tips?: Array<{ title: string; body: string }>;
  rows?: string[][];
}

export const ARTICLE_CUSTOM_SECTIONS: Record<string, CustomSection[]> = {
  "camping-meal-plan-family-week": [
    {
      type: "product-grid",
      title: "A Week-Long Camping Meal Plan for a Family on a Budget — Quick Comparison",
      items: [
        { label: "Travel Utensils with Case", category: "", icon: "🏕️", asin: "B0CGV18G25", link: "https://www.amazon.com/dp/B0CGV18G25?tag=camprally-20" },
        { label: "Quaker Instant Oatmeal", category: "", icon: "🏕️", asin: "B01KMHY4KM", link: "https://www.amazon.com/dp/B01KMHY4KM?tag=camprally-20" },
        { label: "Quaker Instant Oatmeal Express Cups", category: "", icon: "🏕️", asin: "B01M3RZBFH", link: "https://www.amazon.com/dp/B01M3RZBFH?tag=camprally-20" },
        { label: "Mountain House Beef Stroganoff with Noodles", category: "", icon: "🏕️", asin: "B084NYCH6C", link: "https://www.amazon.com/dp/B084NYCH6C?tag=camprally-20" },
        { label: "Campbell's Chunky Sirloin Burger with Country Vegetables", category: "", icon: "🏕️", asin: "B0B81RM16F", link: "https://www.amazon.com/dp/B0B81RM16F?tag=camprally-20" },
        { label: "Mountain House Chicken & Mashed Potato Dinner Gluten", category: "", icon: "🏕️", asin: "B08QXYDQRL", link: "https://www.amazon.com/dp/B08QXYDQRL?tag=camprally-20" },
      ]
    },
  ],
  "best-dog-camping-gear-budget": [
    {
      type: "product-grid",
      title: "Best Budget Camping Gear for Dogs — Quick Comparison",
      items: [
        { label: "Earth Rated Dog Poop Bags for Dogs", category: "", icon: "🏕️", asin: "B0088LIINY", link: "https://www.amazon.com/dp/B0088LIINY?tag=camprally-20" },
        { label: "Modoker Weekend Dog Travel Bag Set with 2 Food Bags", category: "", icon: "🏕️", asin: "B08CTVFN15", link: "https://www.amazon.com/dp/B08CTVFN15?tag=camprally-20" },
        { label: "Original Doggy Bag®", category: "", icon: "🏕️", asin: "B09GQRK5GL", link: "https://www.amazon.com/dp/B09GQRK5GL?tag=camprally-20" },
        { label: "6 Set Dog Travel Bag", category: "", icon: "🏕️", asin: "B08XJ2QLZ2", link: "https://www.amazon.com/dp/B08XJ2QLZ2?tag=camprally-20" },
        { label: "ARCA PET Dog First Aid Kit", category: "", icon: "🏕️", asin: "B097PLDD92", link: "https://www.amazon.com/dp/B097PLDD92?tag=camprally-20" },
        { label: "Wilderdog Dog Bandana with Lightweight Quick Drying", category: "", icon: "🏕️", asin: "B0C5KBDBLL", link: "https://www.amazon.com/dp/B0C5KBDBLL?tag=camprally-20" },
      ]
    },
  ],
  "best-kids-camping-gear-budget": [
    {
      type: "product-grid",
      title: "Best Budget Camping Gear for Kids — Quick Comparison",
      items: [
        { label: "Wise Owl Outfitters Kids Hammock", category: "", icon: "🏕️", asin: "B0734L94D2", link: "https://www.amazon.com/dp/B0734L94D2?tag=camprally-20" },
        { label: "Campfire Stories Deck--For Kids!: Storytelling Games", category: "", icon: "🏕️", asin: "1680515756", link: "https://www.amazon.com/dp/1680515756?tag=camprally-20" },
        { label: "EverBrite 6-Pack Mini Flashlights", category: "", icon: "🏕️", asin: "B071SJ6NBS", link: "https://www.amazon.com/dp/B071SJ6NBS?tag=camprally-20" },
        { label: "Rock Painting Kit- Glow in The Dark Rock Kit", category: "", icon: "🏕️", asin: "B08HD89CX6", link: "https://www.amazon.com/dp/B08HD89CX6?tag=camprally-20" },
        { label: "Meland Camping Play Set for Children 3-6", category: "", icon: "🏕️", asin: "B07Q4NFMNS", link: "https://www.amazon.com/dp/B07Q4NFMNS?tag=camprally-20" },
        { label: "EverBrite Headlamp", category: "", icon: "🏕️", asin: "B09W9FJWJ5", link: "https://www.amazon.com/dp/B09W9FJWJ5?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-games-family": [
    {
      type: "product-grid",
      title: "Best Camping Games for Families — Screen-Free Fun at the Campsite — Quick Comparison",
      items: [
        { label: "Bananagrams Classic Word Game", category: "", icon: "🏕️", asin: "1932188126", link: "https://www.amazon.com/dp/1932188126?tag=camprally-20" },
        { label: "Taco Cat Goat Cheese Pizza Card Game", category: "", icon: "🏕️", asin: "B077Z1R28P", link: "https://www.amazon.com/dp/B077Z1R28P?tag=camprally-20" },
        { label: "Regal Games Card Games for Kids", category: "", icon: "🏕️", asin: "B07JQ5W878", link: "https://www.amazon.com/dp/B07JQ5W878?tag=camprally-20" },
        { label: "Bicycle Rider Back Playing Cards", category: "", icon: "🏕️", asin: "B09SDKSXLZ", link: "https://www.amazon.com/dp/B09SDKSXLZ?tag=camprally-20" },
        { label: "The Chameleon Board Game: Award-Winning Catch The Traitors", category: "", icon: "🏕️", asin: "B09S3ZJJRM", link: "https://www.amazon.com/dp/B09S3ZJJRM?tag=camprally-20" },
        { label: "Mount Cleverest® Original Edition", category: "", icon: "🏕️", asin: "B0B6B25BKW", link: "https://www.amazon.com/dp/B0B6B25BKW?tag=camprally-20" },
      ]
    },
  ],
  "best-day-hiking-packs-under-50": [
    {
      type: "product-grid",
      title: "Best Day Hiking Backpacks Under $50 — Quick Comparison",
      items: [
        { label: "QT&QY 25L/45L Military Tactical Backpack For Men Molle", category: "", icon: "🏕️", asin: "B0CD4KM2P3", link: "https://www.amazon.com/dp/B0CD4KM2P3?tag=camprally-20" },
        { label: "Military Tactical Backpack for Men Waterproof Daypack 3 Day", category: "", icon: "🏕️", asin: "B0D5YXZD6R", link: "https://www.amazon.com/dp/B0D5YXZD6R?tag=camprally-20" },
        { label: "SKYSPER 15L/20L Foldable Hiking Backpack Lightweight", category: "", icon: "🏕️", asin: "B0CYFHVC7P", link: "https://www.amazon.com/dp/B0CYFHVC7P?tag=camprally-20" },
        { label: "ZOMAKE Lightweight Packable Backpack", category: "", icon: "🏕️", asin: "B01DNGEHP6", link: "https://www.amazon.com/dp/B01DNGEHP6?tag=camprally-20" },
        { label: "SOG Specialty Knives & Tools Ninja Tactical Daypack Backpack", category: "", icon: "🏕️", asin: "B0131SE0KI", link: "https://www.amazon.com/dp/B0131SE0KI?tag=camprally-20" },
        { label: "SKYSPER Small Hiking Backpack", category: "", icon: "🏕️", asin: "B09XK4KGH6", link: "https://www.amazon.com/dp/B09XK4KGH6?tag=camprally-20" },
      ]
    },
  ],
  "best-backpacking-tents-under-150": [
    {
      type: "product-grid",
      title: "Best Budget Backpacking Tents Under $150 — Quick Comparison",
      items: [
        { label: "2/4 Person Camping Tent Lightweight Waterproof Backpacking", category: "", icon: "🏕️", asin: "B07NVDNX3Q", link: "https://www.amazon.com/dp/B07NVDNX3Q?tag=camprally-20" },
        { label: "Naturehike Mongar 2 Person Backpacking Tent", category: "", icon: "🏕️", asin: "B093W1QPX7", link: "https://www.amazon.com/dp/B093W1QPX7?tag=camprally-20" },
        { label: "Kelty Late Start 2P Backpacking Tent", category: "", icon: "🏕️", asin: "B0CSDZ3R4S", link: "https://www.amazon.com/dp/B0CSDZ3R4S?tag=camprally-20" },
        { label: "Clostnature 1/1.5/2/3/4/6 Person Lightweight Backpacking", category: "", icon: "🏕️", asin: "B07D4J3J2R", link: "https://www.amazon.com/dp/B07D4J3J2R?tag=camprally-20" },
        { label: "Naturehike Cloud-Up 2 Person Tent Lightweight Backpacking", category: "", icon: "🏕️", asin: "B0DJX7RT3H", link: "https://www.amazon.com/dp/B0DJX7RT3H?tag=camprally-20" },
        { label: "Kelty Grand Mesa Backpacking Tent", category: "", icon: "🏕️", asin: "B082P6RMBC", link: "https://www.amazon.com/dp/B082P6RMBC?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-sleeping-bags-under-50": [
    {
      type: "product-grid",
      title: "Best Camping Sleeping Bags Under $50 — Cheap Bags That Aren't Junk — Quick Comparison",
      items: [
        { label: "Coleman Kids 45°F Sleeping Bag", category: "", icon: "🏕️", asin: "B0CVSGRFW8", link: "https://www.amazon.com/dp/B0CVSGRFW8?tag=camprally-20" },
        { label: "MalloMe Sleeping Bags for Adults Cold Weather & Warm", category: "", icon: "🏕️", asin: "B077XQDZW4", link: "https://www.amazon.com/dp/B077XQDZW4?tag=camprally-20" },
        { label: "Sleeping Bags for Adults Backpacking Lightweight Waterproof", category: "", icon: "🏕️", asin: "B08DQQ6N95", link: "https://www.amazon.com/dp/B08DQQ6N95?tag=camprally-20" },
        { label: "Sportneer Sleeping Bag", category: "", icon: "🏕️", asin: "B0DQNPR4VD", link: "https://www.amazon.com/dp/B0DQNPR4VD?tag=camprally-20" },
        { label: "REDCAMP Cotton Flannel Sleeping Bag for Camping Backpacking", category: "", icon: "🏕️", asin: "B01N7RG05E", link: "https://www.amazon.com/dp/B01N7RG05E?tag=camprally-20" },
        { label: "Sleeping Bags for Adults & Kids", category: "", icon: "🏕️", asin: "B08QJCBG4C", link: "https://www.amazon.com/dp/B08QJCBG4C?tag=camprally-20" },
      ]
    },
  ],
  "how-to-keep-water-from-freezing-camping": [
    {
      type: "product-grid",
      title: "How to Keep Water From Freezing When Winter Camping — Quick Comparison",
      items: [
        { label: "YETI Rambler 20 oz Stainless Steel Vacuum Insulated Tumbler", category: "", icon: "🏕️", asin: "B07FM5HLMF", link: "https://www.amazon.com/dp/B07FM5HLMF?tag=camprally-20" },
        { label: "YETI Rambler 36 oz Bottle", category: "", icon: "🏕️", asin: "B0842S75K7", link: "https://www.amazon.com/dp/B0842S75K7?tag=camprally-20" },
        { label: "YETI Rambler 26 oz Bottle", category: "", icon: "🏕️", asin: "B0842S56G8", link: "https://www.amazon.com/dp/B0842S56G8?tag=camprally-20" },
        { label: "Takeya Actives Stainless Steel Water Bottle", category: "", icon: "🏕️", asin: "B071WYHFC9", link: "https://www.amazon.com/dp/B071WYHFC9?tag=camprally-20" },
        { label: "64oz Insulated Water Bottle Leak Proof with Carrier Bag", category: "", icon: "🏕️", asin: "B0H6N6WRHK", link: "https://www.amazon.com/dp/B0H6N6WRHK?tag=camprally-20" },
        { label: "STANLEY Quencher H2.0 Flow State Tumbler", category: "", icon: "🏕️", asin: "B0CRMWHW47", link: "https://www.amazon.com/dp/B0CRMWHW47?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-beanies-neck-gaiters": [
    {
      type: "product-grid",
      title: "Best Beanies and Neck Gaiters for Cold Camping Nights — Quick Comparison",
      items: [
        { label: "Carhartt Men's Iconic A18 Watch Cap Beanie", category: "", icon: "🏕️", asin: "B01C3LW2KO", link: "https://www.amazon.com/dp/B01C3LW2KO?tag=camprally-20" },
        { label: "Carhartt Men's Knit Beanie", category: "", icon: "🏕️", asin: "B003E7GUZU", link: "https://www.amazon.com/dp/B003E7GUZU?tag=camprally-20" },
        { label: "Carhartt Men's Fleece Hat", category: "", icon: "🏕️", asin: "B002G9UEJK", link: "https://www.amazon.com/dp/B002G9UEJK?tag=camprally-20" },
        { label: "Wmcaps Winter Beanie for Men Women", category: "", icon: "🏕️", asin: "B0BBZWVRTZ", link: "https://www.amazon.com/dp/B0BBZWVRTZ?tag=camprally-20" },
        { label: "Wmcaps Winter Beanie with Brim & Ear Flaps", category: "", icon: "🏕️", asin: "B0DKJVJW2Q", link: "https://www.amazon.com/dp/B0DKJVJW2Q?tag=camprally-20" },
        { label: "Winter Beanie Hat for Men Women: Warm Fleece Lined Knit", category: "", icon: "🏕️", asin: "B09CTDTQ1D", link: "https://www.amazon.com/dp/B09CTDTQ1D?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-snowshoes": [
    {
      type: "product-grid",
      title: "Best Budget Snowshoes for Beginners — Quick Comparison",
      items: [
        { label: "Tubbs Mountianeer", category: "", icon: "🏕️", asin: "B07W4S9SYD", link: "https://www.amazon.com/dp/B07W4S9SYD?tag=camprally-20" },
        { label: "MSR Lightning Ascent", category: "", icon: "🏕️", asin: "B07W7N3H9Z", link: "https://www.amazon.com/dp/B07W7N3H9Z?tag=camprally-20" },
        { label: "Cimkiz Crampons Ice Cleats Traction Snow Grips for Boots", category: "", icon: "🏕️", asin: "B07H4H7MKR", link: "https://www.amazon.com/dp/B07H4H7MKR?tag=camprally-20" },
        { label: "Tubbs, Wayfinder Snowshoe - Men's", category: "", icon: "🏕️", asin: "B087WDXJS4", link: "https://www.amazon.com/dp/B087WDXJS4?tag=camprally-20" },
        { label: "G2 21/25/30/36 Inches Light Weight Snowshoes with Trekking", category: "", icon: "🏕️", asin: "B076JD9P2Z", link: "https://www.amazon.com/dp/B076JD9P2Z?tag=camprally-20" },
        { label: "Wildhorn Outfitters Sawtooth Snow Shoes Women", category: "", icon: "🏕️", asin: "B076VW9276", link: "https://www.amazon.com/dp/B076VW9276?tag=camprally-20" },
      ]
    },
  ],
  "best-microspikes-traction-cleats": [
    {
      type: "product-grid",
      title: "Best Budget Microspikes and Traction Cleats for Winter Trails — Quick Comparison",
      items: [
        { label: "Kahtoola MICROspikes Ghost Footwear Traction for Winter", category: "", icon: "🏕️", asin: "B0F8YKD6MG", link: "https://www.amazon.com/dp/B0F8YKD6MG?tag=camprally-20" },
        { label: "ICETRAX V3 Tungsten Crampons", category: "", icon: "🏕️", asin: "B07ZJP9GG4", link: "https://www.amazon.com/dp/B07ZJP9GG4?tag=camprally-20" },
        { label: "Kahtoola MICROspikes Footwear Traction for Winter", category: "", icon: "🏕️", asin: "B00RXXJ0V2", link: "https://www.amazon.com/dp/B00RXXJ0V2?tag=camprally-20" },
        { label: "Kahtoola 1st Gen NANOspikes Footwear Traction for ICY Winter", category: "", icon: "🏕️", asin: "B08D675YK3", link: "https://www.amazon.com/dp/B08D675YK3?tag=camprally-20" },
        { label: "Kahtoola EXOspikes Footwear Traction for Winter Hiking", category: "", icon: "🏕️", asin: "B08C2GMD6L", link: "https://www.amazon.com/dp/B08C2GMD6L?tag=camprally-20" },
        { label: "Hillsound Trail Crampon I Ice Cleat Traction System", category: "", icon: "🏕️", asin: "B004BNF2UU", link: "https://www.amazon.com/dp/B004BNF2UU?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-coolers-with-wheels": [
    {
      type: "product-grid",
      title: "Best Wheeled Camping Coolers — Rolling Cold Storage That Survives Gravel — Quick Comparison",
      items: [
        { label: "YETI Tundra Haul Portable Wheeled Cooler", category: "", icon: "🏕️", asin: "B0842C5WVB", link: "https://www.amazon.com/dp/B0842C5WVB?tag=camprally-20" },
        { label: "Igloo Tag Along Too Coolers", category: "", icon: "🏕️", asin: "B0GH3PX1VN", link: "https://www.amazon.com/dp/B0GH3PX1VN?tag=camprally-20" },
        { label: "RTIC 72 QT Ultra-Light Wheeled Hard Cooler", category: "", icon: "🏕️", asin: "B0FV973WL5", link: "https://www.amazon.com/dp/B0FV973WL5?tag=camprally-20" },
        { label: "Titan Zipperless HardBody Cooler", category: "", icon: "🏕️", asin: "B0BLM3MK31", link: "https://www.amazon.com/dp/B0BLM3MK31?tag=camprally-20" },
        { label: "Coleman Chiller 9/16/30/48/60qt Cooler", category: "", icon: "🏕️", asin: "B0GFP3WZ74", link: "https://www.amazon.com/dp/B0GFP3WZ74?tag=camprally-20" },
        { label: "Igloo Hard Cooler", category: "", icon: "🏕️", asin: "B08G56RPVG", link: "https://www.amazon.com/dp/B08G56RPVG?tag=camprally-20" },
      ]
    },
  ],
  "rent-vs-buy-camping-gear": [
    {
      type: "product-grid",
      title: "Rent vs Buy Camping Gear — What to Borrow First and What to Own — Quick Comparison",
      items: [
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", asin: "B006QF3TW4", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "Fiskars X7 Small Hatchet Axe 14\"", category: "", icon: "🏕️", asin: "B0002YTO7E", link: "https://www.amazon.com/dp/B0002YTO7E?tag=camprally-20" },
        { label: "Travel Utensils with Case", category: "", icon: "🏕️", asin: "B0CGV18G25", link: "https://www.amazon.com/dp/B0CGV18G25?tag=camprally-20" },
        { label: "Mini First Aid Kit", category: "", icon: "🏕️", asin: "B0DB794BKQ", link: "https://www.amazon.com/dp/B0DB794BKQ?tag=camprally-20" },
        { label: "DUDE Wipes Unscented Adult Flushable Wet Wipes", category: "", icon: "🏕️", asin: "B010NE2XPC", link: "https://www.amazon.com/dp/B010NE2XPC?tag=camprally-20" },
        { label: "SZHLUX Camping Hammock Double & Single Portable Hammocks", category: "", icon: "🏕️", asin: "B09VGNJTPW", link: "https://www.amazon.com/dp/B09VGNJTPW?tag=camprally-20" },
      ]
    },
  ],
  "how-to-sleep-better-camping": [
    {
      type: "product-grid",
      title: "How to Sleep Better Camping — Fixes for the Five Things Keeping You Awake — Quick Comparison",
      items: [
        { label: "Coleman Sundome Camping Tent with Rainfly", category: "", icon: "🏕️", asin: "B0D7QFZNS7", link: "https://www.amazon.com/dp/B0D7QFZNS7?tag=camprally-20" },
        { label: "ONETIGRIS SUPRAGRIS Camping Cot", category: "", icon: "🏕️", asin: "B0F4WYQ22B", link: "https://www.amazon.com/dp/B0F4WYQ22B?tag=camprally-20" },
        { label: "OGERY Self-Inflating Sleeping Pad", category: "", icon: "🏕️", asin: "B0FXX7VX7N", link: "https://www.amazon.com/dp/B0FXX7VX7N?tag=camprally-20" },
        { label: "Double Sleeping Bags for Adults Camping with 2 Pillows Queen", category: "", icon: "🏕️", asin: "B0GRV6WZDT", link: "https://www.amazon.com/dp/B0GRV6WZDT?tag=camprally-20" },
        { label: "MalloMe Sleeping Bags for Adults Cold Weather & Warm", category: "", icon: "🏕️", asin: "B077XQDZW4", link: "https://www.amazon.com/dp/B077XQDZW4?tag=camprally-20" },
        { label: "MARCHWAY Ultralight Folding Camping Cot Bed", category: "", icon: "🏕️", asin: "B08215YSYD", link: "https://www.amazon.com/dp/B08215YSYD?tag=camprally-20" },
      ]
    },
  ],
  "camping-budget-breakdown": [
    {
      type: "product-grid",
      title: "Camping on a Budget — Where the Money Actually Goes — Quick Comparison",
      items: [
        { label: "Camping Journal", category: "", icon: "🏕️", asin: "B0CL6GQL3H", link: "https://www.amazon.com/dp/B0CL6GQL3H?tag=camprally-20" },
        { label: "Collapsible Portable Ultra Bright LED Camping Lantern 1500", category: "", icon: "🏕️", asin: "B0GL1TGW1S", link: "https://www.amazon.com/dp/B0GL1TGW1S?tag=camprally-20" },
        { label: "Kootek Camping Hammock 400lbs Capacity Outdoor Camping", category: "", icon: "🏕️", asin: "B07X5G3BKZ", link: "https://www.amazon.com/dp/B07X5G3BKZ?tag=camprally-20" },
        { label: "SZHLUX Camping Hammock Double & Single Portable Hammocks", category: "", icon: "🏕️", asin: "B0BKLBCQ3W", link: "https://www.amazon.com/dp/B0BKLBCQ3W?tag=camprally-20" },
        { label: "UCO Camping Mess Kit with Bowl", category: "", icon: "🏕️", asin: "B083YYS862", link: "https://www.amazon.com/dp/B083YYS862?tag=camprally-20" },
        { label: "Portable Camping Kitchen Utensil Set-27 Piece Cookware Kit", category: "", icon: "🏕️", asin: "B09B4HCTC1", link: "https://www.amazon.com/dp/B09B4HCTC1?tag=camprally-20" },
      ]
    },
  ],
  "how-to-plan-a-camping-trip": [
    {
      type: "product-grid",
      title: "How to Plan a Camping Trip — A Step-by-Step Guide for Your First One — Quick Comparison",
      items: [
        { label: "Camping Journal & RV Travel Logbook", category: "", icon: "🏕️", asin: "171894943X", link: "https://www.amazon.com/dp/171894943X?tag=camprally-20" },
        { label: "Camping Journal: Family RV Travel Logbook / Memory Book", category: "", icon: "🏕️", asin: "B08BDK52GH", link: "https://www.amazon.com/dp/B08BDK52GH?tag=camprally-20" },
        { label: "Camping Journal", category: "", icon: "🏕️", asin: "B0CL6GQL3H", link: "https://www.amazon.com/dp/B0CL6GQL3H?tag=camprally-20" },
        { label: "Clever Fox Camping Journal", category: "", icon: "🏕️", asin: "B0C43L2921", link: "https://www.amazon.com/dp/B0C43L2921?tag=camprally-20" },
        { label: "And So The Adventure Begins: Camping Journal & RV Logbook", category: "", icon: "🏕️", asin: "B086PVR9K2", link: "https://www.amazon.com/dp/B086PVR9K2?tag=camprally-20" },
        { label: "Heveboik Camping Journal and RV Travel Log Book", category: "", icon: "🏕️", asin: "B0D57CT8NJ", link: "https://www.amazon.com/dp/B0D57CT8NJ?tag=camprally-20" },
      ]
    },
  ],
  "beginner-camping-checklist": [
    {
      type: "product-grid",
      title: "The Beginner Camping Checklist — Everything You Need, Nothing You Don't — Quick Comparison",
      items: [
        { label: "Packing List", category: "", icon: "🏕️", asin: "1441331913", link: "https://www.amazon.com/dp/1441331913?tag=camprally-20" },
        { label: "Ultimate RV Equipment Checklist", category: "", icon: "🏕️", asin: "B08FBT681W", link: "https://www.amazon.com/dp/B08FBT681W?tag=camprally-20" },
        { label: "Heveboik Camping Journal and RV Travel Log Book", category: "", icon: "🏕️", asin: "B0D57CT8NJ", link: "https://www.amazon.com/dp/B0D57CT8NJ?tag=camprally-20" },
        { label: "Where Should We Camp Next?: A 50-State Guide to Amazing", category: "", icon: "🏕️", asin: "1728221692", link: "https://www.amazon.com/dp/1728221692?tag=camprally-20" },
        { label: "Zonon 1 Pack Rv Checklist Board to Do List Boards Plastic", category: "", icon: "🏕️", asin: "B09DL27TRV", link: "https://www.amazon.com/dp/B09DL27TRV?tag=camprally-20" },
        { label: "Zonon 2 Pack Rv Checklist Board to Do List Boards Plastic", category: "", icon: "🏕️", asin: "B0FG26947G", link: "https://www.amazon.com/dp/B0FG26947G?tag=camprally-20" },
      ]
    },
  ],
  "first-day-hike-guide": [
    {
      type: "product-grid",
      title: "First Day Hikes — How to Start the New Year on a Trail — Quick Comparison",
      items: [
        { label: "Kahtoola MICROspikes Footwear Traction for Winter", category: "", icon: "🏕️", asin: "B00RXXJ0V2", link: "https://www.amazon.com/dp/B00RXXJ0V2?tag=camprally-20" },
        { label: "H Hillsound Hillsound Trail Crampon I Ice Cleat Traction", category: "", icon: "🏕️", asin: "B004BN7FDM", link: "https://www.amazon.com/dp/B004BN7FDM?tag=camprally-20" },
        { label: "MQELONG Merino Wool Socks for Women Hiking Thermal Winter", category: "", icon: "🏕️", asin: "B0CJ2WPMCQ", link: "https://www.amazon.com/dp/B0CJ2WPMCQ?tag=camprally-20" },
        { label: "Cimkiz Crampons Ice Cleats Traction Snow Grips for Boots", category: "", icon: "🏕️", asin: "B07H4H7MKR", link: "https://www.amazon.com/dp/B07H4H7MKR?tag=camprally-20" },
        { label: "Jeasona Wool Socks for Women Warm Winter Thermal Thick Gifts", category: "", icon: "🏕️", asin: "B07G977481", link: "https://www.amazon.com/dp/B07G977481?tag=camprally-20" },
        { label: "TrailHeads Women's Trailblazer Fleece Ponytail Winter Hat", category: "", icon: "🏕️", asin: "B01IAHUOBY", link: "https://www.amazon.com/dp/B01IAHUOBY?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-gifts-under-100": [
    {
      type: "product-grid",
      title: "Best Camping Gifts Under $100 — Gear They'll Actually Use — Quick Comparison",
      items: [
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", asin: "B006QF3TW4", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "The Camping Logbook", category: "", icon: "🏕️", asin: "1441326499", link: "https://www.amazon.com/dp/1441326499?tag=camprally-20" },
        { label: "Outdoors Socks Hiking Camping Gift for Nature Lovers Men", category: "", icon: "🏕️", asin: "B085R8591S", link: "https://www.amazon.com/dp/B085R8591S?tag=camprally-20" },
        { label: "Fufendio Camping Gifts for Women", category: "", icon: "🏕️", asin: "B0GXH7SBB1", link: "https://www.amazon.com/dp/B0GXH7SBB1?tag=camprally-20" },
        { label: "Camping Kitchen Towels 16x24 Waffle Weave", category: "", icon: "🏕️", asin: "B0FFMWD7JP", link: "https://www.amazon.com/dp/B0FFMWD7JP?tag=camprally-20" },
        { label: "Hoyle Waterproof Clear Plastic Playing Cards 1 Deck Outdoor", category: "", icon: "🏕️", asin: "B000J3Z7TC", link: "https://www.amazon.com/dp/B000J3Z7TC?tag=camprally-20" },
      ]
    },
  ],
  "best-winter-camping-boots-budget": [
    {
      type: "product-grid",
      title: "Best Budget Winter Boots for Camping — Warm, Waterproof, Not Expensive — Quick Comparison",
      items: [
        { label: "MUCK Men's Mossy Oak® Break Up Country™ Woody Max Boot", category: "", icon: "🏕️", asin: "B01DPPX7E2", link: "https://www.amazon.com/dp/B01DPPX7E2?tag=camprally-20" },
        { label: "MUCK Men's Arctic Pro Insulated Boot", category: "", icon: "🏕️", asin: "B0042ZRKGQ", link: "https://www.amazon.com/dp/B0042ZRKGQ?tag=camprally-20" },
        { label: "DREAM PAIRS Women's Outdoor Winter Snow Boots", category: "", icon: "🏕️", asin: "B09ZLHQ3LX", link: "https://www.amazon.com/dp/B09ZLHQ3LX?tag=camprally-20" },
        { label: "Men's Insulated Winter Snow Boots Waterproof", category: "", icon: "🏕️", asin: "B0FNR3J4FV", link: "https://www.amazon.com/dp/B0FNR3J4FV?tag=camprally-20" },
        { label: "TIDEWE Rubber Work Boots for Men and Women", category: "", icon: "🏕️", asin: "B07Q26X9DN", link: "https://www.amazon.com/dp/B07Q26X9DN?tag=camprally-20" },
        { label: "MUCK Women's Arctic Sport II Tall Boot", category: "", icon: "🏕️", asin: "B00TT382HW", link: "https://www.amazon.com/dp/B00TT382HW?tag=camprally-20" },
      ]
    },
  ],
  "how-to-layer-for-cold-weather-camping": [
    {
      type: "product-grid",
      title: "How to Layer for Cold-Weather Camping — Base, Mid, Shell, Done — Quick Comparison",
      items: [
        { label: "Cuddl Duds Heavyweight 2 Piece Sets Base Layer Thermal", category: "", icon: "🏕️", asin: "B0BV8QGYDY", link: "https://www.amazon.com/dp/B0BV8QGYDY?tag=camprally-20" },
        { label: "Under Armour Men's ColdGear Fitted Mock Long Sleeve Shirt", category: "", icon: "🏕️", asin: "B08LNYD3PX", link: "https://www.amazon.com/dp/B08LNYD3PX?tag=camprally-20" },
        { label: "Dalavch 4/5 Pack Men's Thermal Compression Shirts Long", category: "", icon: "🏕️", asin: "B0CH1BF1X9", link: "https://www.amazon.com/dp/B0CH1BF1X9?tag=camprally-20" },
        { label: "Smartwool Men's Classic Thermal Merino Base Layer Bottom", category: "", icon: "🏕️", asin: "B08BDGX8RC", link: "https://www.amazon.com/dp/B08BDGX8RC?tag=camprally-20" },
        { label: "Cuddl Duds Lightweight 2 Piece Active Base Layer Matching", category: "", icon: "🏕️", asin: "B0GC8TL1NY", link: "https://www.amazon.com/dp/B0GC8TL1NY?tag=camprally-20" },
        { label: "Mens Thermal Underwear Set Fleece Lined Long Johns Base", category: "", icon: "🏕️", asin: "B0FMJM2WS2", link: "https://www.amazon.com/dp/B0FMJM2WS2?tag=camprally-20" },
      ]
    },
  ],
  "best-fleece-jackets-camping-under-50": [
    {
      type: "product-grid",
      title: "Best Fleece Jackets for Camping Under $50 — The Midlayer That Does the Work — Quick Comparison",
      items: [
        { label: "Columbia Youth Steens Mt II Fleece", category: "", icon: "🏕️", asin: "B00AJ32SDU", link: "https://www.amazon.com/dp/B00AJ32SDU?tag=camprally-20" },
        { label: "Columbia Men's Steens Mountain Full Zip 2.0", category: "", icon: "🏕️", asin: "B0076R6L58", link: "https://www.amazon.com/dp/B0076R6L58?tag=camprally-20" },
        { label: "Tommy Hilfiger Men's Classic Zip Front Polar Fleece Jacket", category: "", icon: "🏕️", asin: "B01MZAZED4", link: "https://www.amazon.com/dp/B01MZAZED4?tag=camprally-20" },
        { label: "adidas Men's Terrex Multi Essentials Half-zip Fleece Hiking", category: "", icon: "🏕️", asin: "B0D4PHQTX4", link: "https://www.amazon.com/dp/B0D4PHQTX4?tag=camprally-20" },
        { label: "Columbia Women's Benton Springs Full Zip", category: "", icon: "🏕️", asin: "B003NX8CKG", link: "https://www.amazon.com/dp/B003NX8CKG?tag=camprally-20" },
        { label: "Amazon Essentials Men's Sherpa-Lined Full-Zip Fleece Hoodie", category: "", icon: "🏕️", asin: "B079PK1XTS", link: "https://www.amazon.com/dp/B079PK1XTS?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-string-lights": [
    {
      type: "product-grid",
      title: "Best Camping String Lights — Rechargeable Ambience That Lasts the Night — Quick Comparison",
      items: [
        { label: "Outdoor String Lights", category: "", icon: "🏕️", asin: "B09TGSQKRF", link: "https://www.amazon.com/dp/B09TGSQKRF?tag=camprally-20" },
        { label: "2Pack Camping String Lights", category: "", icon: "🏕️", asin: "B0DRX3BQD4", link: "https://www.amazon.com/dp/B0DRX3BQD4?tag=camprally-20" },
        { label: "2-Pack Camping String Lights 4 in 1", category: "", icon: "🏕️", asin: "B0FX11VB38", link: "https://www.amazon.com/dp/B0FX11VB38?tag=camprally-20" },
        { label: "Camping String Lights", category: "", icon: "🏕️", asin: "B0FWZY49LW", link: "https://www.amazon.com/dp/B0FWZY49LW?tag=camprally-20" },
        { label: "Brightech Ambience Pro USB Powered String Lights", category: "", icon: "🏕️", asin: "B07SW6Y6D3", link: "https://www.amazon.com/dp/B07SW6Y6D3?tag=camprally-20" },
        { label: "Tenmiro 200FT Outdoor String Lights", category: "", icon: "🏕️", asin: "B0CQXP923Q", link: "https://www.amazon.com/dp/B0CQXP923Q?tag=camprally-20" },
      ]
    },
  ],
  "thanksgiving-camping-guide": [
    {
      type: "product-grid",
      title: "Thanksgiving Camping — Cooking a Holiday Meal at a Campsite — Quick Comparison",
      items: [
        { label: "Family Fun Thanksgiving Activity Poster", category: "", icon: "🏕️", asin: "B0CFKNSNVN", link: "https://www.amazon.com/dp/B0CFKNSNVN?tag=camprally-20" },
        { label: "Thanksgiving Crafts for Kids", category: "", icon: "🏕️", asin: "B0D8KWHPM5", link: "https://www.amazon.com/dp/B0D8KWHPM5?tag=camprally-20" },
        { label: "Gobble Gobble Mad Libs: World's Greatest Word Game About", category: "", icon: "🏕️", asin: "0843172924", link: "https://www.amazon.com/dp/0843172924?tag=camprally-20" },
        { label: "Make-a-Turkey Stickers Thanksgiving Party Favors Supplies", category: "", icon: "🏕️", asin: "B0C85ZRJ8L", link: "https://www.amazon.com/dp/B0C85ZRJ8L?tag=camprally-20" },
        { label: "Ogrmar 2PCS Plush Turkey Hat Funny Turkey Headwear", category: "", icon: "🏕️", asin: "B0D69WKFHJ", link: "https://www.amazon.com/dp/B0D69WKFHJ?tag=camprally-20" },
        { label: "Heated Padded Double Camping Chair with 2 in 1 Carry Bag", category: "", icon: "🏕️", asin: "B0H8SV2MBX", link: "https://www.amazon.com/dp/B0H8SV2MBX?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-dish-washing-setup": [
    {
      type: "product-grid",
      title: "Camp Dishwashing on a Budget — The Three-Bin Setup and Leave No Trace — Quick Comparison",
      items: [
        { label: "Tiawudi 2 Pack Collapsible Sink with 2.25 Gal / 8.5L Each", category: "", icon: "🏕️", asin: "B07VF44XFS", link: "https://www.amazon.com/dp/B07VF44XFS?tag=camprally-20" },
        { label: "2.4Gal Collapsible Dish Basin with Drain Plug", category: "", icon: "🏕️", asin: "B0CRVV9HVG", link: "https://www.amazon.com/dp/B0CRVV9HVG?tag=camprally-20" },
        { label: "2 Pack Collapsible Sink with 2.25 Gal / 8.5L Each", category: "", icon: "🏕️", asin: "B08DTPTYW6", link: "https://www.amazon.com/dp/B08DTPTYW6?tag=camprally-20" },
        { label: "Collapsible Wash Basin", category: "", icon: "🏕️", asin: "B0CMQK83TV", link: "https://www.amazon.com/dp/B0CMQK83TV?tag=camprally-20" },
        { label: "OXO Outdoor Kitchen Gear Wash", category: "", icon: "🏕️", asin: "B0CZ7J4BR9", link: "https://www.amazon.com/dp/B0CZ7J4BR9?tag=camprally-20" },
        { label: "Collapsible Dish Basin with Drain Plug", category: "", icon: "🏕️", asin: "B09MQM1XG1", link: "https://www.amazon.com/dp/B09MQM1XG1?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-thermoses-under-30": [
    {
      type: "product-grid",
      title: "Best Camping Thermoses Under $30 — Hot Coffee at Dawn, Hot Soup at Dusk — Quick Comparison",
      items: [
        { label: "STANLEY Heritage Classic Vacuum 1.1 qt Bottle with Handle", category: "", icon: "🏕️", asin: "B000FZX93K", link: "https://www.amazon.com/dp/B000FZX93K?tag=camprally-20" },
        { label: "Thermos 16oz Compact Stainless Steel Beverage Bottle", category: "", icon: "🏕️", asin: "B00JFB2RA6", link: "https://www.amazon.com/dp/B00JFB2RA6?tag=camprally-20" },
        { label: "THERMOS Stainless King Vacuum-Insulated Compact Bottle", category: "", icon: "🏕️", asin: "B01DZQT0CE", link: "https://www.amazon.com/dp/B01DZQT0CE?tag=camprally-20" },
        { label: "RAYMYLO Insulated Water Bottle 40 oz", category: "", icon: "🏕️", asin: "B0CBLY5GWQ", link: "https://www.amazon.com/dp/B0CBLY5GWQ?tag=camprally-20" },
        { label: "THERMOS Stainless King Food Jar with Bowl", category: "", icon: "🏕️", asin: "B0H31NZNZ5", link: "https://www.amazon.com/dp/B0H31NZNZ5?tag=camprally-20" },
        { label: "STANLEY Adventure To-Go Vacuum Bottle", category: "", icon: "🏕️", asin: "B0D4FG7KZ1", link: "https://www.amazon.com/dp/B0D4FG7KZ1?tag=camprally-20" },
      ]
    },
  ],
  "best-camp-shoes-slippers-budget": [
    {
      type: "product-grid",
      title: "Best Budget Camp Shoes and Booties — What to Wear Once the Boots Come Off — Quick Comparison",
      items: [
        { label: "The North Face Thermoball™ Traction Bootie", category: "", icon: "🏕️", asin: "B0971CCLJX", link: "https://www.amazon.com/dp/B0971CCLJX?tag=camprally-20" },
        { label: "Premium Disposable Boot & Shoe Covers Booties", category: "", icon: "🏕️", asin: "B01CRLCSOK", link: "https://www.amazon.com/dp/B01CRLCSOK?tag=camprally-20" },
        { label: "The North Face Women's Thermoball Traction Winter Bootie", category: "", icon: "🏕️", asin: "B0971DRC4H", link: "https://www.amazon.com/dp/B0971DRC4H?tag=camprally-20" },
        { label: "The North Face Men’s Thermoball Traction Mule V Winter Shoe", category: "", icon: "🏕️", asin: "B0971DTNCC", link: "https://www.amazon.com/dp/B0971DTNCC?tag=camprally-20" },
        { label: "Mens Winter Snow Boots Water Resistant Non Slip Faux Fur", category: "", icon: "🏕️", asin: "B0DC538K8V", link: "https://www.amazon.com/dp/B0DC538K8V?tag=camprally-20" },
        { label: "Mens Merino Wool Crew Socks Thermal and Warm Socks", category: "", icon: "🏕️", asin: "B07F3FFTMK", link: "https://www.amazon.com/dp/B07F3FFTMK?tag=camprally-20" },
      ]
    },
  ],
  "best-hammock-underquilts-budget": [
    {
      type: "product-grid",
      title: "Best Budget Hammock Underquilts — Fixing Cold Butt Syndrome — Quick Comparison",
      items: [
        { label: "Gold Armour Hammock Underquilt for Single Hammocks", category: "", icon: "🏕️", asin: "B07C1XP4RF", link: "https://www.amazon.com/dp/B07C1XP4RF?tag=camprally-20" },
        { label: "Wise Owl Outfitters Hammock Underquilt", category: "", icon: "🏕️", asin: "B08GD3MD7B", link: "https://www.amazon.com/dp/B08GD3MD7B?tag=camprally-20" },
        { label: "onewind 12×10ft Ultralight Camping Hammock Tarp", category: "", icon: "🏕️", asin: "B087BL2S4Y", link: "https://www.amazon.com/dp/B087BL2S4Y?tag=camprally-20" },
        { label: "DD Hammocks Underblanket", category: "", icon: "🏕️", asin: "B00KG9V93C", link: "https://www.amazon.com/dp/B00KG9V93C?tag=camprally-20" },
        { label: "Camping Hammock", category: "", icon: "🏕️", asin: "B07P11P7H4", link: "https://www.amazon.com/dp/B07P11P7H4?tag=camprally-20" },
        { label: "OneTigris Hideout Hammock Underquilt", category: "", icon: "🏕️", asin: "B08936QVJD", link: "https://www.amazon.com/dp/B08936QVJD?tag=camprally-20" },
      ]
    },
  ],
  "camp-table-and-chair-dupes": [
    {
      type: "product-grid",
      title: "Camp Table and Chair Dupes — Budget Alternatives to the Popular Picks — Quick Comparison",
      items: [
        { label: "Coleman Outdoor Folding Table with snap-Together Design", category: "", icon: "🏕️", asin: "B005G0XFEM", link: "https://www.amazon.com/dp/B005G0XFEM?tag=camprally-20" },
        { label: "ALPS Mountaineering Aluminum Roll-Top Camp Table with Fast", category: "", icon: "🏕️", asin: "B09L3HC2W4", link: "https://www.amazon.com/dp/B09L3HC2W4?tag=camprally-20" },
        { label: "Folding Camping Table", category: "", icon: "🏕️", asin: "B0DPW7RFC7", link: "https://www.amazon.com/dp/B0DPW7RFC7?tag=camprally-20" },
        { label: "Camping Table Folding Portable Camp Aluminum Table", category: "", icon: "🏕️", asin: "B0FWJMFRF9", link: "https://www.amazon.com/dp/B0FWJMFRF9?tag=camprally-20" },
        { label: "Portal Outdoor Folding Portable Picnic Camping Table", category: "", icon: "🏕️", asin: "B07R3TFG3R", link: "https://www.amazon.com/dp/B07R3TFG3R?tag=camprally-20" },
        { label: "Portal Camping Table", category: "", icon: "🏕️", asin: "B0D41S7856", link: "https://www.amazon.com/dp/B0D41S7856?tag=camprally-20" },
      ]
    },
  ],
  "best-family-camping-tents-under-200": [
    {
      type: "product-grid",
      title: "Best Family Camping Tents Under $200 — Room for Everyone Without the Big Price — Quick Comparison",
      items: [
        { label: "Coleman Sundome Camping Tent with Rainfly", category: "", icon: "🏕️", asin: "B0D7QFZNS7", link: "https://www.amazon.com/dp/B0D7QFZNS7?tag=camprally-20" },
        { label: "FanttikOutdoor 4/6/8/10 Person Instant Tent for Camping", category: "", icon: "🏕️", asin: "B0CR144NCS", link: "https://www.amazon.com/dp/B0CR144NCS?tag=camprally-20" },
        { label: "PORTAL Camping Tent", category: "", icon: "🏕️", asin: "B0CMH9W2S4", link: "https://www.amazon.com/dp/B0CMH9W2S4?tag=camprally-20" },
        { label: "CAMPROS CP 8 Person Camping Tent", category: "", icon: "🏕️", asin: "B08G4R7SG5", link: "https://www.amazon.com/dp/B08G4R7SG5?tag=camprally-20" },
        { label: "UNP 6 Person Tents for Camping Waterproof Family Cabin Tent", category: "", icon: "🏕️", asin: "B08NJG6Y9J", link: "https://www.amazon.com/dp/B08NJG6Y9J?tag=camprally-20" },
        { label: "Amazon Basics Camping Tent", category: "", icon: "🏕️", asin: "B0DDSYHYVX", link: "https://www.amazon.com/dp/B0DDSYHYVX?tag=camprally-20" },
      ]
    },
  ],
  "how-to-store-camping-gear-for-winter": [
    {
      type: "product-grid",
      title: "How to Store Camping Gear for Winter — So It Works Again in Spring — Quick Comparison",
      items: [
        { label: "Heavy Duty Extra Large Moving Bags W/Backpack Straps", category: "", icon: "🏕️", asin: "B0BBVY7DNV", link: "https://www.amazon.com/dp/B0BBVY7DNV?tag=camprally-20" },
        { label: "Trunk Organizer and Storage with Built-In Insulated Leak", category: "", icon: "🏕️", asin: "B0BL7G4VK8", link: "https://www.amazon.com/dp/B0BL7G4VK8?tag=camprally-20" },
        { label: "Sterilite Industrial Storage Tote with Lids for Garage", category: "", icon: "🏕️", asin: "B0GH9325VG", link: "https://www.amazon.com/dp/B0GH9325VG?tag=camprally-20" },
        { label: "Ayaport Campsite Storage Strap Tent Camping Tree Hanging", category: "", icon: "🏕️", asin: "B0DT3X133H", link: "https://www.amazon.com/dp/B0DT3X133H?tag=camprally-20" },
        { label: "ZTSXLLIM Extension Cord Holder Organizer", category: "", icon: "🏕️", asin: "B08J49MZ13", link: "https://www.amazon.com/dp/B08J49MZ13?tag=camprally-20" },
        { label: "Tactical Camping Storage Bag 18L Utility Tote Bag Camp", category: "", icon: "🏕️", asin: "B0F53LPDF5", link: "https://www.amazon.com/dp/B0F53LPDF5?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-stocking-stuffers-under-25": [
    {
      type: "product-grid",
      title: "Best Camping Stocking Stuffers Under $25 — Quick Comparison",
      items: [
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", asin: "B006QF3TW4", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "Alpha Grillers Meat Thermometer Digital", category: "", icon: "🏕️", asin: "B00S93EQUK", link: "https://www.amazon.com/dp/B00S93EQUK?tag=camprally-20" },
        { label: "HotHands Hand Warmers Bulk Pack", category: "", icon: "🏕️", asin: "B0007ZF4OA", link: "https://www.amazon.com/dp/B0007ZF4OA?tag=camprally-20" },
        { label: "HotHands Hand Warmers Value Pack", category: "", icon: "🏕️", asin: "B00D7H9LIA", link: "https://www.amazon.com/dp/B00D7H9LIA?tag=camprally-20" },
        { label: "HotHands Variety Pack", category: "", icon: "🏕️", asin: "B004R1J464", link: "https://www.amazon.com/dp/B004R1J464?tag=camprally-20" },
        { label: "HotHands Super Warmers Value Pack", category: "", icon: "🏕️", asin: "B00KDHJBAK", link: "https://www.amazon.com/dp/B00KDHJBAK?tag=camprally-20" },
      ]
    },
  ],
  "best-bear-canisters-budget": [
    {
      type: "product-grid",
      title: "Best Budget Bear Canisters and Food Storage — What Rangers Actually Accept — Quick Comparison",
      items: [
        { label: "Veken Coffee Canister with Window", category: "", icon: "🏕️", asin: "B0CWH57Q9F", link: "https://www.amazon.com/dp/B0CWH57Q9F?tag=camprally-20" },
        { label: "Veken Coffee Canister", category: "", icon: "🏕️", asin: "B0DZ2MMFMJ", link: "https://www.amazon.com/dp/B0DZ2MMFMJ?tag=camprally-20" },
        { label: "Canister for Backpacking. 4 Sizes: BV500", category: "", icon: "🏕️", asin: "B0019LSGQE", link: "https://www.amazon.com/dp/B0019LSGQE?tag=camprally-20" },
        { label: "Tough Bison Bear Bag Hanging Kit", category: "", icon: "🏕️", asin: "B0D3XL2L98", link: "https://www.amazon.com/dp/B0D3XL2L98?tag=camprally-20" },
        { label: "TecQach Portable Aluminum Storage Jar 3-Pack", category: "", icon: "🏕️", asin: "B09ZYBFS12", link: "https://www.amazon.com/dp/B09ZYBFS12?tag=camprally-20" },
        { label: "Backpackers' Cache", category: "", icon: "🏕️", asin: "B0002ZB5Y8", link: "https://www.amazon.com/dp/B0002ZB5Y8?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-wagons-under-100": [
    {
      type: "product-grid",
      title: "Best Collapsible Camping Wagons Under $100 — Hauling Gear From Car to Site — Quick Comparison",
      items: [
        { label: "Collapsible Heavy Duty Beach Wagons carts Foldable with Big", category: "", icon: "🏕️", asin: "B0HGLHTSWT", link: "https://www.amazon.com/dp/B0HGLHTSWT?tag=camprally-20" },
        { label: "Mac Sports Heavy Duty Steel Frame Collapsible Folding 150", category: "", icon: "🏕️", asin: "B00BUUUIGK", link: "https://www.amazon.com/dp/B00BUUUIGK?tag=camprally-20" },
        { label: "HAUSHOF Collapsible Outdoor Utility Wagon", category: "", icon: "🏕️", asin: "B09NBHRP2D", link: "https://www.amazon.com/dp/B09NBHRP2D?tag=camprally-20" },
        { label: "Hikenture Wagons Carts Foldable 330LBS", category: "", icon: "🏕️", asin: "B0H2DG2ZGD", link: "https://www.amazon.com/dp/B0H2DG2ZGD?tag=camprally-20" },
        { label: "Double Decker Wagon Heavy Duty Collapsible", category: "", icon: "🏕️", asin: "B0F6CV6V5Z", link: "https://www.amazon.com/dp/B0F6CV6V5Z?tag=camprally-20" },
        { label: "Wagons Carts Foldable", category: "", icon: "🏕️", asin: "B0GQGDPSKR", link: "https://www.amazon.com/dp/B0GQGDPSKR?tag=camprally-20" },
      ]
    },
  ],
  "best-portable-grills-under-100": [
    {
      type: "product-grid",
      title: "Best Portable Grills Under $100 for Camping and Tailgating — Quick Comparison",
      items: [
        { label: "Weber® Jumbo Joe Charcoal Grill", category: "", icon: "🏕️", asin: "B0098HR0RC", link: "https://www.amazon.com/dp/B0098HR0RC?tag=camprally-20" },
        { label: "Weber® Smokey Joe 14-Inch Portable Charcoal Grill", category: "", icon: "🏕️", asin: "B0FQFPY63B", link: "https://www.amazon.com/dp/B0FQFPY63B?tag=camprally-20" },
        { label: "Gas One GS-3400P Propane or Butane Stove Dual Fuel Stove", category: "", icon: "🏕️", asin: "B01HQRD8EO", link: "https://www.amazon.com/dp/B01HQRD8EO?tag=camprally-20" },
        { label: "ThermoMaven Bristle-Free BBQ Grill Brush", category: "", icon: "🏕️", asin: "B0FKB8PJLZ", link: "https://www.amazon.com/dp/B0FKB8PJLZ?tag=camprally-20" },
        { label: "14 x 9 inches Small Portable Charcoal BBQ Grill", category: "", icon: "🏕️", asin: "B0D7HL7XQR", link: "https://www.amazon.com/dp/B0D7HL7XQR?tag=camprally-20" },
        { label: "Weber® Go‑Anywhere Portable Charcoal Grill", category: "", icon: "🏕️", asin: "B0DQLSBYG3", link: "https://www.amazon.com/dp/B0DQLSBYG3?tag=camprally-20" },
      ]
    },
  ],
  "best-car-camping-air-mattresses-under-100": [
    {
      type: "product-grid",
      title: "Best Car Camping Air Mattresses Under $100 — And Why They Feel Cold — Quick Comparison",
      items: [
        { label: "Dr. air Queen Air Mattress with Built-in Pump", category: "", icon: "🏕️", asin: "B0HFZMCMT6", link: "https://www.amazon.com/dp/B0HFZMCMT6?tag=camprally-20" },
        { label: "OGERY Self-Inflating Sleeping Pad", category: "", icon: "🏕️", asin: "B0FXX7VX7N", link: "https://www.amazon.com/dp/B0FXX7VX7N?tag=camprally-20" },
        { label: "Air Mattress Queen with Built-in Pump", category: "", icon: "🏕️", asin: "B0FRY9DFK1", link: "https://www.amazon.com/dp/B0FRY9DFK1?tag=camprally-20" },
        { label: "CYMULA Memory Foam Camping Mattress Pad", category: "", icon: "🏕️", asin: "B0BZ87ZQ7W", link: "https://www.amazon.com/dp/B0BZ87ZQ7W?tag=camprally-20" },
        { label: "Intex 64107E Dura-Beam Standard Prestige Air Mattress", category: "", icon: "🏕️", asin: "B0BFFZG5N9", link: "https://www.amazon.com/dp/B0BFFZG5N9?tag=camprally-20" },
        { label: "Sierra Designs Queen & Single Camping Air Bed Mattress", category: "", icon: "🏕️", asin: "B08JVKVFRJ", link: "https://www.amazon.com/dp/B08JVKVFRJ?tag=camprally-20" },
      ]
    },
  ],
  "best-kids-sleeping-bags-budget": [
    {
      type: "product-grid",
      title: "Best Budget Kids' Sleeping Bags — Warm Enough, Sized Right — Quick Comparison",
      items: [
        { label: "Coleman Heritage Big & Tall 10°F Flannel Sleeping Bag", category: "", icon: "🏕️", asin: "B004J2FB5Y", link: "https://www.amazon.com/dp/B004J2FB5Y?tag=camprally-20" },
        { label: "Jay Franco Kids Slumber Bag and Pillow", category: "", icon: "🏕️", asin: "B0FFTK93BL", link: "https://www.amazon.com/dp/B0FFTK93BL?tag=camprally-20" },
        { label: "Coleman Kids 45°F Sleeping Bag", category: "", icon: "🏕️", asin: "B0CVSGRFW8", link: "https://www.amazon.com/dp/B0CVSGRFW8?tag=camprally-20" },
        { label: "Wake In Cloud", category: "", icon: "🏕️", asin: "B0CPD7QGZD", link: "https://www.amazon.com/dp/B0CPD7QGZD?tag=camprally-20" },
        { label: "oaskys Camping Sleeping Bag", category: "", icon: "🏕️", asin: "B082FD6DLV", link: "https://www.amazon.com/dp/B082FD6DLV?tag=camprally-20" },
        { label: "MalloMe Sleeping Bags for Adults Cold Weather & Warm", category: "", icon: "🏕️", asin: "B077XQDZW4", link: "https://www.amazon.com/dp/B077XQDZW4?tag=camprally-20" },
      ]
    },
  ],
  "best-winter-camping-gloves-budget": [
    {
      type: "product-grid",
      title: "Best Budget Gloves for Cold-Weather Camping — Dexterity vs Warmth — Quick Comparison",
      items: [
        { label: "Cooraby 12 Pairs Kid's Winter Magic Gloves Children Stretchy", category: "", icon: "🏕️", asin: "B077Z3SYJ2", link: "https://www.amazon.com/dp/B077Z3SYJ2?tag=camprally-20" },
        { label: "Glooarm 12 Pairs Mens Winter Gloves Knit Warm Adult Stretchy", category: "", icon: "🏕️", asin: "B0C9PVRF6W", link: "https://www.amazon.com/dp/B0C9PVRF6W?tag=camprally-20" },
        { label: "Carhartt Men's Waterproof Insulated Knit Cuff Glove", category: "", icon: "🏕️", asin: "B005I33OVG", link: "https://www.amazon.com/dp/B005I33OVG?tag=camprally-20" },
        { label: "Under Armour Men's Storm Liner", category: "", icon: "🏕️", asin: "B09Q7V8LD3", link: "https://www.amazon.com/dp/B09Q7V8LD3?tag=camprally-20" },
        { label: "Cooraby 12 Pairs Winter Magic Gloves Stretchy Warm Knit", category: "", icon: "🏕️", asin: "B07J662XCF", link: "https://www.amazon.com/dp/B07J662XCF?tag=camprally-20" },
        { label: "Carhartt Men's Vintage Cold Snap Glove", category: "", icon: "🏕️", asin: "B005I33J6G", link: "https://www.amazon.com/dp/B005I33J6G?tag=camprally-20" },
      ]
    },
  ],
  "best-hand-warmers-camping": [
    {
      type: "product-grid",
      title: "Best Hand Warmers for Camping — Rechargeable vs Disposable — Quick Comparison",
      items: [
        { label: "HotHands Hand Warmers Bulk Pack", category: "", icon: "🏕️", asin: "B0007ZF4OA", link: "https://www.amazon.com/dp/B0007ZF4OA?tag=camprally-20" },
        { label: "HotHands Super Warmers Bulk Pack", category: "", icon: "🏕️", asin: "B0007ZF4Q8", link: "https://www.amazon.com/dp/B0007ZF4Q8?tag=camprally-20" },
        { label: "Karecel Rechargeable Hand Warmers 2 Pack with Thermal", category: "", icon: "🏕️", asin: "B0H94YQ1BZ", link: "https://www.amazon.com/dp/B0H94YQ1BZ?tag=camprally-20" },
        { label: "Rechargeable Hand Warmers", category: "", icon: "🏕️", asin: "B0H6J8V1RQ", link: "https://www.amazon.com/dp/B0H6J8V1RQ?tag=camprally-20" },
        { label: "POMPONGO Hand Warmers", category: "", icon: "🏕️", asin: "B0CGHP95LB", link: "https://www.amazon.com/dp/B0CGHP95LB?tag=camprally-20" },
        { label: "Hand Warmers Rechargeable", category: "", icon: "🏕️", asin: "B0CG8L7Y3S", link: "https://www.amazon.com/dp/B0CG8L7Y3S?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-puffy-jackets-camping": [
    {
      type: "product-grid",
      title: "Best Budget Puffy Jackets for Camping — Warm at Camp Without Paying for a Summit — Quick Comparison",
      items: [
        { label: "Yufawow Men Puffer Jacket Insulated Coat Thick Warm for Cold", category: "", icon: "🏕️", asin: "B0H6KCFHVS", link: "https://www.amazon.com/dp/B0H6KCFHVS?tag=camprally-20" },
        { label: "Carhartt Men's Washed Duck Mock-Neck Vest", category: "", icon: "🏕️", asin: "B083Z162Y6", link: "https://www.amazon.com/dp/B083Z162Y6?tag=camprally-20" },
        { label: "wantdo Boys Puffy Winter Coats Fleece-Lined Snow Jackets", category: "", icon: "🏕️", asin: "B07RPXFBMT", link: "https://www.amazon.com/dp/B07RPXFBMT?tag=camprally-20" },
        { label: "Amazon Essentials Men's Lightweight Water-Resistant Packable", category: "", icon: "🏕️", asin: "B07BN72SZ5", link: "https://www.amazon.com/dp/B07BN72SZ5?tag=camprally-20" },
        { label: "Amazon Essentials Boys and Toddlers' Lightweight", category: "", icon: "🏕️", asin: "B0862LJ1KD", link: "https://www.amazon.com/dp/B0862LJ1KD?tag=camprally-20" },
        { label: "Amazon Essentials Girls and Toddlers' Lightweight", category: "", icon: "🏕️", asin: "B07Q394Z77", link: "https://www.amazon.com/dp/B07Q394Z77?tag=camprally-20" },
      ]
    },
  ],
  "best-tent-stakes-budget": [
    {
      type: "product-grid",
      title: "Best Budget Tent Stakes — The Cheap Upgrade That Keeps the Tent Standing — Quick Comparison",
      items: [
        { label: "Eurmax USA 10-Pack Secure Protection Galvanized Tent Stakes", category: "", icon: "🏕️", asin: "B07PQB74J4", link: "https://www.amazon.com/dp/B07PQB74J4?tag=camprally-20" },
        { label: "8 Pack Tent Stakes Heavy Duty 12 inch Steel Tent Pegs", category: "", icon: "🏕️", asin: "B07M9F27Q5", link: "https://www.amazon.com/dp/B07M9F27Q5?tag=camprally-20" },
        { label: "MSR Groundhog Tent Stake Kit", category: "", icon: "🏕️", asin: "B006ZC5KLG", link: "https://www.amazon.com/dp/B006ZC5KLG?tag=camprally-20" },
        { label: "Besitu 12 Inch Rebar Stakes J Hook Ground Stakes 16-Pack", category: "", icon: "🏕️", asin: "B0CWLRQKX9", link: "https://www.amazon.com/dp/B0CWLRQKX9?tag=camprally-20" },
        { label: "Metal Tent Stakes Heavy Duty 9 Inch", category: "", icon: "🏕️", asin: "B07T1ZWB8L", link: "https://www.amazon.com/dp/B07T1ZWB8L?tag=camprally-20" },
        { label: "AAGUT Metal Tent Stakes Heavy Duty 9 Inch", category: "", icon: "🏕️", asin: "B07JJSXGV1", link: "https://www.amazon.com/dp/B07JJSXGV1?tag=camprally-20" },
      ]
    },
  ],
  "best-dry-bags-camping": [
    {
      type: "product-grid",
      title: "Best Dry Bags for Camping — Keeping the Sleeping Bag Dry When Everything Else Isn't — Quick Comparison",
      items: [
        { label: "babygoal Wet Dry Bags 3 Pack", category: "", icon: "🏕️", asin: "B07H9RBBNK", link: "https://www.amazon.com/dp/B07H9RBBNK?tag=camprally-20" },
        { label: "YETI Sidekick Dry 3L Gear Case", category: "", icon: "🏕️", asin: "B0D9QX9F67", link: "https://www.amazon.com/dp/B0D9QX9F67?tag=camprally-20" },
        { label: "Osprey Ultralight Waterproof Dry Sack", category: "", icon: "🏕️", asin: "B0BKQGM42N", link: "https://www.amazon.com/dp/B0BKQGM42N?tag=camprally-20" },
        { label: "RelaxScene Wet Dry Bags Water Resistant", category: "", icon: "🏕️", asin: "B0F5QKW2KM", link: "https://www.amazon.com/dp/B0F5QKW2KM?tag=camprally-20" },
        { label: "Sea to Summit Ultra-SIL Dry Bag Set", category: "", icon: "🏕️", asin: "B0BZJPDBKX", link: "https://www.amazon.com/dp/B0BZJPDBKX?tag=camprally-20" },
        { label: "MARCHWAY Floating Waterproof Dry Bag Backpack", category: "", icon: "🏕️", asin: "B01MZA0ZQ8", link: "https://www.amazon.com/dp/B01MZA0ZQ8?tag=camprally-20" },
      ]
    },
  ],
  "best-tent-footprints-budget": [
    {
      type: "product-grid",
      title: "Best Budget Tent Footprints — Protecting the Floor Without Trapping Water — Quick Comparison",
      items: [
        { label: "CORE Outdoor Tent Footprints", category: "", icon: "🏕️", asin: "B0BM54KJDB", link: "https://www.amazon.com/dp/B0BM54KJDB?tag=camprally-20" },
        { label: "Amazon Basics Waterproof Multipurpose Camping Tarp", category: "", icon: "🏕️", asin: "B0748HGDVD", link: "https://www.amazon.com/dp/B0748HGDVD?tag=camprally-20" },
        { label: "Clostnature Heavy Duty Tent Footprint Floor Saver", category: "", icon: "🏕️", asin: "B07MZ3CL2N", link: "https://www.amazon.com/dp/B07MZ3CL2N?tag=camprally-20" },
        { label: "REDCAMP Ultralight Tent Footprint", category: "", icon: "🏕️", asin: "B07YSHB7F5", link: "https://www.amazon.com/dp/B07YSHB7F5?tag=camprally-20" },
        { label: "ALPS Mountaineering Tent Footprint", category: "", icon: "🏕️", asin: "B003HLI48Y", link: "https://www.amazon.com/dp/B003HLI48Y?tag=camprally-20" },
        { label: "OneTigris 2 Person Footprint for Backpacking Tent", category: "", icon: "🏕️", asin: "B0C5QWV2XV", link: "https://www.amazon.com/dp/B0C5QWV2XV?tag=camprally-20" },
      ]
    },
  ],
  "how-to-set-up-a-camping-tarp": [
    {
      type: "product-grid",
      title: "How to Set Up a Camping Tarp Over Your Tent or Kitchen — Three Pitches That Shed Rain — Quick Comparison",
      items: [
        { label: "FREE SOLDIER Waterproof Camping Tarp Shelter Awning", category: "", icon: "🏕️", asin: "B01HO15DGS", link: "https://www.amazon.com/dp/B01HO15DGS?tag=camprally-20" },
        { label: "Wise Owl Outfitters Hammock Rain Fly", category: "", icon: "🏕️", asin: "B073GQXMM9", link: "https://www.amazon.com/dp/B073GQXMM9?tag=camprally-20" },
        { label: "Amazon Basics Waterproof Multipurpose Camping Tarp", category: "", icon: "🏕️", asin: "B0748HGDVD", link: "https://www.amazon.com/dp/B0748HGDVD?tag=camprally-20" },
        { label: "Clostnature Heavy Duty Tent Footprint Floor Saver", category: "", icon: "🏕️", asin: "B07MZ3CL2N", link: "https://www.amazon.com/dp/B07MZ3CL2N?tag=camprally-20" },
        { label: "Tarp 12x16 Feet", category: "", icon: "🏕️", asin: "B0DX22WPZF", link: "https://www.amazon.com/dp/B0DX22WPZF?tag=camprally-20" },
        { label: "GUARD SHIELD Heavy Duty Tarp 10x10 Feet Green Multi Purpose", category: "", icon: "🏕️", asin: "B09YR13839", link: "https://www.amazon.com/dp/B09YR13839?tag=camprally-20" },
      ]
    },
  ],
  "best-hiking-shoes-under-100": [
    {
      type: "product-grid",
      title: "Best Hiking Shoes Under $100 — When Low-Cut Beats a Boot — Quick Comparison",
      items: [
        { label: "Columbia Men's Transverse Hike Waterproof", category: "", icon: "🏕️", asin: "B0CLVXP92B", link: "https://www.amazon.com/dp/B0CLVXP92B?tag=camprally-20" },
        { label: "Skechers Men's Stamina AT Upper Stitch", category: "", icon: "🏕️", asin: "B0CHGKSSX3", link: "https://www.amazon.com/dp/B0CHGKSSX3?tag=camprally-20" },
        { label: "adidas Mens Terrex Eastrail 3 Hiking Sneakers Shoes", category: "", icon: "🏕️", asin: "B0F2G7Q99S", link: "https://www.amazon.com/dp/B0F2G7Q99S?tag=camprally-20" },
        { label: "Columbia Men’s Crestwood Hiking Boots", category: "", icon: "🏕️", asin: "B07JH35W6K", link: "https://www.amazon.com/dp/B07JH35W6K?tag=camprally-20" },
        { label: "NORTIV 8 Women's Waterproof Hiking Boots Trekking", category: "", icon: "🏕️", asin: "B093W8K1XS", link: "https://www.amazon.com/dp/B093W8K1XS?tag=camprally-20" },
        { label: "Merrell Women's Moab 3 Hiking Shoes", category: "", icon: "🏕️", asin: "B098KJQ3SH", link: "https://www.amazon.com/dp/B098KJQ3SH?tag=camprally-20" },
      ]
    },
  ],
  "car-camping-vs-backpacking": [
    {
      type: "product-grid",
      title: "Car Camping vs Backpacking — Which One Are You Actually Buying For — Quick Comparison",
      items: [
        { label: "TIMBER RIDGE 20-Second Quick Set-Up Camping Cot", category: "", icon: "🏕️", asin: "B0G3P9WJG6", link: "https://www.amazon.com/dp/B0G3P9WJG6?tag=camprally-20" },
        { label: "AMACOOL Portable Camping Fan with LED Lantern- 40H Work Time", category: "", icon: "🏕️", asin: "B07TCLB39D", link: "https://www.amazon.com/dp/B07TCLB39D?tag=camprally-20" },
        { label: "Gas One GS-3400P Propane or Butane Stove Dual Fuel Stove", category: "", icon: "🏕️", asin: "B01HQRD8EO", link: "https://www.amazon.com/dp/B01HQRD8EO?tag=camprally-20" },
        { label: "Spopal Portable Shower for Camping", category: "", icon: "🏕️", asin: "B0D6RJ42M2", link: "https://www.amazon.com/dp/B0D6RJ42M2?tag=camprally-20" },
        { label: "TRIPTIPS Upgrade Retractable Portable Toilet Travel Toilet", category: "", icon: "🏕️", asin: "B09S9SW2VJ", link: "https://www.amazon.com/dp/B09S9SW2VJ?tag=camprally-20" },
        { label: "COOZMENT 3.2 Gallon/5 Gallon Water Containers with Spigot", category: "", icon: "🏕️", asin: "B0BZP7XGNS", link: "https://www.amazon.com/dp/B0BZP7XGNS?tag=camprally-20" },
      ]
    },
  ],
  "winter-camping-for-beginners": [
    {
      type: "product-grid",
      title: "Winter Camping for Beginners — What to Get Right Before You Go — Quick Comparison",
      items: [
        { label: "GEERTOP 2 Person Backpacking Tent", category: "", icon: "🏕️", asin: "B07X381HLD", link: "https://www.amazon.com/dp/B07X381HLD?tag=camprally-20" },
        { label: "Clostnature 4 Season Backpacking Tent", category: "", icon: "🏕️", asin: "B08JSMQ1KF", link: "https://www.amazon.com/dp/B08JSMQ1KF?tag=camprally-20" },
        { label: "1/2 Person 4 Season Backpacking Tent", category: "", icon: "🏕️", asin: "B0D7CJSBSB", link: "https://www.amazon.com/dp/B0D7CJSBSB?tag=camprally-20" },
        { label: "BISINNA 4 Season Tent for Backpacking Winter Tents 2 Person", category: "", icon: "🏕️", asin: "B0FWB9NCWB", link: "https://www.amazon.com/dp/B0FWB9NCWB?tag=camprally-20" },
        { label: "1/2 Person Backpacking Tent for 4 Season", category: "", icon: "🏕️", asin: "B0DGTSLV7D", link: "https://www.amazon.com/dp/B0DGTSLV7D?tag=camprally-20" },
        { label: "EVER ADVANCED 4 Person Blackout Camping Tent", category: "", icon: "🏕️", asin: "B0FVLQ46GM", link: "https://www.amazon.com/dp/B0FVLQ46GM?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-gifts-under-50": [
    {
      type: "product-grid",
      title: "Best Camping Gifts Under $50: Cheap Outdoor Gifts They'll Use — Quick Comparison",
      items: [
        { label: "RV Camping Gifts for Men Women", category: "", icon: "🏕️", asin: "B0FRZX8P7M", link: "https://www.amazon.com/dp/B0FRZX8P7M?tag=camprally-20" },
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", asin: "B006QF3TW4", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "Carhartt Camping Cooler", category: "", icon: "🏕️", asin: "B06XFY5NZW", link: "https://www.amazon.com/dp/B06XFY5NZW?tag=camprally-20" },
        { label: "Mini First Aid Kit", category: "", icon: "🏕️", asin: "B0DB794BKQ", link: "https://www.amazon.com/dp/B0DB794BKQ?tag=camprally-20" },
        { label: "The Camping Logbook", category: "", icon: "🏕️", asin: "1441326499", link: "https://www.amazon.com/dp/1441326499?tag=camprally-20" },
        { label: "Outdoors Socks Hiking Camping Gift for Nature Lovers Men", category: "", icon: "🏕️", asin: "B09TWZP8CQ", link: "https://www.amazon.com/dp/B09TWZP8CQ?tag=camprally-20" },
      ]
    },
  ],
  "black-friday-camping-deals-guide": [
    {
      type: "product-grid",
      title: "Black Friday Camping Deals — How to Tell a Real Discount From a Fake One — Quick Comparison",
      items: [
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", asin: "B006QF3TW4", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "SZHLUX Camping Hammock Double & Single Portable Hammocks", category: "", icon: "🏕️", asin: "B09VGNJTPW", link: "https://www.amazon.com/dp/B09VGNJTPW?tag=camprally-20" },
        { label: "ReferenceReady Outdoor Knot Cards: 22 Knots", category: "", icon: "🏕️", asin: "B07VVT97RB", link: "https://www.amazon.com/dp/B07VVT97RB?tag=camprally-20" },
        { label: "MEKER Fire Color Changing Packets", category: "", icon: "🏕️", asin: "B0C9THKCWY", link: "https://www.amazon.com/dp/B0C9THKCWY?tag=camprally-20" },
        { label: "Portable Camping Kitchen Utensil Set-27 Piece Cookware Kit", category: "", icon: "🏕️", asin: "B09B4HCTC1", link: "https://www.amazon.com/dp/B09B4HCTC1?tag=camprally-20" },
        { label: "Coleman Camp Soap Sheets", category: "", icon: "🏕️", asin: "B0F22VL6K8", link: "https://www.amazon.com/dp/B0F22VL6K8?tag=camprally-20" },
      ]
    },
  ],
  "best-thermal-base-layers-camping-under-50": [
    {
      type: "product-grid",
      title: "Best Thermal Base Layers for Camping Under $50 — Merino and Synthetic Picks — Quick Comparison",
      items: [
        { label: "TELALEO Boys Thermal Set Fleece Lined Youth Compression", category: "", icon: "🏕️", asin: "B0841X35YN", link: "https://www.amazon.com/dp/B0841X35YN?tag=camprally-20" },
        { label: "Cuddl Duds Heavyweight 2 Piece Sets Base Layer Thermal", category: "", icon: "🏕️", asin: "B0BV8DQ11Y", link: "https://www.amazon.com/dp/B0BV8DQ11Y?tag=camprally-20" },
        { label: "G Gradual Youth Boys Compression Thermal Shirt Long Sleeve", category: "", icon: "🏕️", asin: "B0CJ85F6FN", link: "https://www.amazon.com/dp/B0CJ85F6FN?tag=camprally-20" },
        { label: "Under Armour Men's ColdGear Leggings", category: "", icon: "🏕️", asin: "B08LNZQW3R", link: "https://www.amazon.com/dp/B08LNZQW3R?tag=camprally-20" },
        { label: "5 or 4 Pack Men's Thermal Compression Shirt Fleece Lined", category: "", icon: "🏕️", asin: "B0B4P7N8S7", link: "https://www.amazon.com/dp/B0B4P7N8S7?tag=camprally-20" },
        { label: "2 Set Mens Thermal Underwear Fleece Lined Long Johns", category: "", icon: "🏕️", asin: "B0C9YZN8LV", link: "https://www.amazon.com/dp/B0C9YZN8LV?tag=camprally-20" },
      ]
    },
  ],
  "best-insulated-sleeping-pads-under-100": [
    {
      type: "product-grid",
      title: "Best Insulated Sleeping Pads Under $100 — R-Value for Cold Nights — Quick Comparison",
      items: [
        { label: "Therm-a-Rest Z Lite Original Camping and Backpacking", category: "", icon: "🏕️", asin: "B00453NA1E", link: "https://www.amazon.com/dp/B00453NA1E?tag=camprally-20" },
        { label: "Featherstone Outdoor El Cordion Insulated R-Value 2.1", category: "", icon: "🏕️", asin: "B09W8G81K2", link: "https://www.amazon.com/dp/B09W8G81K2?tag=camprally-20" },
        { label: "Foam Sleeping Mat", category: "", icon: "🏕️", asin: "B08C7NHQMH", link: "https://www.amazon.com/dp/B08C7NHQMH?tag=camprally-20" },
        { label: "OGERY Self-Inflating Sleeping Pad", category: "", icon: "🏕️", asin: "B0FXX7VX7N", link: "https://www.amazon.com/dp/B0FXX7VX7N?tag=camprally-20" },
        { label: "Memory Sleeping Pad", category: "", icon: "🏕️", asin: "B0GDVNXWXY", link: "https://www.amazon.com/dp/B0GDVNXWXY?tag=camprally-20" },
        { label: "MalloMe Sleeping Bags for Adults Cold Weather & Warm", category: "", icon: "🏕️", asin: "B077XQDZW4", link: "https://www.amazon.com/dp/B077XQDZW4?tag=camprally-20" },
      ]
    },
  ],
  "tailgating-chairs-vs-folding-benches": [
    {
      type: "product-grid",
      title: "Tailgating Chairs vs Folding Benches — Which Seating Makes Sense for Your Crew — Quick Comparison",
      items: [
        { label: "LIFETIME Portable Folding Bench", category: "", icon: "🏕️", asin: "B00CTVRB50", link: "https://www.amazon.com/dp/B00CTVRB50?tag=camprally-20" },
        { label: "6FT Folding Bench 2 Pack", category: "", icon: "🏕️", asin: "B0GJ5576H9", link: "https://www.amazon.com/dp/B0GJ5576H9?tag=camprally-20" },
        { label: "Sweetcrispy 43 Inch Folding Storage Ottoman Bench", category: "", icon: "🏕️", asin: "B0H3THWCGJ", link: "https://www.amazon.com/dp/B0H3THWCGJ?tag=camprally-20" },
        { label: "Amazon Basics 6-Foot Portable Folding Bench with Carrying", category: "", icon: "🏕️", asin: "B0DKWXVJWQ", link: "https://www.amazon.com/dp/B0DKWXVJWQ?tag=camprally-20" },
        { label: "SONGMICS 43.3 Inches Folding Storage Ottoman Bench", category: "", icon: "🏕️", asin: "B07JNFKYC3", link: "https://www.amazon.com/dp/B07JNFKYC3?tag=camprally-20" },
        { label: "RockJam RJKBB100 Adjustable Padded Piano Bench", category: "", icon: "🏕️", asin: "B06XF6NF5Y", link: "https://www.amazon.com/dp/B06XF6NF5Y?tag=camprally-20" },
      ]
    },
  ],
  "portable-power-station-200w-vs-500w": [
    {
      type: "product-grid",
      title: "200W vs 500W Portable Power Stations Under $400 — Which Size You Actually Need — Quick Comparison",
      items: [
        { label: "Jackery Explorer 300 Portable Power Station", category: "", icon: "🏕️", asin: "B082TMBYR6", link: "https://www.amazon.com/dp/B082TMBYR6?tag=camprally-20" },
        { label: "Anker SOLIX C300 Portable Power Station", category: "", icon: "🏕️", asin: "B0D62GMQ3F", link: "https://www.amazon.com/dp/B0D62GMQ3F?tag=camprally-20" },
        { label: "OUPES Exodus 700 Portable Power Station", category: "", icon: "🏕️", asin: "B0H97WF3YC", link: "https://www.amazon.com/dp/B0H97WF3YC?tag=camprally-20" },
        { label: "CyberPower CP1500PFCLCD PFC Sinewave UPS Battery Backup", category: "", icon: "🏕️", asin: "B00429N19W", link: "https://www.amazon.com/dp/B00429N19W?tag=camprally-20" },
        { label: "Anker SOLIX C300 DC Portable Power Station", category: "", icon: "🏕️", asin: "B0D62PMB3R", link: "https://www.amazon.com/dp/B0D62PMB3R?tag=camprally-20" },
        { label: "BLUETTI Elite 30 V2 Portable Power Station 288Wh 600W LFP", category: "", icon: "🏕️", asin: "B0F42HLLSC", link: "https://www.amazon.com/dp/B0F42HLLSC?tag=camprally-20" },
      ]
    },
  ],
  "camping-etiquette-rules": [
    {
      type: "product-grid",
      title: "Camping Etiquette — The Unwritten Rules Nobody Tells First-Timers — Quick Comparison",
      items: [
        { label: "Corps of Engineers Camping: Directory of 942 Camping Areas", category: "", icon: "🏕️", asin: "1885464827", link: "https://www.amazon.com/dp/1885464827?tag=camprally-20" },
        { label: "Where Should We Camp Next?: National Parks: The Best", category: "", icon: "🏕️", asin: "1728262593", link: "https://www.amazon.com/dp/1728262593?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-rugs-outdoor-mats": [
    {
      type: "product-grid",
      title: "Best Camping Rugs and Outdoor Mats — Keeping Dirt Out of the Tent — Quick Comparison",
      items: [
        { label: "Camco Life is Better at The Campsite Scrub Mat", category: "", icon: "🏕️", asin: "B07D7NX5TH", link: "https://www.amazon.com/dp/B07D7NX5TH?tag=camprally-20" },
        { label: "CGEAR Original Sand-Free Outdoor Camping Mat", category: "", icon: "🏕️", asin: "B0FQ8LSLJ9", link: "https://www.amazon.com/dp/B0FQ8LSLJ9?tag=camprally-20" },
        { label: "EEZ RV Products 9'x18' GW Heavy Duty Reversible/Durable", category: "", icon: "🏕️", asin: "B07KP63BQY", link: "https://www.amazon.com/dp/B07KP63BQY?tag=camprally-20" },
        { label: "Outdoor Rugs", category: "", icon: "🏕️", asin: "B0FGJF6CXR", link: "https://www.amazon.com/dp/B0FGJF6CXR?tag=camprally-20" },
        { label: "fifame 9x18 Outdoor Rug", category: "", icon: "🏕️", asin: "B09V184VH1", link: "https://www.amazon.com/dp/B09V184VH1?tag=camprally-20" },
        { label: "G GOOD GAIN Picnic Blankets Outdoor", category: "", icon: "🏕️", asin: "B0CS67LQN9", link: "https://www.amazon.com/dp/B0CS67LQN9?tag=camprally-20" },
      ]
    },
  ],
  "best-portable-camping-toilets": [
    {
      type: "product-grid",
      title: "Best Portable Camping Toilets — The Gear Nobody Wants to Research — Quick Comparison",
      items: [
        { label: "Camco Portable Toilet Bucket with Snap-On Seat and Lid", category: "", icon: "🏕️", asin: "B075BZVVLD", link: "https://www.amazon.com/dp/B075BZVVLD?tag=camprally-20" },
        { label: "Poo Powder for Portable Toilet Gel Powder", category: "", icon: "🏕️", asin: "B0D47C6PYC", link: "https://www.amazon.com/dp/B0D47C6PYC?tag=camprally-20" },
        { label: "Camco Portable RV Toilet with Detachable Tank", category: "", icon: "🏕️", asin: "B004SFKJIQ", link: "https://www.amazon.com/dp/B004SFKJIQ?tag=camprally-20" },
        { label: "SereneLife Portable Toilet 5.3 Gal Camping Travel Outdoor", category: "", icon: "🏕️", asin: "B07218B4DQ", link: "https://www.amazon.com/dp/B07218B4DQ?tag=camprally-20" },
        { label: "Kohree 5.8 Gal Camping Toilet for Adults with Diagonal", category: "", icon: "🏕️", asin: "B0CQ4SDJM6", link: "https://www.amazon.com/dp/B0CQ4SDJM6?tag=camprally-20" },
        { label: "5.3 Gallon Portable Camping Toilet for Adults with Carry Bag", category: "", icon: "🏕️", asin: "B08PNVLRWG", link: "https://www.amazon.com/dp/B08PNVLRWG?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-cast-iron-budget": [
    {
      type: "product-grid",
      title: "Budget Cast Iron for Camping — What's Worth the Weight — Quick Comparison",
      items: [
        { label: "Lodge Pre-Seasoned Cast Iron Deep Camp Dutch Oven with Lid", category: "", icon: "🏕️", asin: "B004W4TXZI", link: "https://www.amazon.com/dp/B004W4TXZI?tag=camprally-20" },
        { label: "Uno Casa 6 Qt Cast Iron Dutch Oven for Camping", category: "", icon: "🏕️", asin: "B07WX6DDRL", link: "https://www.amazon.com/dp/B07WX6DDRL?tag=camprally-20" },
        { label: "Stansport Pre-Seasoned Cast Iron Dutch Oven", category: "", icon: "🏕️", asin: "B081B5P4SL", link: "https://www.amazon.com/dp/B081B5P4SL?tag=camprally-20" },
        { label: "50\" Dutch Oven Tripod with Carry Bag", category: "", icon: "🏕️", asin: "B0D21Y1QN5", link: "https://www.amazon.com/dp/B0D21Y1QN5?tag=camprally-20" },
        { label: "Lodge Round Seasoned Cast Iron Griddle", category: "", icon: "🏕️", asin: "B00008GKDN", link: "https://www.amazon.com/dp/B00008GKDN?tag=camprally-20" },
        { label: "RAPICCA Fireplace Fire Pit Gloves", category: "", icon: "🏕️", asin: "B07DW99ZQV", link: "https://www.amazon.com/dp/B07DW99ZQV?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-binoculars-camping": [
    {
      type: "product-grid",
      title: "Best Budget Binoculars for Camping — What 8x42 Actually Means — Quick Comparison",
      items: [
        { label: "Vortex Crossfire HD 10x42 Binoculars", category: "", icon: "🏕️", asin: "B07V3LB5DN", link: "https://www.amazon.com/dp/B07V3LB5DN?tag=camprally-20" },
        { label: "Vortex Triumph HD 10x42 Binoculars", category: "", icon: "🏕️", asin: "B0C6N72X5Y", link: "https://www.amazon.com/dp/B0C6N72X5Y?tag=camprally-20" },
        { label: "Hontry 10x25 Compact Binoculars for Adults and Kids", category: "", icon: "🏕️", asin: "B07Q1GHB5X", link: "https://www.amazon.com/dp/B07Q1GHB5X?tag=camprally-20" },
        { label: "12x42 Binoculars for Adults High Powered with Phone Adapter", category: "", icon: "🏕️", asin: "B07VLXKZ33", link: "https://www.amazon.com/dp/B07VLXKZ33?tag=camprally-20" },
        { label: "Celestron Nature DX 8x42 Waterproof Binoculars for Bird", category: "", icon: "🏕️", asin: "B00B73JONS", link: "https://www.amazon.com/dp/B00B73JONS?tag=camprally-20" },
        { label: "Bushnell H2O Xtreme 10x42 Waterproof Binoculars", category: "", icon: "🏕️", asin: "B00AMPJGMG", link: "https://www.amazon.com/dp/B00AMPJGMG?tag=camprally-20" },
      ]
    },
  ],
  "best-folding-saws-camping": [
    {
      type: "product-grid",
      title: "Best Folding Saws for Camping — Quieter and Safer Than an Axe — Quick Comparison",
      items: [
        { label: "Silky Professional BIGBOY Folding Saw 360mm Large Teeth", category: "", icon: "🏕️", asin: "B000CE8RLS", link: "https://www.amazon.com/dp/B000CE8RLS?tag=camprally-20" },
        { label: "Bahco BAH396LAP Laplander Folding Saw", category: "", icon: "🏕️", asin: "B0001IX7OW", link: "https://www.amazon.com/dp/B0001IX7OW?tag=camprally-20" },
        { label: "Silky Professional BIGBOY 2000 Folding Saw 360mm XL Teeth", category: "", icon: "🏕️", asin: "B0014CA3JQ", link: "https://www.amazon.com/dp/B0014CA3JQ?tag=camprally-20" },
        { label: "AGAWA - BOREAL21-21 Inch Folding Saw with All-Purpose Saw", category: "", icon: "🏕️", asin: "B01LWZ4ZLA", link: "https://www.amazon.com/dp/B01LWZ4ZLA?tag=camprally-20" },
        { label: "AGAWA - BOREAL21 Tripper Kit - Includes 21\" Folding Saw", category: "", icon: "🏕️", asin: "B08PW5GD4S", link: "https://www.amazon.com/dp/B08PW5GD4S?tag=camprally-20" },
        { label: "Corona Tools RS16150B RazorTOOTH 10\" Folding Pruning Saw", category: "", icon: "🏕️", asin: "B0FDXV7PZG", link: "https://www.amazon.com/dp/B0FDXV7PZG?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-pillows-budget": [
    {
      type: "product-grid",
      title: "Best Camping Pillows — The $20 Upgrade That Fixes Your Sleep — Quick Comparison",
      items: [
        { label: "Klymit Drift Camping Pillow", category: "", icon: "🏕️", asin: "B081ZZVH3M", link: "https://www.amazon.com/dp/B081ZZVH3M?tag=camprally-20" },
        { label: "1 MIDDLE ONE Travel Pillow for Sleeping Camping", category: "", icon: "🏕️", asin: "B0DZHLNM69", link: "https://www.amazon.com/dp/B0DZHLNM69?tag=camprally-20" },
        { label: "Memory Foam Camping Pillow for Backpacking and Travel", category: "", icon: "🏕️", asin: "B0DX6XLGY3", link: "https://www.amazon.com/dp/B0DX6XLGY3?tag=camprally-20" },
        { label: "Coop Home Goods Original Travel and Camping Adjustable", category: "", icon: "🏕️", asin: "B015D8XIDY", link: "https://www.amazon.com/dp/B015D8XIDY?tag=camprally-20" },
        { label: "ACCURATEX Camping Pillow", category: "", icon: "🏕️", asin: "B0CGZLRJ27", link: "https://www.amazon.com/dp/B0CGZLRJ27?tag=camprally-20" },
        { label: "Inflatable Camping Pillow", category: "", icon: "🏕️", asin: "B0FH1H21XX", link: "https://www.amazon.com/dp/B0FH1H21XX?tag=camprally-20" },
      ]
    },
  ],
  "national-park-camping-reservations": [
    {
      type: "product-grid",
      title: "How to Actually Get a National Park Campsite — Quick Comparison",
      items: [
        { label: "100 Parks, 5,000 Ideas: Where to Go, When to Go, What", category: "", icon: "🏕️", asin: "1426220103", link: "https://www.amazon.com/dp/1426220103?tag=camprally-20" },
        { label: "Danger in Zion National Park: A Mystery Adventure", category: "", icon: "🏕️", asin: "196005306X", link: "https://www.amazon.com/dp/196005306X?tag=camprally-20" },
        { label: "Mystery In Rocky Mountain National Park", category: "", icon: "🏕️", asin: "098971165X", link: "https://www.amazon.com/dp/098971165X?tag=camprally-20" },
        { label: "National Geographic Guide to National Parks of the United", category: "", icon: "🏕️", asin: "1426221665", link: "https://www.amazon.com/dp/1426221665?tag=camprally-20" },
        { label: "National Geographic Complete National Parks of the United", category: "", icon: "🏕️", asin: "1426222335", link: "https://www.amazon.com/dp/1426222335?tag=camprally-20" },
        { label: "Grand Teton Stampede", category: "", icon: "🏕️", asin: "B09WHKKMGD", link: "https://www.amazon.com/dp/B09WHKKMGD?tag=camprally-20" },
      ]
    },
  ],
  "how-to-choose-a-campsite": [
    {
      type: "product-grid",
      title: "How to Choose a Campsite — The Ten Minutes That Decide Your Night — Quick Comparison",
      items: [
        { label: "Camping And Woodcraft Volume 1", category: "", icon: "🏕️", asin: "1643890824", link: "https://www.amazon.com/dp/1643890824?tag=camprally-20" },
        { label: "Free and Super Cheap Camping in California and Oregon: Two", category: "", icon: "🏕️", asin: "B0GS5MJ9YV", link: "https://www.amazon.com/dp/B0GS5MJ9YV?tag=camprally-20" },
        { label: "National Forest Camping: Directory of 4", category: "", icon: "🏕️", asin: "1885464851", link: "https://www.amazon.com/dp/1885464851?tag=camprally-20" },
        { label: "National Forest Camping", category: "", icon: "🏕️", asin: "1885464800", link: "https://www.amazon.com/dp/1885464800?tag=camprally-20" },
      ]
    },
  ],
  "best-weather-radios-camping": [
    {
      type: "product-grid",
      title: "Best Weather Radios for Camping — Knowing the Storm Is Coming — Quick Comparison",
      items: [
        { label: "Emergency Weather Radio", category: "", icon: "🏕️", asin: "B0F6XTY612", link: "https://www.amazon.com/dp/B0F6XTY612?tag=camprally-20" },
        { label: "Weather Radios Portable AM FM NOAA Alert with Battery Backup", category: "", icon: "🏕️", asin: "B0F4QVQPH3", link: "https://www.amazon.com/dp/B0F4QVQPH3?tag=camprally-20" },
        { label: "Emergency Weather Radio with Large Solar Panel", category: "", icon: "🏕️", asin: "B0F4XKLQDK", link: "https://www.amazon.com/dp/B0F4XKLQDK?tag=camprally-20" },
        { label: "FosPower NOAA Emergency Weather Radio A1 7400mWh Solar Hand", category: "", icon: "🏕️", asin: "B07FKYHTWP", link: "https://www.amazon.com/dp/B07FKYHTWP?tag=camprally-20" },
        { label: "Esky Emergency Hand Crank Radio 7400mWh with 3 LED", category: "", icon: "🏕️", asin: "B018I4BPNU", link: "https://www.amazon.com/dp/B018I4BPNU?tag=camprally-20" },
        { label: "Emergency Radio Hand Crank Solar", category: "", icon: "🏕️", asin: "B0F1CHFBG7", link: "https://www.amazon.com/dp/B0F1CHFBG7?tag=camprally-20" },
      ]
    },
  ],
  "best-solar-chargers-camping": [
    {
      type: "product-grid",
      title: "Best Solar Chargers for Camping — What Actually Charges a Phone — Quick Comparison",
      items: [
        { label: "ZOUPW 100W Portable Solar Panel for Power Station", category: "", icon: "🏕️", asin: "B0CR42CFJ9", link: "https://www.amazon.com/dp/B0CR42CFJ9?tag=camprally-20" },
        { label: "Renogy 200W Portable Solar Panel for Power Stations", category: "", icon: "🏕️", asin: "B0F4J9WFY8", link: "https://www.amazon.com/dp/B0F4J9WFY8?tag=camprally-20" },
        { label: "MARBERO Portable Solar Panel 30W Solar Panel Charger 23%", category: "", icon: "🏕️", asin: "B092872NYT", link: "https://www.amazon.com/dp/B092872NYT?tag=camprally-20" },
        { label: "Renogy ShadowFlux Solar Panel 120 Watt", category: "", icon: "🏕️", asin: "B0DZ2GZHKD", link: "https://www.amazon.com/dp/B0DZ2GZHKD?tag=camprally-20" },
        { label: "FlexSolar 40W Foldable Solar Panel Charger", category: "", icon: "🏕️", asin: "B09H6GGK55", link: "https://www.amazon.com/dp/B09H6GGK55?tag=camprally-20" },
        { label: "FlexSolar 100W Foldable Portable Solar Panel Charger IP67", category: "", icon: "🏕️", asin: "B0DX25J31F", link: "https://www.amazon.com/dp/B0DX25J31F?tag=camprally-20" },
      ]
    },
  ],
  "best-portable-camping-showers": [
    {
      type: "product-grid",
      title: "Best Portable Camping Showers — Getting Clean Without a Bathhouse — Quick Comparison",
      items: [
        { label: "dessports Portable Camping Shower", category: "", icon: "🏕️", asin: "B0GGZLP17F", link: "https://www.amazon.com/dp/B0GGZLP17F?tag=camprally-20" },
        { label: "Spopal Portable Shower for Camping", category: "", icon: "🏕️", asin: "B0DW3CH12Q", link: "https://www.amazon.com/dp/B0DW3CH12Q?tag=camprally-20" },
        { label: "Portable Camping Shower with Water Jug", category: "", icon: "🏕️", asin: "B0GQZ2Y4Y4", link: "https://www.amazon.com/dp/B0GQZ2Y4Y4?tag=camprally-20" },
        { label: "innhom Portable Camping Shower", category: "", icon: "🏕️", asin: "B0GTZFSF2C", link: "https://www.amazon.com/dp/B0GTZFSF2C?tag=camprally-20" },
        { label: "vignuto Portable Shower for Camping", category: "", icon: "🏕️", asin: "B0DZPBH6V3", link: "https://www.amazon.com/dp/B0DZPBH6V3?tag=camprally-20" },
        { label: "InkTrail Portable Camping Shower with Heater", category: "", icon: "🏕️", asin: "B0F1YJ6XDG", link: "https://www.amazon.com/dp/B0F1YJ6XDG?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-water-containers-jugs": [
    {
      type: "product-grid",
      title: "Best Camping Water Containers — Hauling and Storing Water at Camp — Quick Comparison",
      items: [
        { label: "Scepter Portable Military Style Water Storage Jug", category: "", icon: "🏕️", asin: "B001IV8IYA", link: "https://www.amazon.com/dp/B001IV8IYA?tag=camprally-20" },
        { label: "kitchentoolz 2.5 Gallon Water Jug & Used Oil Container", category: "", icon: "🏕️", asin: "B0CDQL9WL3", link: "https://www.amazon.com/dp/B0CDQL9WL3?tag=camprally-20" },
        { label: "Igloo Sports Cooler", category: "", icon: "🏕️", asin: "B08GVSXNPG", link: "https://www.amazon.com/dp/B08GVSXNPG?tag=camprally-20" },
        { label: "Scepter 5 Gallon Military BPA Free Water Container", category: "", icon: "🏕️", asin: "B00ZLYUOP6", link: "https://www.amazon.com/dp/B00ZLYUOP6?tag=camprally-20" },
        { label: "3 Gallon Water Jug", category: "", icon: "🏕️", asin: "B0FSSR8P9R", link: "https://www.amazon.com/dp/B0FSSR8P9R?tag=camprally-20" },
        { label: "Hanaoyo 5 Gallon Portable Container with Touch Control Pump", category: "", icon: "🏕️", asin: "B0F9FMGSHM", link: "https://www.amazon.com/dp/B0F9FMGSHM?tag=camprally-20" },
      ]
    },
  ],
  "how-to-keep-food-cold-camping": [
    {
      type: "product-grid",
      title: "How to Keep Food Cold Camping — Ice Strategy, Not Just a Better Cooler — Quick Comparison",
      items: [
        { label: "RTIC 52 QT Ultra-Light Hard Cooler", category: "", icon: "🏕️", asin: "B09LDFJTVF", link: "https://www.amazon.com/dp/B09LDFJTVF?tag=camprally-20" },
        { label: "GoCJ Arizona Ice Large Industrial Ice Packs", category: "", icon: "🏕️", asin: "B0CRG5LR4L", link: "https://www.amazon.com/dp/B0CRG5LR4L?tag=camprally-20" },
        { label: "Titan by Arctic Zone Deep Freeze Cooler", category: "", icon: "🏕️", asin: "B0F17M4Q91", link: "https://www.amazon.com/dp/B0F17M4Q91?tag=camprally-20" },
        { label: "Cool Coolers by Fit & Fresh 4 Pack XL Slim Ice Packs", category: "", icon: "🏕️", asin: "B07CTXRKH8", link: "https://www.amazon.com/dp/B07CTXRKH8?tag=camprally-20" },
        { label: "Healthy Packers Ice Packs for Lunch Boxes & Coolers", category: "", icon: "🏕️", asin: "B01M06AQLF", link: "https://www.amazon.com/dp/B01M06AQLF?tag=camprally-20" },
        { label: "Igloo Maxcold Ice Block", category: "", icon: "🏕️", asin: "B0DQ2CRRM3", link: "https://www.amazon.com/dp/B0DQ2CRRM3?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-axes-hatchets-under-50": [
    {
      type: "product-grid",
      title: "Best Camping Hatchets Under $50 — Splitting Wood Without Splitting Your Shin — Quick Comparison",
      items: [
        { label: "Fiskars X14 Universal Axe 14\"", category: "", icon: "🏕️", asin: "B0FSJWZ8TC", link: "https://www.amazon.com/dp/B0FSJWZ8TC?tag=camprally-20" },
        { label: "Fiskars X7 Small Hatchet Axe 14\"", category: "", icon: "🏕️", asin: "B0002YTO7E", link: "https://www.amazon.com/dp/B0002YTO7E?tag=camprally-20" },
        { label: "ESTWING Sportsman's Axe", category: "", icon: "🏕️", asin: "B00BNQR4SG", link: "https://www.amazon.com/dp/B00BNQR4SG?tag=camprally-20" },
        { label: "ESTWING Special Edition Fireside Friend", category: "", icon: "🏕️", asin: "B000HAEI1A", link: "https://www.amazon.com/dp/B000HAEI1A?tag=camprally-20" },
        { label: "Fiskars 375501-1001 Hatchet with Sheath", category: "", icon: "🏕️", asin: "B00EOA4J4K", link: "https://www.amazon.com/dp/B00EOA4J4K?tag=camprally-20" },
        { label: "ESTWING Camper's Axe", category: "", icon: "🏕️", asin: "B00047F130", link: "https://www.amazon.com/dp/B00047F130?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-hammocks-under-50": [
    {
      type: "product-grid",
      title: "Best Cheap Hammocks Under $50: Budget Camping Hammocks That Hold Up — Quick Comparison",
      items: [
        { label: "Gold Armour Camping Hammock", category: "", icon: "🏕️", asin: "B07GCH1FM9", link: "https://www.amazon.com/dp/B07GCH1FM9?tag=camprally-20" },
        { label: "Legit 2 Person Camping Hammock", category: "", icon: "🏕️", asin: "B07B31BJQJ", link: "https://www.amazon.com/dp/B07B31BJQJ?tag=camprally-20" },
        { label: "KAMMOK: Python 15' Tree Friendly Hammock Straps", category: "", icon: "🏕️", asin: "B07HQSSTZL", link: "https://www.amazon.com/dp/B07HQSSTZL?tag=camprally-20" },
        { label: "WHTE MOSS Suparpine I Hammock for Camping with Straps", category: "", icon: "🏕️", asin: "B0F8N2NVLY", link: "https://www.amazon.com/dp/B0F8N2NVLY?tag=camprally-20" },
        { label: "Kootek Camping Hammock 400lbs Capacity Outdoor Camping", category: "", icon: "🏕️", asin: "B07X5G3BKZ", link: "https://www.amazon.com/dp/B07X5G3BKZ?tag=camprally-20" },
        { label: "Wise Owl Outfitters Camping Hammock", category: "", icon: "🏕️", asin: "B0BSB4HY47", link: "https://www.amazon.com/dp/B0BSB4HY47?tag=camprally-20" },
      ]
    },
  ],
  "cheapest-camping-setup-for-beginners": [
    {
      type: "product-grid",
      title: "Cheapest Camping Setup for Beginners (Complete Guide) — Quick Comparison",
      items: [
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", asin: "B006QF3TW4", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "Fiskars X7 Small Hatchet Axe 14\"", category: "", icon: "🏕️", asin: "B0002YTO7E", link: "https://www.amazon.com/dp/B0002YTO7E?tag=camprally-20" },
        { label: "Travel Utensils with Case", category: "", icon: "🏕️", asin: "B0CGV18G25", link: "https://www.amazon.com/dp/B0CGV18G25?tag=camprally-20" },
        { label: "Mini First Aid Kit", category: "", icon: "🏕️", asin: "B0DB794BKQ", link: "https://www.amazon.com/dp/B0DB794BKQ?tag=camprally-20" },
        { label: "DUDE Wipes Unscented Adult Flushable Wet Wipes", category: "", icon: "🏕️", asin: "B010NE2XPC", link: "https://www.amazon.com/dp/B010NE2XPC?tag=camprally-20" },
        { label: "SZHLUX Camping Hammock Double & Single Portable Hammocks", category: "", icon: "🏕️", asin: "B09VGNJTPW", link: "https://www.amazon.com/dp/B09VGNJTPW?tag=camprally-20" },
      ]
    },
  ],
  "budget-camping-hacks-that-work": [
    {
      type: "product-grid",
      title: "Budget Camping Hacks That Actually Work — Quick Comparison",
      items: [
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", asin: "B006QF3TW4", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "Mini First Aid Kit", category: "", icon: "🏕️", asin: "B0DB794BKQ", link: "https://www.amazon.com/dp/B0DB794BKQ?tag=camprally-20" },
        { label: "OFF! Deep Woods Dry Insect & Mosquito Repellent Bug Spray", category: "", icon: "🏕️", asin: "B019ZTXU2G", link: "https://www.amazon.com/dp/B019ZTXU2G?tag=camprally-20" },
        { label: "Kootek Camping Hammock 400lbs Capacity Outdoor Camping", category: "", icon: "🏕️", asin: "B07X5G3BKZ", link: "https://www.amazon.com/dp/B07X5G3BKZ?tag=camprally-20" },
        { label: "Shower Body Wipes", category: "", icon: "🏕️", asin: "B07MN8ZD21", link: "https://www.amazon.com/dp/B07MN8ZD21?tag=camprally-20" },
        { label: "Aquatabs 49mg Water Purification Tablets", category: "", icon: "🏕️", asin: "B09B2TVKGB", link: "https://www.amazon.com/dp/B09B2TVKGB?tag=camprally-20" },
      ]
    },
  ],
  "how-to-find-free-campsites": [
    {
      type: "product-grid",
      title: "How to Find Free Campsites — Quick Comparison",
      items: [
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", asin: "B006QF3TW4", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "Wise Owl Outfitters Hammock for Camping Double Hammocks Gear", category: "", icon: "🏕️", asin: "B016CHAMX4", link: "https://www.amazon.com/dp/B016CHAMX4?tag=camprally-20" },
        { label: "8/12/16Pack Tent Stake with Hammer", category: "", icon: "🏕️", asin: "B0BH98NRPD", link: "https://www.amazon.com/dp/B0BH98NRPD?tag=camprally-20" },
        { label: "BROWEY 1600W", category: "", icon: "🏕️", asin: "B0F8QRW8XK", link: "https://www.amazon.com/dp/B0F8QRW8XK?tag=camprally-20" },
        { label: "4\" Survival Ferro Rod Drilled Flint Fire Starter and Striker", category: "", icon: "🏕️", asin: "B00PSGOM32", link: "https://www.amazon.com/dp/B00PSGOM32?tag=camprally-20" },
        { label: "Lichamp LED Camping Lantern", category: "", icon: "🏕️", asin: "B08WWX5GTZ", link: "https://www.amazon.com/dp/B08WWX5GTZ?tag=camprally-20" },
      ]
    },
  ],
  "how-to-pack-light-camping": [
    {
      type: "product-grid",
      title: "How to Pack Light for Camping — Quick Comparison",
      items: [
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", asin: "B006QF3TW4", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "Fiskars X7 Small Hatchet Axe 14\"", category: "", icon: "🏕️", asin: "B0002YTO7E", link: "https://www.amazon.com/dp/B0002YTO7E?tag=camprally-20" },
        { label: "Travel Utensils with Case", category: "", icon: "🏕️", asin: "B0CGV18G25", link: "https://www.amazon.com/dp/B0CGV18G25?tag=camprally-20" },
        { label: "Mini First Aid Kit", category: "", icon: "🏕️", asin: "B0DB794BKQ", link: "https://www.amazon.com/dp/B0DB794BKQ?tag=camprally-20" },
        { label: "DUDE Wipes Unscented Adult Flushable Wet Wipes", category: "", icon: "🏕️", asin: "B010NE2XPC", link: "https://www.amazon.com/dp/B010NE2XPC?tag=camprally-20" },
        { label: "SZHLUX Camping Hammock Double & Single Portable Hammocks", category: "", icon: "🏕️", asin: "B09VGNJTPW", link: "https://www.amazon.com/dp/B09VGNJTPW?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-gps-compass-hiking": [
    {
      type: "product-grid",
      title: "Best Budget GPS and Compass for Hiking — Quick Comparison",
      items: [
        { label: "Garmin inReach® Mini 3 Plus", category: "", icon: "🏕️", asin: "B0G4RST8LV", link: "https://www.amazon.com/dp/B0G4RST8LV?tag=camprally-20" },
        { label: "Garmin GPSMAP 65s", category: "", icon: "🏕️", asin: "B08HR5CXCK", link: "https://www.amazon.com/dp/B08HR5CXCK?tag=camprally-20" },
        { label: "ZOLEO Satellite Communicator", category: "", icon: "🏕️", asin: "B07X59RH7T", link: "https://www.amazon.com/dp/B07X59RH7T?tag=camprally-20" },
        { label: "Garmin inReach® Messenger Satellite Communicator", category: "", icon: "🏕️", asin: "B0BFBZR4KW", link: "https://www.amazon.com/dp/B0BFBZR4KW?tag=camprally-20" },
        { label: "Spot Gen 4 Satellite GPS Messenger", category: "", icon: "🏕️", asin: "B08F998MFH", link: "https://www.amazon.com/dp/B08F998MFH?tag=camprally-20" },
        { label: "Garmin Foretrex 801", category: "", icon: "🏕️", asin: "B0BZWXWGYK", link: "https://www.amazon.com/dp/B0BZWXWGYK?tag=camprally-20" },
      ]
    },
  ],
  "affordable-water-filtration-camping": [
    {
      type: "product-grid",
      title: "Affordable Water Filtration for Camping — Quick Comparison",
      items: [
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", asin: "B006QF3TW4", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "Sawyer Squeeze Water Filtration System", category: "", icon: "🏕️", asin: "B0DTJK394Q", link: "https://www.amazon.com/dp/B0DTJK394Q?tag=camprally-20" },
        { label: "Camco Tastepure RV Water Filter", category: "", icon: "🏕️", asin: "B0006IX87S", link: "https://www.amazon.com/dp/B0006IX87S?tag=camprally-20" },
        { label: "Sawyer Products SP128 Mini Water Filtration System", category: "", icon: "🏕️", asin: "B00FA2RLX2", link: "https://www.amazon.com/dp/B00FA2RLX2?tag=camprally-20" },
        { label: "Sawyer Products SP105 MINI Water Filtration System", category: "", icon: "🏕️", asin: "B00TOX6UM6", link: "https://www.amazon.com/dp/B00TOX6UM6?tag=camprally-20" },
        { label: "Membrane Solutions Personal Water Filter Straw S1", category: "", icon: "🏕️", asin: "B07SYYQZDN", link: "https://www.amazon.com/dp/B07SYYQZDN?tag=camprally-20" },
      ]
    },
  ],
  "affordable-headlamps-camping": [
    {
      type: "product-grid",
      title: "Affordable Headlamps for Camping - Top Picks — Quick Comparison",
      items: [
        { label: "Energizer LED Rechargeable Headlamp", category: "", icon: "🏕️", asin: "B0GYV9PM6H", link: "https://www.amazon.com/dp/B0GYV9PM6H?tag=camprally-20" },
        { label: "Nitecore NU20 Classic Ultralight Headlamp", category: "", icon: "🏕️", asin: "B0DCQDXSS5", link: "https://www.amazon.com/dp/B0DCQDXSS5?tag=camprally-20" },
        { label: "Energizer PRO-260 LED Headlamp", category: "", icon: "🏕️", asin: "B083JWX9PK", link: "https://www.amazon.com/dp/B083JWX9PK?tag=camprally-20" },
        { label: "Energizer PRO-315 LED Headlamp", category: "", icon: "🏕️", asin: "B083JWLP4Y", link: "https://www.amazon.com/dp/B083JWLP4Y?tag=camprally-20" },
        { label: "Energizer LED Headlamp PRO", category: "", icon: "🏕️", asin: "B092RHC2FY", link: "https://www.amazon.com/dp/B092RHC2FY?tag=camprally-20" },
        { label: "Energizer LED Headlamp PRO", category: "", icon: "🏕️", asin: "B0CG825SSQ", link: "https://www.amazon.com/dp/B0CG825SSQ?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-multitool-camping": [
    {
      type: "product-grid",
      title: "Best Budget Multi-Tool for Camping — Quick Comparison",
      items: [
        { label: "Rhino USA Folding Survival Shovel with Pick", category: "", icon: "🏕️", asin: "B07BH7C339", link: "https://www.amazon.com/dp/B07BH7C339?tag=camprally-20" },
        { label: "LEATHERMAN Wingman Multi-Tool", category: "", icon: "🏕️", asin: "B005DI0XM4", link: "https://www.amazon.com/dp/B005DI0XM4?tag=camprally-20" },
        { label: "BIIB Gifts for Men", category: "", icon: "🏕️", asin: "B09DYDTD2G", link: "https://www.amazon.com/dp/B09DYDTD2G?tag=camprally-20" },
        { label: "MOSSY OAK 21-in-1 Multitool", category: "", icon: "🏕️", asin: "B084VJFX9M", link: "https://www.amazon.com/dp/B084VJFX9M?tag=camprally-20" },
        { label: "Gerber Gear Truss 17-in-1 EDC Needle Nose Pliers Multi tool", category: "", icon: "🏕️", asin: "B07DDDM35D", link: "https://www.amazon.com/dp/B07DDDM35D?tag=camprally-20" },
        { label: "LEATHERMAN Wave Plus 18-in-1 Multi-Tool", category: "", icon: "🏕️", asin: "B079MJ6MLV", link: "https://www.amazon.com/dp/B079MJ6MLV?tag=camprally-20" },
      ]
    },
  ],
  "how-to-start-camping-no-gear": [
    {
      type: "product-grid",
      title: "How to Start Camping With No Gear — Quick Comparison",
      items: [
        { label: "Coleman Sundome Camping Tent with Rainfly", category: "", icon: "🏕️", asin: "B0D7QHY574", link: "https://www.amazon.com/dp/B0D7QHY574?tag=camprally-20" },
        { label: "Coleman Brazos 20/30°F Adult Cool-Weather Sleeping Bag", category: "", icon: "🏕️", asin: "B0DHJL8CMJ", link: "https://www.amazon.com/dp/B0DHJL8CMJ?tag=camprally-20" },
        { label: "Klymit Static V Sleeping Pad Green", category: "", icon: "🏕️", asin: "B082429QGK", link: "https://www.amazon.com/dp/B082429QGK?tag=camprally-20" },
        { label: "Etekcity Ultralight Portable Outdoor Backpacking Camping", category: "", icon: "🏕️", asin: "B07VYNRKCS", link: "https://www.amazon.com/dp/B07VYNRKCS?tag=camprally-20" },
        { label: "Squeeze Water Filtration System", category: "", icon: "🏕️", asin: "B0DVHL8FG4", link: "https://www.amazon.com/dp/B0DVHL8FG4?tag=camprally-20" },
        { label: "Blukar 116 LED Camping Lantern Rechargeable", category: "", icon: "🏕️", asin: "B0CBV87CYX", link: "https://www.amazon.com/dp/B0CBV87CYX?tag=camprally-20" },
      ]
    },
  ],
  "best-time-year-camp-free": [
    {
      type: "product-grid",
      title: "Best Time of Year to Camp for Free — Quick Comparison",
      items: [
        { label: "Coleman Tents Coleman Sundome Tent", category: "", icon: "🏕️", asin: "B014LSDUA8", link: "https://www.amazon.com/dp/B014LSDUA8?tag=camprally-20" },
        { label: "Teton Celsius Regular", category: "", icon: "🏕️", asin: "B0D88VH3XN", link: "https://www.amazon.com/dp/B0D88VH3XN?tag=camprally-20" },
        { label: "Klymit Static V Sleeping Pad Green", category: "", icon: "🏕️", asin: "B082429QGK", link: "https://www.amazon.com/dp/B082429QGK?tag=camprally-20" },
        { label: "Stanley Adventure Stainless Steel Camping Cooking Set", category: "", icon: "🏕️", asin: "B0C79G8L6S", link: "https://www.amazon.com/dp/B0C79G8L6S?tag=camprally-20" },
        { label: "Squeeze Water Filtration System", category: "", icon: "🏕️", asin: "B0DVHL8FG4", link: "https://www.amazon.com/dp/B0DVHL8FG4?tag=camprally-20" },
        { label: "BLACK DIAMOND Spot 400-R Headlamp", category: "", icon: "🏕️", asin: "B09NQK2581", link: "https://www.amazon.com/dp/B09NQK2581?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-sleeping-bags-cold-weather": [
    {
      type: "product-grid",
      title: "Best Budget Sleeping Bags for Cold Weather Camping + Cheap Ideas — Quick Comparison",
      items: [
        { label: "Coleman Brazos 20/30°F Adult Cool-Weather Sleeping Bag", category: "", icon: "🏕️", asin: "B0DHJL8CMJ", link: "https://www.amazon.com/dp/B0DHJL8CMJ?tag=camprally-20" },
        { label: "Coleman Brazos Cold-Weather Sleeping Bag", category: "", icon: "🏕️", asin: "B0BXMW1TJ9", link: "https://www.amazon.com/dp/B0BXMW1TJ9?tag=camprally-20" },
        { label: "HiZYNICE Sleeping Bags for Adults XXL Cold Weather Green 0F", category: "", icon: "🏕️", asin: "B0CBX96X8T", link: "https://www.amazon.com/dp/B0CBX96X8T?tag=camprally-20" },
        { label: "Teton Celsius Regular", category: "", icon: "🏕️", asin: "B00DDP3EHK", link: "https://www.amazon.com/dp/B00DDP3EHK?tag=camprally-20" },
        { label: "Teton Celsius Regular", category: "", icon: "🏕️", asin: "B0D88VH3XN", link: "https://www.amazon.com/dp/B0D88VH3XN?tag=camprally-20" },
        { label: "VENTURE 4TH Backpacking Sleeping Bag for Camping", category: "", icon: "🏕️", asin: "B0896X17S5", link: "https://www.amazon.com/dp/B0896X17S5?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-camping-knife": [
    {
      type: "product-grid",
      title: "Best Budget Camping Knife Under $30 for Camp Chores — Quick Comparison",
      items: [
        { label: "Morakniv Companion Fixed Blade Outdoor Knife with Stainless", category: "", icon: "🏕️", asin: "B094D5QJV5", link: "https://www.amazon.com/dp/B094D5QJV5?tag=camprally-20" },
        { label: "Amazon Basics 8-in-1 Stainless Steel Multitool with Safety", category: "", icon: "🏕️", asin: "B07TQ86781", link: "https://www.amazon.com/dp/B07TQ86781?tag=camprally-20" },
        { label: "Gerber Suspension NXT 15-in-1 Multitool Pliers", category: "", icon: "🏕️", asin: "B07DD69QN3", link: "https://www.amazon.com/dp/B07DD69QN3?tag=camprally-20" },
        { label: "Multitool Camping", category: "", icon: "🏕️", asin: "B082MGRYRR", link: "https://www.amazon.com/dp/B082MGRYRR?tag=camprally-20" },
      ]
    },
  ],
  "budget-camp-chairs-that-last": [
    {
      type: "product-grid",
      title: "Budget Camp Chairs That Last — Quick Comparison",
      items: [
        { label: "Coleman Portable Camping Chair with 4-Can Cooler", category: "", icon: "🏕️", asin: "B00339C3P0", link: "https://www.amazon.com/dp/B00339C3P0?tag=camprally-20" },
        { label: "VEVOR Oversized Camping Folding Chair", category: "", icon: "🏕️", asin: "B0C9MF8L3N", link: "https://www.amazon.com/dp/B0C9MF8L3N?tag=camprally-20" },
        { label: "Amazon Basics Camping Chair Large", category: "", icon: "🏕️", asin: "B074YRN643", link: "https://www.amazon.com/dp/B074YRN643?tag=camprally-20" },
        { label: "ONETIGRIS Tigerblade Camping Chair", category: "", icon: "🏕️", asin: "B0CQJR8NLW", link: "https://www.amazon.com/dp/B0CQJR8NLW?tag=camprally-20" },
        { label: "Coleman Broadband Mesh Quad Camping Chair with Carry Bag", category: "", icon: "🏕️", asin: "B00BPWDMOS", link: "https://www.amazon.com/dp/B00BPWDMOS?tag=camprally-20" },
        { label: "EMERIT Camping Chair", category: "", icon: "🏕️", asin: "B0DFPH7K8C", link: "https://www.amazon.com/dp/B0DFPH7K8C?tag=camprally-20" },
      ]
    },
  ],
  "affordable-rain-gear-camping": [
    {
      type: "product-grid",
      title: "Affordable Rain Gear for Camping — Quick Comparison",
      items: [
        { label: "FROGG TOGGS Men’s Ultra-Lite2 Rain Suit", category: "", icon: "🏕️", asin: "B0BZFTL523", link: "https://www.amazon.com/dp/B0BZFTL523?tag=camprally-20" },
        { label: "PREPARED4X Emergency Mylar Poncho", category: "", icon: "🏕️", asin: "B0BKH8BJ3Q", link: "https://www.amazon.com/dp/B0BKH8BJ3Q?tag=camprally-20" },
        { label: "RAINDEWAY 8x10 Feet Tarp Waterproof 9Mil Multipurpose Poly", category: "", icon: "🏕️", asin: "B0DSSLFGJ8", link: "https://www.amazon.com/dp/B0DSSLFGJ8?tag=camprally-20" },
        { label: "CARTMAN 10x12Ft Multipurpose Waterproof Poly Tarp Cover 8", category: "", icon: "🏕️", asin: "B089Q18CCZ", link: "https://www.amazon.com/dp/B089Q18CCZ?tag=camprally-20" },
        { label: "Amazon Basics Waterproof Multipurpose Camping Tarp", category: "", icon: "🏕️", asin: "B0748HGDVD", link: "https://www.amazon.com/dp/B0748HGDVD?tag=camprally-20" },
        { label: "Unigear Hammock Rain Fly Waterproof Camping Tent Tarp", category: "", icon: "🏕️", asin: "B07F8854P2", link: "https://www.amazon.com/dp/B07F8854P2?tag=camprally-20" },
      ]
    },
  ],
  "budget-portable-camping-stoves-compared": [
    {
      type: "product-grid",
      title: "Camping Stove Price Comparison: Budget Stoves From $13 to $100 — Quick Comparison",
      items: [
        { label: "Etekcity Ultralight Portable Outdoor Backpacking Camping", category: "", icon: "🏕️", asin: "B07VYNRKCS", link: "https://www.amazon.com/dp/B07VYNRKCS?tag=camprally-20" },
        { label: "Odoland 1L Heat Exchanger Backpacking and Camping Stove", category: "", icon: "🏕️", asin: "B0GQZ5D1HR", link: "https://www.amazon.com/dp/B0GQZ5D1HR?tag=camprally-20" },
        { label: "Stanley Adventure Stainless Steel Camping Cooking Set", category: "", icon: "🏕️", asin: "B0C79G8L6S", link: "https://www.amazon.com/dp/B0C79G8L6S?tag=camprally-20" },
        { label: "Coleman Gas Camping Stove", category: "", icon: "🏕️", asin: "B00005OU9D", link: "https://www.amazon.com/dp/B00005OU9D?tag=camprally-20" },
        { label: "Jetboil Zip Camping Stove Cooking System", category: "", icon: "🏕️", asin: "B004UVPDUM", link: "https://www.amazon.com/dp/B004UVPDUM?tag=camprally-20" },
        { label: "Coleman Triton 2-Burner Propane Stove", category: "", icon: "🏕️", asin: "B09HN1C1YJ", link: "https://www.amazon.com/dp/B09HN1C1YJ?tag=camprally-20" },
      ]
    },
  ],
  "best-cheap-camping-tables": [
    {
      type: "product-grid",
      title: "Best Cheap Camping Tables for Cooking — Quick Comparison",
      items: [
        { label: "TREKOLOGY Compact Mini Camping Table", category: "", icon: "🏕️", asin: "B0CSD3WQKJ", link: "https://www.amazon.com/dp/B0CSD3WQKJ?tag=camprally-20" },
        { label: "Byliable Folding Camping Table", category: "", icon: "🏕️", asin: "B0DPW7RFC7", link: "https://www.amazon.com/dp/B0DPW7RFC7?tag=camprally-20" },
        { label: "Coleman Outdoor Folding Table", category: "", icon: "🏕️", asin: "B0CZDRT3F2", link: "https://www.amazon.com/dp/B0CZDRT3F2?tag=camprally-20" },
        { label: "GCI OUTDOOR Slim-Fold Cook Station", category: "", icon: "🏕️", asin: "B00U9BHKM6", link: "https://www.amazon.com/dp/B00U9BHKM6?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-sleeping-pads-under-50": [
    {
      type: "product-grid",
      title: "Best Budget Sleeping Pads Under $50 for Camping — Quick Comparison",
      items: [
        { label: "HIKENTURE Ultralight Camping Sleeping Pad", category: "", icon: "🏕️", asin: "B09YY89GT6", link: "https://www.amazon.com/dp/B09YY89GT6?tag=camprally-20" },
        { label: "Amazon Basics Camping Sleeping Pad with Quick-Inflate", category: "", icon: "🏕️", asin: "B0FD97YGX6", link: "https://www.amazon.com/dp/B0FD97YGX6?tag=camprally-20" },
        { label: "Klymit Static V Sleeping Pad Green", category: "", icon: "🏕️", asin: "B082429QGK", link: "https://www.amazon.com/dp/B082429QGK?tag=camprally-20" },
        { label: "Therm-a-Rest Z Lite Sol Camping and Backpacking Sleeping Pad", category: "", icon: "🏕️", asin: "B0CN4R2QS2", link: "https://www.amazon.com/dp/B0CN4R2QS2?tag=camprally-20" },
      ]
    },
  ],
  "budget-camping-cookware-that-works": [
    {
      type: "product-grid",
      title: "Cheap Camping Cookware That Actually Works — Quick Comparison",
      items: [
        { label: "Stanley Adventure Stainless Steel Camping Cooking Set", category: "", icon: "🏕️", asin: "B0C79G8L6S", link: "https://www.amazon.com/dp/B0C79G8L6S?tag=camprally-20" },
        { label: "GSI Outdoors Cascadian Table Set I 6-Piece Camping", category: "", icon: "🏕️", asin: "B001LRPSUS", link: "https://www.amazon.com/dp/B001LRPSUS?tag=camprally-20" },
        { label: "Etekcity Ultralight Portable Outdoor Backpacking Camping", category: "", icon: "🏕️", asin: "B07VYNRKCS", link: "https://www.amazon.com/dp/B07VYNRKCS?tag=camprally-20" },
        { label: "Portable Camping Kitchen Utensil Set-27 Piece Cookware Kit", category: "", icon: "🏕️", asin: "B09B4HCTC1", link: "https://www.amazon.com/dp/B09B4HCTC1?tag=camprally-20" },
        { label: "Odoland 1L Heat Exchanger Backpacking and Camping Stove", category: "", icon: "🏕️", asin: "B0GQZ5D1HR", link: "https://www.amazon.com/dp/B0GQZ5D1HR?tag=camprally-20" },
        { label: "GCI OUTDOOR Slim-Fold Cook Station", category: "", icon: "🏕️", asin: "B00U9BHKM6", link: "https://www.amazon.com/dp/B00U9BHKM6?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-camping-cots": [
    {
      type: "product-grid",
      title: "Best Budget Camping Cots — Getting Off the Ground Without Overpaying — Quick Comparison",
      items: [
        { label: "Coleman Tents Coleman Sundome Tent", category: "", icon: "🏕️", asin: "B014LSDUA8", link: "https://www.amazon.com/dp/B014LSDUA8?tag=camprally-20" },
        { label: "Coleman Trailhead II Large Folding Cot with Easy Setup", category: "", icon: "🏕️", asin: "B003696236", link: "https://www.amazon.com/dp/B003696236?tag=camprally-20" },
        { label: "Outsunny 2 Person Cot Tent 4-in-1 Elevated Bed Combo", category: "", icon: "🏕️", asin: "B07N8LKWN4", link: "https://www.amazon.com/dp/B07N8LKWN4?tag=camprally-20" },
        { label: "JEAREY Folding Camping Cot for Adults", category: "", icon: "🏕️", asin: "B0FY2W4RWX", link: "https://www.amazon.com/dp/B0FY2W4RWX?tag=camprally-20" },
        { label: "Night Cat Camping Cot Tent", category: "", icon: "🏕️", asin: "B0CRYNPH7T", link: "https://www.amazon.com/dp/B0CRYNPH7T?tag=camprally-20" },
        { label: "Outsunny Camping Tent Cot 6-in-1 Single Person Folding Tent", category: "", icon: "🏕️", asin: "B00EVBVB70", link: "https://www.amazon.com/dp/B00EVBVB70?tag=camprally-20" },
      ]
    },
  ],
  "best-sleeping-bag-liners-camping": [
    {
      type: "product-grid",
      title: "Sleeping Bag Liners — The Cheapest Way to Add Warmth — Quick Comparison",
      items: [
        { label: "Sea to Summit Reactor Insulated Sleeping Bag Liner", category: "", icon: "🏕️", asin: "B0CT67MSSN", link: "https://www.amazon.com/dp/B0CT67MSSN?tag=camprally-20" },
        { label: "Litume Fleece Sleeping Bag Liner for Cold Weather", category: "", icon: "🏕️", asin: "B0837GD38D", link: "https://www.amazon.com/dp/B0837GD38D?tag=camprally-20" },
        { label: "REDCAMP Fleece Sleeping Bag Liner for Adult", category: "", icon: "🏕️", asin: "B07FFRRPMQ", link: "https://www.amazon.com/dp/B07FFRRPMQ?tag=camprally-20" },
        { label: "Snugpak Fleece Sleeping Bag Liner with Side Zip", category: "", icon: "🏕️", asin: "B0019MEUEA", link: "https://www.amazon.com/dp/B0019MEUEA?tag=camprally-20" },
        { label: "Mixweer 3 Pcs Fleece Sleeping Bag Liner for Adult Warm", category: "", icon: "🏕️", asin: "B0BTYHRX4D", link: "https://www.amazon.com/dp/B0BTYHRX4D?tag=camprally-20" },
        { label: "Sleeping Bag Liner", category: "", icon: "🏕️", asin: "B06XBW19QR", link: "https://www.amazon.com/dp/B06XBW19QR?tag=camprally-20" },
      ]
    },
  ],
  "best-4-season-tents-under-300": [
    {
      type: "product-grid",
      title: "Best Budget 4-Season Tents Under $300: Inexpensive Winter Tents — Quick Comparison",
      items: [
        { label: "Clostnature 4 Season Backpacking Tent", category: "", icon: "🏕️", asin: "B08JSMQ1KF", link: "https://www.amazon.com/dp/B08JSMQ1KF?tag=camprally-20" },
        { label: "1/2 Person 4 Season Backpacking Tent", category: "", icon: "🏕️", asin: "B0B8HC5CGW", link: "https://www.amazon.com/dp/B0B8HC5CGW?tag=camprally-20" },
        { label: "BISINNA 4 Season Tent for Backpacking Winter Tents 2 Person", category: "", icon: "🏕️", asin: "B0FWB9NCWB", link: "https://www.amazon.com/dp/B0FWB9NCWB?tag=camprally-20" },
        { label: "OneTigris Stella 4 Season Camping Tent Backpacking", category: "", icon: "🏕️", asin: "B0F52BNCN3", link: "https://www.amazon.com/dp/B0F52BNCN3?tag=camprally-20" },
        { label: "GEERTOP 2 Person Backpacking Tent", category: "", icon: "🏕️", asin: "B07X381HLD", link: "https://www.amazon.com/dp/B07X381HLD?tag=camprally-20" },
        { label: "Forceatt Tent for 2 and 3 Person is Waterproof and Windproof", category: "", icon: "🏕️", asin: "B083R68NSV", link: "https://www.amazon.com/dp/B083R68NSV?tag=camprally-20" },
      ]
    },
  ],
  "leaf-peeping-camping-destinations": [
    {
      type: "product-grid",
      title: "Leaf-Peeping Camping — Timing the Colour and Booking Before It Peaks — Quick Comparison",
      items: [
        { label: "Buffalo Games", category: "", icon: "🏕️", asin: "B07VR239S8", link: "https://www.amazon.com/dp/B07VR239S8?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-socks": [
    {
      type: "product-grid",
      title: "The Most Important Gear Most Campers Ignore: A Good Pair of Socks — Quick Comparison",
      items: [
        { label: "Sock It To Me Men's Crew", category: "", icon: "🏕️", asin: "B07THXDHGV", link: "https://www.amazon.com/dp/B07THXDHGV?tag=camprally-20" },
        { label: "Lavley Outdoors Socks Hiking Camping Gift for Nature Lovers", category: "", icon: "🏕️", asin: "B085R8591S", link: "https://www.amazon.com/dp/B085R8591S?tag=camprally-20" },
        { label: "HAPPYPOP Sports Gifts for Men Women", category: "", icon: "🏕️", asin: "B0DJ6ZD2XD", link: "https://www.amazon.com/dp/B0DJ6ZD2XD?tag=camprally-20" },
        { label: "Zmart Funny Socks for Men Women", category: "", icon: "🏕️", asin: "B0DX1G7LJY", link: "https://www.amazon.com/dp/B0DX1G7LJY?tag=camprally-20" },
        { label: "Dickies Men's Dri-tech Original Moisture Control Crew Socks", category: "", icon: "🏕️", asin: "B07VCMSK8B", link: "https://www.amazon.com/dp/B07VCMSK8B?tag=camprally-20" },
        { label: "Hot Sox Women's Fun Nature & Outdoors Crew Socks", category: "", icon: "🏕️", asin: "B074QY3KF1", link: "https://www.amazon.com/dp/B074QY3KF1?tag=camprally-20" },
      ]
    },
  ],
  "camping-with-kids-first-trip": [
    {
      type: "product-grid",
      title: "Camping With Kids — Making the First Trip One They Want to Repeat — Quick Comparison",
      items: [
        { label: "The Ultimate Camping Would You Rather?: 350+ Silly Questions", category: "", icon: "🏕️", asin: "B0H5ZNW1TV", link: "https://www.amazon.com/dp/B0H5ZNW1TV?tag=camprally-20" },
        { label: "Wise Owl Outfitters Kids Hammock", category: "", icon: "🏕️", asin: "B0734L7LTX", link: "https://www.amazon.com/dp/B0734L7LTX?tag=camprally-20" },
        { label: "Hasbro Gaming Yahtzee Dice Game", category: "", icon: "🏕️", asin: "B0FH7CNJLW", link: "https://www.amazon.com/dp/B0FH7CNJLW?tag=camprally-20" },
        { label: "Llama Llama Loves Camping", category: "", icon: "🏕️", asin: "1524787183", link: "https://www.amazon.com/dp/1524787183?tag=camprally-20" },
        { label: "Rock Painting Kit- Glow in The Dark Rock Kit", category: "", icon: "🏕️", asin: "B08HD89CX6", link: "https://www.amazon.com/dp/B08HD89CX6?tag=camprally-20" },
        { label: "WHAT DO YOU MEME? Kollide", category: "", icon: "🏕️", asin: "B0CTKR7JSK", link: "https://www.amazon.com/dp/B0CTKR7JSK?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-coffee-makers-under-40": [
    {
      type: "product-grid",
      title: "Best Camping Coffee Makers Under $40 — Real Coffee at a Campsite — Quick Comparison",
      items: [
        { label: "Black Rifle Coffee Company Dark Roast Ground Coffee", category: "", icon: "🏕️", asin: "B0BD9CYGC7", link: "https://www.amazon.com/dp/B0BD9CYGC7?tag=camprally-20" },
        { label: "Folgers Classic Roast Instant Coffee", category: "", icon: "🏕️", asin: "B01LB1J9BW", link: "https://www.amazon.com/dp/B01LB1J9BW?tag=camprally-20" },
        { label: "NESCAFÉ Gold Espresso Intense Instant Coffee", category: "", icon: "🏕️", asin: "B0CRJT1YK9", link: "https://www.amazon.com/dp/B0CRJT1YK9?tag=camprally-20" },
        { label: "French Press 34 OZ", category: "", icon: "🏕️", asin: "B0FKZZKHS5", link: "https://www.amazon.com/dp/B0FKZZKHS5?tag=camprally-20" },
        { label: "Blackout Coffee Morning Reaper Ground Coffee", category: "", icon: "🏕️", asin: "B07QTCBCZZ", link: "https://www.amazon.com/dp/B07QTCBCZZ?tag=camprally-20" },
        { label: "Death Wish Coffee Organic Dark Roast Ground Coffee", category: "", icon: "🏕️", asin: "B006CQ1ZHI", link: "https://www.amazon.com/dp/B006CQ1ZHI?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-lanterns-under-30": [
    {
      type: "product-grid",
      title: "Best Affordable Camping Lanterns Under $30: Cheap, Lightweight LED Picks — Quick Comparison",
      items: [
        { label: "Blukar 116 LED Camping Lantern Rechargeable", category: "", icon: "🏕️", asin: "B0CBV87CYX", link: "https://www.amazon.com/dp/B0CBV87CYX?tag=camprally-20" },
        { label: "Yonktoo Camping Lantern Rechargeable", category: "", icon: "🏕️", asin: "B0DBZ9BTM8", link: "https://www.amazon.com/dp/B0DBZ9BTM8?tag=camprally-20" },
        { label: "Stainless Steel Water Bottle with Camping Lantern & Night", category: "", icon: "🏕️", asin: "B0FYFMPLVF", link: "https://www.amazon.com/dp/B0FYFMPLVF?tag=camprally-20" },
        { label: "Etekcity LED Camping Lanterns", category: "", icon: "🏕️", asin: "B00XM8HTIS", link: "https://www.amazon.com/dp/B00XM8HTIS?tag=camprally-20" },
        { label: "Lichamp LED Camping Lantern", category: "", icon: "🏕️", asin: "B08WWX5GTZ", link: "https://www.amazon.com/dp/B08WWX5GTZ?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-hiking-backpacks-under-100": [
    {
      type: "product-grid",
      title: "Best Hiking Backpacks Under $100 — Fit First, Features Second — Quick Comparison",
      items: [
        { label: "Teton 55L Scout Internal Frame Backpack for Hiking", category: "", icon: "🏕️", asin: "B09DQZBBFG", link: "https://www.amazon.com/dp/B09DQZBBFG?tag=camprally-20" },
        { label: "AONIJIE Hydration Vest Pack Backpack 5L 5.5L Marathoner", category: "", icon: "🏕️", asin: "B07QNPZB6V", link: "https://www.amazon.com/dp/B07QNPZB6V?tag=camprally-20" },
        { label: "SKYSPER Small Hiking Backpack", category: "", icon: "🏕️", asin: "B0BGKYB199", link: "https://www.amazon.com/dp/B0BGKYB199?tag=camprally-20" },
        { label: "Diamond Candy 40L Hiking Backpack Waterproof Daypack for Men", category: "", icon: "🏕️", asin: "B00MPHNAA8", link: "https://www.amazon.com/dp/B00MPHNAA8?tag=camprally-20" },
        { label: "WoneNice 50L", category: "", icon: "🏕️", asin: "B07M9NGMZ5", link: "https://www.amazon.com/dp/B07M9NGMZ5?tag=camprally-20" },
        { label: "MOUNTAINTOP 40L Hiking Backpack", category: "", icon: "🏕️", asin: "B0FQ5LNM5N", link: "https://www.amazon.com/dp/B0FQ5LNM5N?tag=camprally-20" },
      ]
    },
  ],
  "how-to-stay-warm-camping-cold-nights": [
    {
      type: "product-grid",
      title: "How to Stay Warm Camping — The Layers and the Mistakes — Quick Comparison",
      items: [
        { label: "Momcozy Universal Stroller Footmuff", category: "", icon: "🏕️", asin: "B0DKXZSN9B", link: "https://www.amazon.com/dp/B0DKXZSN9B?tag=camprally-20" },
        { label: "VENTURE 4TH Backpacking Sleeping Bag for Camping", category: "", icon: "🏕️", asin: "B0896X17S5", link: "https://www.amazon.com/dp/B0896X17S5?tag=camprally-20" },
        { label: "Teton Celsius Regular", category: "", icon: "🏕️", asin: "B00DDP3EHK", link: "https://www.amazon.com/dp/B00DDP3EHK?tag=camprally-20" },
        { label: "HiZYNICE Sleeping Bags for Adults XXL Cold Weather Green 0F", category: "", icon: "🏕️", asin: "B0CBX96X8T", link: "https://www.amazon.com/dp/B0CBX96X8T?tag=camprally-20" },
        { label: "MalloMe Sleeping Bags for Adults Cold Weather & Warm", category: "", icon: "🏕️", asin: "B077XQDZW4", link: "https://www.amazon.com/dp/B077XQDZW4?tag=camprally-20" },
        { label: "3-4 Season Sleeping Bag for Adults & Kids", category: "", icon: "🏕️", asin: "B07BHJ2YYG", link: "https://www.amazon.com/dp/B07BHJ2YYG?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-blankets-under-40": [
    {
      type: "product-grid",
      title: "Best Camping Blankets Under $40 — Warmth You Can Throw in the Truck — Quick Comparison",
      items: [
        { label: "Large Fleece Travel Throw Blanket for Couch", category: "", icon: "🏕️", asin: "B0BWTYCLHN", link: "https://www.amazon.com/dp/B0BWTYCLHN?tag=camprally-20" },
        { label: "PuTian Merino Wool Blanket Camping Outdoor Blanket", category: "", icon: "🏕️", asin: "B09B736FFX", link: "https://www.amazon.com/dp/B09B736FFX?tag=camprally-20" },
        { label: "REDCAMP Large Camping Blanket with Sherpa Lining", category: "", icon: "🏕️", asin: "B08N4RV9HS", link: "https://www.amazon.com/dp/B08N4RV9HS?tag=camprally-20" },
        { label: "Camping Blanket Camping Lovers Gift Ideas for Men or Woman", category: "", icon: "🏕️", asin: "B09LRSMJS9", link: "https://www.amazon.com/dp/B09LRSMJS9?tag=camprally-20" },
        { label: "Large Waterproof Outdoor Blanket Thick Fleece 80\" x 58\"", category: "", icon: "🏕️", asin: "B0CNXQ936R", link: "https://www.amazon.com/dp/B0CNXQ936R?tag=camprally-20" },
        { label: "ACUSHLA Merino Wool Camp Blanket", category: "", icon: "🏕️", asin: "B09PMH8MRW", link: "https://www.amazon.com/dp/B09PMH8MRW?tag=camprally-20" },
      ]
    },
  ],
  "fall-camping-gear-essentials": [
    {
      type: "product-grid",
      title: "Fall Camping Gear — What Actually Changes When the Nights Get Cold — Quick Comparison",
      items: [
        { label: "Core 9 Person Instant Cabin Tent", category: "", icon: "🏕️", asin: "B00VFH1RQS", link: "https://www.amazon.com/dp/B00VFH1RQS?tag=camprally-20" },
        { label: "Coleman Sundome Camping Tent with Rainfly", category: "", icon: "🏕️", asin: "B0D7QHY574", link: "https://www.amazon.com/dp/B0D7QHY574?tag=camprally-20" },
        { label: "CORE Instant Cabin Tents", category: "", icon: "🏕️", asin: "B07DRQH7RQ", link: "https://www.amazon.com/dp/B07DRQH7RQ?tag=camprally-20" },
        { label: "FanttikOutdoor 4/6/8/10 Person Instant Tent for Camping", category: "", icon: "🏕️", asin: "B0CR144NCS", link: "https://www.amazon.com/dp/B0CR144NCS?tag=camprally-20" },
        { label: "FanttikOutdoor Camping Tent 4/6/8/10 Person Instant Cabin", category: "", icon: "🏕️", asin: "B0DHWVNMKM", link: "https://www.amazon.com/dp/B0DHWVNMKM?tag=camprally-20" },
        { label: "EVER ADVANCED 4 Person Blackout Camping Tent", category: "", icon: "🏕️", asin: "B0FVLQ46GM", link: "https://www.amazon.com/dp/B0FVLQ46GM?tag=camprally-20" },
      ]
    },
  ],
  "labor-day-camping-weekend-guide": [
    {
      type: "product-grid",
      title: "Labor Day Camping 2026 — How to Get a Site and What to Pack — Quick Comparison",
      items: [
        { label: "Personalized Camper Camping Garden Flag Welcome to Our", category: "", icon: "🏕️", asin: "B093L29XMF", link: "https://www.amazon.com/dp/B093L29XMF?tag=camprally-20" },
        { label: "Briarwood Lane Campfire S'mores Summer Garden Flag", category: "", icon: "🏕️", asin: "B081HYK215", link: "https://www.amazon.com/dp/B081HYK215?tag=camprally-20" },
        { label: "Hafhue Weekend Forecast 100% Camping Party Decor Flag", category: "", icon: "🏕️", asin: "B0C7TXR2DG", link: "https://www.amazon.com/dp/B0C7TXR2DG?tag=camprally-20" },
        { label: "MEKER Fire Color Changing Packets", category: "", icon: "🏕️", asin: "B0C9THKCWY", link: "https://www.amazon.com/dp/B0C9THKCWY?tag=camprally-20" },
        { label: "Portable Camping Kitchen Utensil Set-27 Piece Cookware Kit", category: "", icon: "🏕️", asin: "B09B4HCTC1", link: "https://www.amazon.com/dp/B09B4HCTC1?tag=camprally-20" },
        { label: "Hooqict 20 Pieces Camping Party Decorations Camping Themed", category: "", icon: "🏕️", asin: "B0FGDBK95G", link: "https://www.amazon.com/dp/B0FGDBK95G?tag=camprally-20" },
      ]
    },
  ],
  "camping-bug-tick-prevention-spring": [
    {
      type: "product-grid",
      title: "Camping Bug + Tick Prevention for Spring — Permethrin, DEET, and What Actually Works — Quick Comparison",
      items: [
        { label: "OFF! Deep Woods Tick & Mosquito Repellent Bug Spray", category: "", icon: "🏕️", asin: "B07D82N3MZ", link: "https://www.amazon.com/dp/B07D82N3MZ?tag=camprally-20" },
        { label: "Repel Sportsmen Max Mosquito & Insect Repellent 6.5 Oz", category: "", icon: "🏕️", asin: "B0FKQ2YP2C", link: "https://www.amazon.com/dp/B0FKQ2YP2C?tag=camprally-20" },
        { label: "TickCheck Tick Remover Value 3 Pack", category: "", icon: "🏕️", asin: "B07D6J52JJ", link: "https://www.amazon.com/dp/B07D6J52JJ?tag=camprally-20" },
        { label: "TickCheck Premium Tick Remover Kit", category: "", icon: "🏕️", asin: "B075DKL3Z6", link: "https://www.amazon.com/dp/B075DKL3Z6?tag=camprally-20" },
        { label: "OFF! Deep Woods Mosquito and Insect Repellent Wipes", category: "", icon: "🏕️", asin: "B0009EXM3E", link: "https://www.amazon.com/dp/B0009EXM3E?tag=camprally-20" },
        { label: "Boogie Insect Repellent Lotion for Mosquitoes", category: "", icon: "🏕️", asin: "B0BTR2DTWM", link: "https://www.amazon.com/dp/B0BTR2DTWM?tag=camprally-20" },
      ]
    },
  ],
  "memorial-day-camping-checklist-2026": [
    {
      type: "product-grid",
      title: "Memorial Day Camping Checklist 2026 — Your First Trip of the Season — Quick Comparison",
      items: [
        { label: "Packing List", category: "", icon: "🏕️", asin: "1441331913", link: "https://www.amazon.com/dp/1441331913?tag=camprally-20" },
        { label: "Ultimate RV Equipment Checklist", category: "", icon: "🏕️", asin: "B08FBT681W", link: "https://www.amazon.com/dp/B08FBT681W?tag=camprally-20" },
        { label: "Heveboik Camping Journal and RV Travel Log Book", category: "", icon: "🏕️", asin: "B0D57CT8NJ", link: "https://www.amazon.com/dp/B0D57CT8NJ?tag=camprally-20" },
        { label: "Where Should We Camp Next?: A 50-State Guide to Amazing", category: "", icon: "🏕️", asin: "1728221692", link: "https://www.amazon.com/dp/1728221692?tag=camprally-20" },
        { label: "Zonon 1 Pack Rv Checklist Board to Do List Boards Plastic", category: "", icon: "🏕️", asin: "B09DL27TRV", link: "https://www.amazon.com/dp/B09DL27TRV?tag=camprally-20" },
        { label: "Zonon 2 Pack Rv Checklist Board to Do List Boards Plastic", category: "", icon: "🏕️", asin: "B0FG26947G", link: "https://www.amazon.com/dp/B0FG26947G?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-trekking-poles": [
    {
      type: "product-grid",
      title: "Best Budget Trekking Poles: Cheap Hiking Poles Under $40 — Quick Comparison",
      items: [
        { label: "TrailBuddy Trekking Poles", category: "", icon: "🏕️", asin: "B01MRQCENJ", link: "https://www.amazon.com/dp/B01MRQCENJ?tag=camprally-20" },
        { label: "KINGGEAR Trekking Poles 7075 Aluminum Lightweight Hiking", category: "", icon: "🏕️", asin: "B08DNR9ZQQ", link: "https://www.amazon.com/dp/B08DNR9ZQQ?tag=camprally-20" },
        { label: "Cascade Mountain Tech Lightweight Aircraft-Grade Aluminum", category: "", icon: "🏕️", asin: "B01L2HYPNW", link: "https://www.amazon.com/dp/B01L2HYPNW?tag=camprally-20" },
        { label: "Telescopic Trekking Poles for Hiking", category: "", icon: "🏕️", asin: "B07Z7VGXH8", link: "https://www.amazon.com/dp/B07Z7VGXH8?tag=camprally-20" },
        { label: "Hiking Poles", category: "", icon: "🏕️", asin: "B0D6W3HV5Q", link: "https://www.amazon.com/dp/B0D6W3HV5Q?tag=camprally-20" },
        { label: "Amazon Basics Trekking Poles", category: "", icon: "🏕️", asin: "B0FPFFC5DK", link: "https://www.amazon.com/dp/B0FPFFC5DK?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-tarp-under-30": [
    {
      type: "product-grid",
      title: "Best Camping Tarps Under $30 — Top-Rated Picks — Quick Comparison",
      items: [
        { label: "RAINDEWAY 8x10 Feet Tarp Waterproof 9Mil Multipurpose Poly", category: "", icon: "🏕️", asin: "B0DSSLFGJ8", link: "https://www.amazon.com/dp/B0DSSLFGJ8?tag=camprally-20" },
        { label: "Amazon Basics Waterproof Multipurpose Camping Tarp", category: "", icon: "🏕️", asin: "B0748HGDVD", link: "https://www.amazon.com/dp/B0748HGDVD?tag=camprally-20" },
        { label: "CARTMAN 8x10Ft Multipurpose Waterproof Poly Tarp Cover 8 Mil", category: "", icon: "🏕️", asin: "B089PY2LCV", link: "https://www.amazon.com/dp/B089PY2LCV?tag=camprally-20" },
        { label: "CARTMAN 6x8Ft Multipurpose Waterproof Poly Tarp Cover 8 Mil", category: "", icon: "🏕️", asin: "B0BTLZBWQK", link: "https://www.amazon.com/dp/B0BTLZBWQK?tag=camprally-20" },
        { label: "CARTMAN 10x12Ft Multipurpose Waterproof Poly Tarp Cover 8", category: "", icon: "🏕️", asin: "B089Q18CCZ", link: "https://www.amazon.com/dp/B089Q18CCZ?tag=camprally-20" },
        { label: "Unigear Hammock Rain Fly Waterproof Camping Tent Tarp", category: "", icon: "🏕️", asin: "B07F8854P2", link: "https://www.amazon.com/dp/B07F8854P2?tag=camprally-20" },
      ]
    },
  ],
  "camping-with-dogs-checklist": [
    {
      type: "product-grid",
      title: "Complete Camping With Dogs Checklist — What to Bring, What to Skip — Quick Comparison",
      items: [
        { label: "Cibaabo Dog Water Bottle Portable with Food Container", category: "", icon: "🏕️", asin: "B0C7WHRQ4Y", link: "https://www.amazon.com/dp/B0C7WHRQ4Y?tag=camprally-20" },
        { label: "Kytely Large Collapsible Dog Bowls 2 Pack", category: "", icon: "🏕️", asin: "B08925JCB9", link: "https://www.amazon.com/dp/B08925JCB9?tag=camprally-20" },
        { label: "Rubyloo Original Doggy Bag™ Dog Travel Bag for Supplies", category: "", icon: "🏕️", asin: "B09GQRK5GL", link: "https://www.amazon.com/dp/B09GQRK5GL?tag=camprally-20" },
        { label: "6 Set Dog Travel Bag", category: "", icon: "🏕️", asin: "B08XJ2QLZ2", link: "https://www.amazon.com/dp/B08XJ2QLZ2?tag=camprally-20" },
        { label: "FXW Dog Playpen Storage Bag", category: "", icon: "🏕️", asin: "B0C6KCV3BS", link: "https://www.amazon.com/dp/B0C6KCV3BS?tag=camprally-20" },
        { label: "Wilderdog Dog Bandana with Lightweight Quick Drying", category: "", icon: "🏕️", asin: "B0C5KBDBLL", link: "https://www.amazon.com/dp/B0C5KBDBLL?tag=camprally-20" },
      ]
    },
  ],
  "best-camp-kitchen-organization": [
    {
      type: "product-grid",
      title: "Best Camp Kitchen Organization — Pack, Cook, and Clean Smarter — Quick Comparison",
      items: [
        { label: "GCI OUTDOOR Slim-Fold Cook Station", category: "", icon: "🏕️", asin: "B00U9BHKM6", link: "https://www.amazon.com/dp/B00U9BHKM6?tag=camprally-20" },
        { label: "Kitchen Gadgets Set", category: "", icon: "🏕️", asin: "B08CXQ1HV9", link: "https://www.amazon.com/dp/B08CXQ1HV9?tag=camprally-20" },
        { label: "Coleman Triton 2-Burner Propane Stove", category: "", icon: "🏕️", asin: "B09HN1C1YJ", link: "https://www.amazon.com/dp/B09HN1C1YJ?tag=camprally-20" },
        { label: "GCI OUTDOOR Master Cook Station", category: "", icon: "🏕️", asin: "B07C3WK867", link: "https://www.amazon.com/dp/B07C3WK867?tag=camprally-20" },
        { label: "HOSHANHO Butcher Knife Set", category: "", icon: "🏕️", asin: "B0DB4W8FB1", link: "https://www.amazon.com/dp/B0DB4W8FB1?tag=camprally-20" },
        { label: "Byliable Folding Camping Table", category: "", icon: "🏕️", asin: "B0DPW7RFC7", link: "https://www.amazon.com/dp/B0DPW7RFC7?tag=camprally-20" },
      ]
    },
  ],
  "best-portable-power-station-camping-under-200": [
    {
      type: "product-grid",
      title: "Best Portable Power Stations for Camping Under $200 — Quick Comparison",
      items: [
        { label: "Portable Power Station 330W", category: "", icon: "🏕️", asin: "B0GHQCKZBN", link: "https://www.amazon.com/dp/B0GHQCKZBN?tag=camprally-20" },
        { label: "Anker 521 Portable Power Station Upgraded with LiFePO4", category: "", icon: "🏕️", asin: "B09FF46FQ9", link: "https://www.amazon.com/dp/B09FF46FQ9?tag=camprally-20" },
        { label: "ALLWEI Portable Power Station 300W", category: "", icon: "🏕️", asin: "B08CXN4TZR", link: "https://www.amazon.com/dp/B08CXN4TZR?tag=camprally-20" },
        { label: "VTOMAN FlashSpeed 300 Portable Power Station", category: "", icon: "🏕️", asin: "B0DCJX9D71", link: "https://www.amazon.com/dp/B0DCJX9D71?tag=camprally-20" },
        { label: "DaranEner Portable Power Station", category: "", icon: "🏕️", asin: "B0C6K5ZPNJ", link: "https://www.amazon.com/dp/B0C6K5ZPNJ?tag=camprally-20" },
        { label: "EBL Portable Power Station 500w", category: "", icon: "🏕️", asin: "B0DPFL1CH3", link: "https://www.amazon.com/dp/B0DPFL1CH3?tag=camprally-20" },
      ]
    },
  ],
  "camping-meal-plans-budget-50": [
    {
      type: "product-grid",
      title: "7 Days of Budget Camping Meals — $50 Total Food Budget — Quick Comparison",
      items: [
        { label: "Peak Refuel Sweet Pork and Rice Freeze-Dried Meal", category: "", icon: "🏕️", asin: "B07BRBB75X", link: "https://www.amazon.com/dp/B07BRBB75X?tag=camprally-20" },
        { label: "Mountain House Beef Lasagna & Freeze-Dried Food for Camping", category: "", icon: "🏕️", asin: "B084BTW6LT", link: "https://www.amazon.com/dp/B084BTW6LT?tag=camprally-20" },
        { label: "Weekend Camping Cookbook: Over 100 Delicious Recipes", category: "", icon: "🏕️", asin: "1497102936", link: "https://www.amazon.com/dp/1497102936?tag=camprally-20" },
      ]
    },
  ],
  "dispersed-camping-beginners-guide": [
    {
      type: "product-grid",
      title: "Dispersed Camping for Beginners — How to Camp Free on Public Land — Quick Comparison",
      items: [
        { label: "FLY2SKY Portable LED Gear Camping Lights with Clip Hook", category: "", icon: "🏕️", asin: "B07MKBKN4H", link: "https://www.amazon.com/dp/B07MKBKN4H?tag=camprally-20" },
        { label: "Lepro LED Camping Lantern with 3 Light Modes", category: "", icon: "🏕️", asin: "B083TXB5QY", link: "https://www.amazon.com/dp/B083TXB5QY?tag=camprally-20" },
        { label: "Eveready LED Camping Lantern X-250", category: "", icon: "🏕️", asin: "B0CW4QLRPQ", link: "https://www.amazon.com/dp/B0CW4QLRPQ?tag=camprally-20" },
        { label: "National Forest Camping: Directory of 4", category: "", icon: "🏕️", asin: "1885464851", link: "https://www.amazon.com/dp/1885464851?tag=camprally-20" },
        { label: "4-Pack Solar Camping Lanterns", category: "", icon: "🏕️", asin: "B0DYV7KX92", link: "https://www.amazon.com/dp/B0DYV7KX92?tag=camprally-20" },
        { label: "Odoland 1L Heat Exchanger Backpacking and Camping Stove", category: "", icon: "🏕️", asin: "B0GQZ5D1HR", link: "https://www.amazon.com/dp/B0GQZ5D1HR?tag=camprally-20" },
      ]
    },
  ],
  "camping-fire-starting-guide": [
    {
      type: "product-grid",
      title: "Fire Starting for Campers — What Works, What Doesn't, What Burns — Quick Comparison",
      items: [
        { label: "Superior Trading Fire Starter Pods in Resealable Packs", category: "", icon: "🏕️", asin: "B00QJOC2RK", link: "https://www.amazon.com/dp/B00QJOC2RK?tag=camprally-20" },
        { label: "Epiphany Outdoor Gear Pocket Bellows", category: "", icon: "🏕️", asin: "B00LDSW5BA", link: "https://www.amazon.com/dp/B00LDSW5BA?tag=camprally-20" },
        { label: "Texas Bushcraft Fire Starter", category: "", icon: "🏕️", asin: "B083RH93C6", link: "https://www.amazon.com/dp/B083RH93C6?tag=camprally-20" },
        { label: "Duraflame Fire Starter Bundle", category: "", icon: "🏕️", asin: "B07VH7MWZM", link: "https://www.amazon.com/dp/B07VH7MWZM?tag=camprally-20" },
        { label: "Procamptek Fast Fire Stick", category: "", icon: "🏕️", asin: "B07MP4DS32", link: "https://www.amazon.com/dp/B07MP4DS32?tag=camprally-20" },
        { label: "2lb Fatwood Fire Starter Sticks", category: "", icon: "🏕️", asin: "B09C2L8LD7", link: "https://www.amazon.com/dp/B09C2L8LD7?tag=camprally-20" },
      ]
    },
  ],
  "how-to-camp-in-rain": [
    {
      type: "product-grid",
      title: "How to Camp in the Rain: Tips for Staying Dry in Wet Weather — Quick Comparison",
      items: [
        { label: "Emergency Blanket Mylar Thermal Space Survival Gear", category: "", icon: "🏕️", asin: "B098KJMMGC", link: "https://www.amazon.com/dp/B098KJMMGC?tag=camprally-20" },
        { label: "FREE SOLDIER Waterproof Camping Tarp Shelter Awning Brown", category: "", icon: "🏕️", asin: "B01HO15DGS", link: "https://www.amazon.com/dp/B01HO15DGS?tag=camprally-20" },
        { label: "FROGG TOGGS Men’s Ultra-Lite2 Rain Suit", category: "", icon: "🏕️", asin: "B0BZFTL523", link: "https://www.amazon.com/dp/B0BZFTL523?tag=camprally-20" },
        { label: "Rainleaf Microfiber Towel Quick Dry Camping & Travel & Gym", category: "", icon: "🏕️", asin: "B01K1TX3DK", link: "https://www.amazon.com/dp/B01K1TX3DK?tag=camprally-20" },
        { label: "Amazon Basics Waterproof Multipurpose Camping Tarp", category: "", icon: "🏕️", asin: "B0748HGDVD", link: "https://www.amazon.com/dp/B0748HGDVD?tag=camprally-20" },
        { label: "PREPARED4X Emergency Mylar Poncho", category: "", icon: "🏕️", asin: "B0BKH8BJ3Q", link: "https://www.amazon.com/dp/B0BKH8BJ3Q?tag=camprally-20" },
      ]
    },
  ],
  "best-hiking-boots-camping-under-100": [
    {
      type: "product-grid",
      title: "Best Hiking Boots for Camping Under $100 — Tested on Real Trails — Quick Comparison",
      items: [
        { label: "Yebing Merino Wool Hiking Socks for Womens Thermal Warm", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0CGV7Z4XG?tag=camprally-20" },
        { label: "Columbia Newton Ridge Plus II Suede Waterproof 11", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0CLWBTMBN?tag=camprally-20" },
        { label: "Merrell Women's Moab 3 Mid Waterproof Hiking Boots 8 Granite", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0987Z4CHV?tag=camprally-20" },
        { label: "Columbia Men's Transverse Waterproof Hiking Boot 10", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0CLWLDM39?tag=camprally-20" },
        { label: "Columbia womens Newton Ridge Plus Waterproof Amped 9", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0CLWLBB9P?tag=camprally-20" },
        { label: "Columbia Women's Newton Ridge Plus Waterproof Hiking Boots 8", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0CLVYVP56?tag=camprally-20" },
      ]
    },
  ],
  "how-to-camp-in-hot-weather": [
    {
      type: "product-grid",
      title: "How to Camp in Hot Weather Without Melting — Fan, Hydration, and Shade Strategies — Quick Comparison",
      items: [
        { label: "20000mAh Auto-Oscillating Battery Operated Fan", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0BJV7J24Q?tag=camprally-20" },
        { label: "Nalgene Wide Mouth Water Bottle", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B09CH8W31W?tag=camprally-20" },
        { label: "Igloo BMX 52 Quart Cooler", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B01M6XFW5P?tag=camprally-20" },
        { label: "Featwell 20000mAh Portable Fan with Touch Screen", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0F13TH5P4?tag=camprally-20" },
        { label: "Squeeze Water Filtration System", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0DVHL8FG4?tag=camprally-20" },
        { label: "AJVV Camping Fan with Light", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0DS5CRTGK?tag=camprally-20" },
      ]
    },
  ],
  "budget-camping-accessories-under-20": [
    {
      type: "product-grid",
      title: "Budget Camping Accessories Under $20 — Quick Comparison",
      items: [
        { label: "Ayaport Campsite Storage Strap Tent Camping Tree Hanging", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0DT3X133H?tag=camprally-20" },
        { label: "LifeStraw Personal Water Filter for Hiking", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B006QF3TW4?tag=camprally-20" },
        { label: "QIO CHUANG Emergency Mylar Thermal Blankets 4 Packs Survival", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B07GLCYR5S?tag=camprally-20" },
        { label: "Emergency Blanket Mylar Thermal Space Survival Gear", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B098KJMMGC?tag=camprally-20" },
        { label: "SZHLUX Camping Hammock Double & Single Portable Hammocks", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B09VGNJTPW?tag=camprally-20" },
        { label: "ReferenceReady Outdoor Knot Cards: 22 Knots", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B07VVT97RB?tag=camprally-20" },
      ]
    },
  ],
  "best-budget-tents-under-100": [
    {
      type: "product-grid",
      title: "Best Budget Tents Under $100 - 2026 Reviews — Quick Comparison",
      items: [
        { label: "BISINNA 2/4 Person Camping Tent Lightweight Waterproof", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B08RBW95BC?tag=camprally-20" },
        { label: "Amazon Basics Camping Tent", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B077Y8DLSN?tag=camprally-20" },
        { label: "Forceatt Camping Tent 2/3/4 Person", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B083QX3D3Z?tag=camprally-20" },
        { label: "Camping Tent 2-4 Person", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0CNQPR1CS?tag=camprally-20" },
        { label: "Coleman Sundome Tent Navy Blue 2 Person", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0D7QLQNS5?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-chairs-tailgating": [
    {
      type: "product-grid",
      title: "Best Camping Chairs for Tailgating Under $50 — Quick Comparison",
      items: [
        { label: "Coleman Portable Camping Chair with 4-Can Cooler", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0033990ZQ?tag=camprally-20" },
        { label: "ONETIGRIS Tigerblade Camping Chair", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0CQJR8NLW?tag=camprally-20" },
        { label: "VEVOR Oversized Camping Folding Chair", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0C9MF8L3N?tag=camprally-20" },
        { label: "EMERIT Camping Chair", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0DFPH7K8C?tag=camprally-20" },
        { label: "Amazon Basics Camping Chair Large", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B074YRN643?tag=camprally-20" },
        { label: "Cascade Mountain Tech Folding Camp Chair for Camping", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B01EVQ1Y6W?tag=camprally-20" },
      ]
    },
  ],
  "best-camping-coolers-under-100": [
    {
      type: "product-grid",
      title: "Best Coolers Under $100: Cheap Camping Coolers That Hold Ice (2026) — Quick Comparison",
      items: [
        { label: "Klein Tools 55600 Work Cooler", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B06XGJTTRY?tag=camprally-20" },
        { label: "ENGEL 13qt Leak-Proof", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B00BD26JMM?tag=camprally-20" },
        { label: "Igloo Hard Cooler", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0GP2JLJT3?tag=camprally-20" },
        { label: "Igloo Hard Cooler", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0GP3M7SSR?tag=camprally-20" },
        { label: "Igloo Tag Along Too Coolers", category: "", icon: "🏕️", link: "https://www.amazon.com/dp/B0CPM9BMWG?tag=camprally-20" },
      ]
    },
  ],





















  "best-camping-first-aid-kits-under-50": [
    {
      type: "spotlight",
      spotlightItem: {
        name: "Adventure Medical Kits UltraLite .5",
        asin: "B0DV6PDY9R",
        why: "Best organized budget kit. 1.1 lbs, real medical supplies, inner organizer keeps everything in place. Handles the 80% of injuries that actually happen.",
        category: "Our Top Pick"
      }
    },
    {
      type: "callout",
      calloutType: "tip",
      calloutTitle: "Don't Forget the Moleskin",
      calloutBody: "Almost no kit includes enough moleskin. Buy a separate sheet of 9-12 pre-cut 2x2 squares. Apply at the first hot spot — not after the blister forms. This alone saves more trips than any medication."
    },
    {
      type: "product-grid",
      title: "The Three Kits Under $50",
      subtitle: "Pick based on how you camp.",
      items: [
        { label: "Adventure Medical Kits Ultralight/Watertight Medical Kit .5", category: "Best Overall", icon: "🏆", link: "https://www.amazon.com/dp/B0DV6PDY9R?tag=camprally-20" },
        { label: "Mini First Aid Kit", category: "Best Value", icon: "💰", link: "https://www.amazon.com/dp/B0DB794BKQ?tag=camprally-20" },
        { label: "Adventure Medical Kits Ultralight/Watertight Medical Kit .7", category: "Best for Groups", icon: "⭐", link: "https://www.amazon.com/dp/B0DV6NTJBK?tag=camprally-20" },
      ]
    },
  ],

  "best-portable-camping-fans": [
    {
      type: "spotlight",
      spotlightItem: {
        name: "Rechargeable Camping Fan with LED Lantern",
        why: "Best balance of features and battery life. 20000mAh runs 40+ hours on low, LED lantern built in, quiet motor, and remote control. The complete package for summer camping.",
        category: "Our Top Pick"
      }
    },
    {
      type: "callout",
      calloutType: "tip",
      calloutTitle: "Charge Before You Leave",
      calloutBody: "These fans all have USB-C charging. Top them off the night before your trip. A 2-hour charge from a 20W adapter gets you most of a full charge on most models."
    },
    {
      type: "product-grid",
      title: "The Best Camping Fans",
      subtitle: "From best overall to best budget.",
      items: [
        { label: "20000mAh Auto-Oscillating Battery Operated Fan", category: "Best Overall", icon: "🏆", link: "https://www.amazon.com/dp/B0BJV7J24Q?tag=camprally-20" },
        { label: "Featwell 20000mAh Portable Fan with Touch Screen", category: "Best Value", icon: "💰", link: "https://www.amazon.com/dp/B0F13TH5P4?tag=camprally-20" },
        { label: "AJVV Camping Fan with Light", category: "Best for Groups", icon: "⭐", link: "https://www.amazon.com/dp/B0DS5CRTGK?tag=camprally-20" },
        { label: "ZioeYiue Camping Fan Rechargeable", category: "Budget Pick", icon: "💸", link: "https://www.amazon.com/dp/B0FCFCNSZH?tag=camprally-20" },
        { label: "ATEngeus USB Desk Fan with 10000mAh Battery", category: "Upgrade Pick", icon: "⬆️", link: "https://www.amazon.com/dp/B09WK86L84?tag=camprally-20" },
      ]
    },
  ],
};

export function getCustomSections(slug: string): CustomSection[] {
  return ARTICLE_CUSTOM_SECTIONS[slug] || [];
}
