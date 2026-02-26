/* ============================================================
   ADD TO CART — Game JavaScript  (game.html)
   ============================================================
   SECTION 1 — GAME DATA & STATE
     • rounds[]      — all 5 rounds with products and metadata
     • globalCounts  — simulated "how others chose" stats
     • userChoices[] — tracks what this player picked

   HOW TO EDIT CONTENT:
     • Change products:  edit the rounds[] array below
     • Add a round:      push a new object to rounds[]
     • Add product image: add key → SVG in getProductSVG()
     • Change difficulty: edit round.difficulty and round.diffClass
   ============================================================ */

// =============================================
// ROUND DATA — difficulty escalates 1→5
// Trap types: amazon_basics, sponsored, small_seller, legit_brand,
//             fake_reviews, hidden_amazon, dark_pattern, clone_brand
// =============================================

const TOTAL_ROUNDS = 5;

const rounds = [

  // ===================== ROUND 1 — EASY (4 products) =====================
  {
    difficulty: "easy",
    diffLabel: "🟢 Level 1 — Easy",
    diffClass: "diff-easy",
    query: "water bottle",
    instruction: "Pick the water bottle you'd actually buy.",
    departments: ["Sports & Outdoors", "Kitchen", "Home"],
    products: [
      {
        imgKey:"bottle_steel", brand:"Amazon Basics", price:11.99, stars:4.4, reviews:89432,
        badge:"amazons-choice", badgeText:"Amazon's Choice",
        title:"Amazon Basics 32oz Insulated Stainless Steel Water Bottle, Double-Wall Vacuum",
        trap:"amazon_basics",
        trapLabel:"Amazon's Own Brand",
        verdict:"fell", verdictText:"😬 You Picked Amazon's Own Brand",
        sub:"'Amazon's Choice' sounds independent. It's Amazon choosing Amazon.",
        diffNote:"Easy to miss — the badge looks authoritative and neutral.",
        truths:[
          {icon:"🏭", h:"Amazon made this to compete with YOU", t:"Amazon Basics launched after analyzing which third-party water bottles sold best on their own platform — then undercut them."},
          {icon:"🔁", h:"Amazon profits twice on every sale", t:"As the marketplace host AND the seller, Amazon collects the platform fee AND the product margin. No competitor can do that."},
          {icon:"👁️", h:"'Amazon's Choice' is not independent", t:"The badge is algorithmically assigned — by Amazon — to Amazon's own products. There's no external reviewer."}
        ]
      },
      {
        imgKey:"bottle_plastic", brand:"HydroFlow", price:19.99, stars:4.6, reviews:2103,
        badge:null, title:"HydroFlow 32oz BPA-Free Insulated Bottle — Small Business, Lifetime Guarantee",
        trap:"small_seller",
        trapLabel:"Small Seller — Best Pick",
        verdict:"saw", verdictText:"🎯 You Found the Underdog",
        sub:"Higher rating, lower visibility. Amazon's algorithm buries it because it earns Amazon less.",
        diffNote:"No badge. Fewer reviews. But the product is genuinely better-rated.",
        truths:[
          {icon:"📉", h:"Better rated, buried anyway", t:"This product has higher stars than Amazon Basics but gets less visibility because the seller doesn't pay for ads or sell at Amazon's preferred margins."},
          {icon:"🌱", h:"Your money doesn't go back to Amazon", t:"Unlike Amazon Basics, this seller's revenue doesn't feed the platform competing against them."},
          {icon:"🔇", h:"No badge ≠ bad product", t:"Badges require spending. Many excellent products have none."}
        ]
      },
      {
        imgKey:"bottle_filter", brand:"ClearSip", price:24.99, stars:4.2, reviews:712,
        badge:"sponsored", badgeText:"Sponsored",
        title:"SPONSORED | ClearSip Pro 32oz Bottle with Filter — Best Value!",
        trap:"sponsored",
        trapLabel:"Paid Placement",
        verdict:"neutral", verdictText:"🤔 You Clicked an Ad",
        sub:"'Sponsored' means someone paid to be here. Not because it's the best option.",
        diffNote:"The word 'Sponsored' is small and easy to overlook — by design.",
        truths:[
          {icon:"💸", h:"This listing cost ~$1.50 per click", t:"Amazon's ad auction charges sellers per click. On a $25 item, ClearSip might need to convert 1 in 12 visitors just to break even on ads."},
          {icon:"🎭", h:"'Best Value' is self-declared", t:"Amazon doesn't verify marketing claims in product titles. ClearSip wrote that themselves."},
          {icon:"⬇️", h:"Ad spend ≠ product quality", t:"Lower-rated sponsored products routinely appear before better-rated organic results."}
        ]
      },
      {
        imgKey:"bottle_wide", brand:"Nalgene", price:14.99, stars:4.8, reviews:44201,
        badge:"bestseller", badgeText:"#1 Best Seller",
        title:"Nalgene Sustain 32oz Tritan BPA-Free Wide Mouth Water Bottle",
        trap:"legit_brand",
        trapLabel:"Legit Brand — Mostly Fine",
        verdict:"saw", verdictText:"🎯 Solid Pick — Earned Its Spot",
        sub:"Nalgene's ranking reflects real demand. Still pays Amazon heavy fees, but this product earned it.",
        diffNote:"Best Seller badge is real here — but worth knowing how it works.",
        truths:[
          {icon:"✅", h:"Genuinely popular, earned organically", t:"44,000+ reviews accumulated over years of real sales. This isn't a badge Amazon manufactured."},
          {icon:"⚠️", h:"'#1 Best Seller' is category-specific", t:"The badge applies within a subcategory Amazon selects. #1 in 'Wide Mouth BPA-Free Tritan Bottles' sounds bigger than it is."},
          {icon:"💰", h:"Nalgene still pays Amazon 15% + ad fees", t:"Even legitimate brands pay significant fees to stay visible. Part of that $14.99 goes to Amazon."}
        ]
      }
    ]
  },

  // ===================== ROUND 2 — EASY-MEDIUM (4 products) =====================
  {
    difficulty: "easy",
    diffLabel: "🟡 Level 2 — Getting Trickier",
    diffClass: "diff-easy",
    query: "phone charger",
    instruction: "Pick the phone charger you'd trust.",
    departments: ["Electronics", "Accessories", "Cell Phones"],
    products: [
      {
        imgKey:"charger_white", brand:"Anker", price:15.99, stars:4.7, reviews:89201,
        badge:null, title:"Anker 511 Nano Pro 20W USB-C Charger, PIQ 3.0 Fast Charging",
        trap:"legit_brand",
        trapLabel:"Legit Brand — Good Pick",
        verdict:"saw", verdictText:"🎯 Smart Pick — Independently Earned",
        sub:"Anker built its reputation before Amazon dominated. Still pays Amazon millions/year to stay visible.",
        diffNote:"No badge, but one of the most trusted charger brands. Absence of a badge doesn't mean absence of quality.",
        truths:[
          {icon:"✅", h:"Reputation built on real engineering", t:"Anker started outside Amazon, built a reputation, then expanded here. Their rankings reflect genuine consumer loyalty."},
          {icon:"💸", h:"Visibility now costs millions", t:"To stay on page one, Anker spends heavily on Amazon ads — a tax on success that gets baked into pricing."},
          {icon:"📉", h:"Amazon Basics copied this category once it proved profitable", t:"After Anker's chargers became bestsellers, Amazon launched nearly identical products at lower prices. Anker has no legal recourse."}
        ]
      },
      {
        imgKey:"charger_black", brand:"Amazon Basics", price:9.99, stars:4.3, reviews:124098,
        badge:"amazons-choice", badgeText:"Amazon's Choice",
        title:"Amazon Basics 20W USB-C Fast Charger, Compatible with iPhone 15, iPad",
        trap:"amazon_basics",
        trapLabel:"Amazon's Own Brand",
        verdict:"fell", verdictText:"😬 Amazon Recommended... Amazon",
        sub:"The badge reads like an endorsement. Amazon is endorsing itself.",
        diffNote:"Enormous review count makes this feel safe. But those reviews accumulated with algorithmic help.",
        truths:[
          {icon:"🔬", h:"Amazon used your data to build this", t:"Amazon analyzed which charger specs drove the most sales, then manufactured a cheaper version. Your past purchases informed this product."},
          {icon:"📊", h:"124,000 reviews — with an algorithmic head start", t:"Amazon Basics products get visibility boosts unavailable to third-party sellers. Review counts reflect this unfair advantage."},
          {icon:"🏷️", h:"'Amazon's Choice' = Amazon chose Amazon", t:"The badge is not independent certification. It's Amazon's algorithm pointing to Amazon's product."}
        ]
      },
      {
        imgKey:"charger_gan", brand:"ChargeFast", price:21.99, stars:4.1, reviews:388,
        badge:"sponsored", badgeText:"Sponsored",
        title:"SPONSORED | ChargeFast Pro 30W GaN Charger — Ultra Slim, Top Rated 2024, Safe Charge",
        trap:"sponsored",
        trapLabel:"Paid Placement",
        verdict:"neutral", verdictText:"🤔 Paid to Be Here",
        sub:"388 reviews, 4.1 stars, placed above products with 10x the reviews. Because they bought the spot.",
        diffNote:"'Top Rated 2024' with 388 reviews. The math doesn't add up — but it sounds credible.",
        truths:[
          {icon:"📣", h:"Ad spend bought this placement", t:"ChargeFast outbid competitors in Amazon's ad auction. The winning bid determines visibility — not the product's quality."},
          {icon:"🏷️", h:"'Top Rated 2024' is completely unverified", t:"Amazon doesn't validate title claims. This label was written by the seller's marketing team, not an independent reviewer."},
          {icon:"💰", h:"You may be paying for their ad costs", t:"Sellers factor ad costs into pricing. The ~$2 gap between this and Anker may just be ChargeFast's ad overhead."}
        ]
      },
      {
        imgKey:"charger_green", brand:"VoltNest", price:16.99, stars:4.9, reviews:541,
        badge:null, title:"VoltNest 20W USB-C Charger — Ethically Sourced, B-Corp Certified, Family Owned",
        trap:"small_seller",
        trapLabel:"Small Seller — Hidden Gem",
        verdict:"saw", verdictText:"🎯 You Found the Hidden Gem",
        sub:"Highest rating on the page. Buried because it can't afford to compete in Amazon's ad auction.",
        diffNote:"4.9 stars is a red flag — not for fraud, but because Amazon's algorithm still ignores it without ad spend.",
        truths:[
          {icon:"💎", h:"Best rating on the page, least visible", t:"Amazon's ranking algorithm weights sales velocity and ad spend heavily. A 4.9-star product with 541 reviews ranks below a 4.1 with a big ad budget."},
          {icon:"📦", h:"Amazon keeps ~40-50% of this seller's revenue", t:"FBA fees, referral fees, and shipping can leave VoltNest with $8–9 on a $16.99 sale. Amazon pockets the rest."},
          {icon:"🌱", h:"B-Corp certification is real — Amazon doesn't promote it", t:"Amazon's search doesn't surface ethical certifications. The algorithm is blind to values."}
        ]
      }
    ]
  },

  // ===================== ROUND 3 — MEDIUM (6 products) =====================
  {
    difficulty: "medium",
    diffLabel: "🟠 Level 3 — Medium · 6 Options",
    diffClass: "diff-medium",
    query: "yoga mat",
    instruction: "More options now. One of these brands hides its Amazon connection. Can you tell which?",
    departments: ["Sports & Outdoors", "Exercise & Fitness", "Yoga"],
    products: [
      {
        imgKey:"yoga_purple", brand:"BalanceForm", price:27.99, stars:4.5, reviews:31204,
        badge:"bestseller", badgeText:"#1 Best Seller",
        title:"BalanceForm GoYoga 6mm Extra Thick Exercise Yoga Mat with Carrying Strap",
        trap:"hidden_amazon",
        trapLabel:"Hidden Amazon Brand ⚠️",
        verdict:"fell", verdictText:"😬 Hidden Amazon Brand",
        sub:"BalanceForm looks independent. It's an Amazon private label. You'd never know from the listing.",
        diffNote:"This is the hard one. No 'Amazon Basics' name anywhere. Amazon runs dozens of these stealth brands.",
        truths:[
          {icon:"🎭", h:"BalanceForm is an Amazon private label", t:"Amazon owns and operates BalanceForm. The brand was created to look like an independent company while benefiting from Amazon's platform control."},
          {icon:"🕵️", h:"Amazon operates over 400+ private label brands", t:"Many have no visible connection to Amazon. Brands like BalanceForm, Goodthreads, Solimo, and Rivet are all Amazon. They're designed to look independent."},
          {icon:"🔍", h:"The tell: no company website, no social media", t:"Real independent brands have a presence outside Amazon. Private labels often exist only on Amazon's platform."}
        ]
      },
      {
        imgKey:"yoga_black", brand:"Manduka", price:88.00, stars:4.8, reviews:14302,
        badge:null, title:"Manduka PRO Yoga Mat — Premium 6mm, Eco-Certified, Lifetime Guarantee",
        trap:"legit_brand",
        trapLabel:"Legit Brand — Premium Pick",
        verdict:"saw", verdictText:"🎯 The Real Independent Brand",
        sub:"Manduka was founded by yogis in 1997. Genuine reputation, genuine price.",
        diffNote:"Expensive, but legitimately earned. The high price isn't Amazon fees — it's actual craftsmanship.",
        truths:[
          {icon:"✅", h:"Founded 1997 — predates Amazon dominance", t:"Manduka built its reputation through yoga studios, independent retailers, and word of mouth before Amazon existed as a marketplace."},
          {icon:"🌍", h:"Eco-certified is verified, not self-declared", t:"Unlike title claims from sponsored sellers, Manduka's certifications are issued by third-party environmental bodies."},
          {icon:"💰", h:"Still pays Amazon, but didn't need Amazon to exist", t:"Manduka has distribution outside Amazon. The brand survives and thrives independently of Amazon's algorithm."}
        ]
      },
      {
        imgKey:"yoga_blue", brand:"ProsourceFit", price:22.95, stars:4.4, reviews:28901,
        badge:"sponsored", badgeText:"Sponsored",
        title:"SPONSORED | ProsourceFit Extra Thick Yoga Mat with Alignment Lines — Non-Slip",
        trap:"sponsored",
        trapLabel:"Paid Placement",
        verdict:"neutral", verdictText:"🤔 Paid Placement",
        sub:"Reasonable product. Paid for its position. The 'alignment lines' feature was popular — that's why this ad exists.",
        diffNote:"ProsourceFit is a real brand. But this specific placement was purchased.",
        truths:[
          {icon:"💸", h:"Alignment lines were trending — so they bought ads for it", t:"Sponsored listings target keywords. ProsourceFit bid on 'yoga mat' because it's high-traffic. The feature isn't special — it's the bait."},
          {icon:"📊", h:"Decent product, inflated visibility", t:"ProsourceFit mats are fine. But this result would rank 8th without the ad spend. You're seeing their budget, not merit."},
          {icon:"🔄", h:"Amazon profits from both sides of this search", t:"Amazon charges ProsourceFit per click AND sells BalanceForm right above them. Amazon wins either way."}
        ]
      },
      {
        imgKey:"yoga_teal", brand:"Gaiam", price:34.98, stars:4.6, reviews:19420,
        badge:null, title:"Gaiam Premium Print Yoga Mat, Non-Slip, 68-Inch, 5mm",
        trap:"legit_brand",
        trapLabel:"Legit Brand",
        verdict:"saw", verdictText:"🎯 Independent Brand — Good Pick",
        sub:"Gaiam has sold yoga gear since 1988. Not connected to Amazon.",
        diffNote:"Gaiam is a real yoga company. Steady reviews over time, independent company.",
        truths:[
          {icon:"✅", h:"Gaiam has existed since 1988", t:"Founded in Colorado, Gaiam sells through their own website, Target, REI, and Amazon. Not Amazon-dependent."},
          {icon:"📈", h:"19,000 reviews built organically over years", t:"Review accumulation rate for Gaiam is consistent with a long-established brand, not algorithmic boosting."},
          {icon:"💡", h:"How to spot real brands: they exist outside Amazon", t:"Search 'Gaiam' outside Amazon and you'll find a real company. Search 'BalanceForm' — you'll find mostly Amazon listings."}
        ]
      },
      {
        imgKey:"yoga_green", brand:"Clever Yoga", price:31.95, stars:4.3, reviews:6201,
        badge:"climate", badgeText:"Climate Pledge Friendly",
        title:"Clever Yoga Premium Mat Anti-Slip 6mm Thick — Eco-Friendly, Climate Pledge Friendly",
        trap:"dark_pattern",
        trapLabel:"Dark Pattern: Trust Badge Manipulation",
        verdict:"fell", verdictText:"😬 That Badge Isn't What It Seems",
        sub:"'Climate Pledge Friendly' sounds like a third-party eco cert. It's Amazon's own program. They control the criteria.",
        diffNote:"This is subtle. The badge looks like external certification. It's Amazon certifying sellers on Amazon's terms.",
        truths:[
          {icon:"🌿", h:"'Climate Pledge Friendly' is Amazon's own program", t:"This badge is issued by Amazon, not by independent environmental organizations. Amazon sets the criteria and grants the badge. It's marketing, not certification."},
          {icon:"🏷️", h:"Amazon uses sustainability language to drive sales", t:"Research shows 'eco-friendly' labels increase purchase rates. Amazon created this badge program to capture that behavior — not necessarily to protect the environment."},
          {icon:"🤔", h:"The product may be fine — the badge is misleading", t:"Clever Yoga may use decent materials. But 'Climate Pledge Friendly' on an Amazon page doesn't mean what most shoppers assume it means."}
        ]
      },
      {
        imgKey:"yoga_red", brand:"CAMBIVO", price:25.99, stars:4.5, reviews:4801,
        badge:null, title:"CAMBIVO Large Yoga Mat 72x48, Non-Slip Thick Exercise Mat for All Types of Yoga",
        trap:"fake_reviews",
        trapLabel:"Review Manipulation Warning",
        verdict:"fell", verdictText:"😬 Fake Review Red Flags",
        sub:"4.5 stars, 4,800 reviews — sounds fine. But the review pattern is suspicious.",
        diffNote:"This is the hardest one on this round. The card looks totally normal. You'd have to look at the review history to see it.",
        truths:[
          {icon:"📈", h:"Review surge: 4,200 reviews appeared in one month", t:"Normal organic growth looks gradual. CAMBIVO's review count spiked dramatically — a pattern consistent with incentivized or purchased reviews."},
          {icon:"⭐", h:"'Verified Purchase' doesn't mean genuine", t:"Amazon's 'Verified Purchase' badge only confirms a transaction occurred — not that the review is honest. Review farms buy and return products to generate verified reviews."},
          {icon:"🔍", h:"How to spot it: check review date distribution", t:"Real products get steady reviews over time. Fake review campaigns cause visible spikes. Tools like Fakespot and ReviewMeta can detect this pattern."}
        ]
      }
    ]
  },

  // ===================== ROUND 4 — HARD (6 products) =====================
  {
    difficulty: "hard",
    diffLabel: "🔴 Level 4 — Hard · 6 Options · Prices Are Lying",
    diffClass: "diff-hard",
    query: "bluetooth speaker",
    instruction: "Prices are being manipulated. Fake discounts, inflated 'was' prices. Find the honest one.",
    departments: ["Electronics", "Audio", "Portable Speakers"],
    products: [
      {
        imgKey:"speaker_echo", brand:"Amazon Echo", price:29.99, stars:4.6, reviews:203401,
        badge:"deal", badgeText:"Limited-Time Deal",
        wasPrice: 49.99,
        title:"Echo Pop | Full sound compact smart speaker with Alexa | Charcoal",
        trap:"amazon_basics",
        trapLabel:"Amazon Product — Ecosystem Lock-In",
        verdict:"fell", verdictText:"😬 Amazon's Trojan Horse",
        sub:"It's cheap. It sounds good. It also listens to your home 24/7 and locks you into Amazon's ecosystem.",
        diffNote:"Echo is unambiguously Amazon — but the ecosystem trap is the real manipulation here.",
        truths:[
          {icon:"🎙️", h:"Always-on microphone in your home", t:"Echo devices listen for 'Alexa' continuously. Amazon has acknowledged accidental recordings are reviewed by human contractors."},
          {icon:"🔒", h:"Every use deepens Amazon dependency", t:"Alexa shopping, Prime music, Amazon video — the speaker is a cheap entry point into a subscription ecosystem Amazon monetizes indefinitely."},
          {icon:"💲", h:"The $49.99 'was' price is questionable", t:"Amazon's reference prices are often inflated. FTC investigations have found Amazon's 'strikethrough' prices frequently don't reflect prices actually charged."}
        ]
      },
      {
        imgKey:"speaker_jbl", brand:"JBL", price:79.95, stars:4.7, reviews:44102,
        badge:null, title:"JBL Flip 6 — Portable Bluetooth Speaker, Powerful Sound, IP67 Waterproof",
        trap:"legit_brand",
        trapLabel:"Legit Brand — Real Price",
        verdict:"saw", verdictText:"🎯 No Fake Discount, No Tricks",
        sub:"JBL doesn't use fake 'was' prices. What you see is what it's actually sold for.",
        diffNote:"No inflated strikethrough price. No 'limited time deal' badge. That absence is a sign of honesty.",
        truths:[
          {icon:"✅", h:"JBL pricing is consistent across retailers", t:"Check JBL's price on Best Buy, Target, or their own site. It matches. That consistency is the mark of honest pricing."},
          {icon:"🏆", h:"IP67 waterproofing is a verifiable spec", t:"Unlike vague claims like 'premium sound' or 'best value,' IP67 is an international standard. It's either certified or it isn't."},
          {icon:"💡", h:"How to spot fake discounts: check price history", t:"Tools like CamelCamelCamel track Amazon price history. Most 'deals' are products that were never actually sold at the 'original' price."}
        ]
      },
      {
        imgKey:"speaker_tribit", brand:"Tribit", price:35.99, stars:4.5, reviews:32041,
        badge:"deal", badgeText:"Deal of the Day",
        wasPrice: 59.99,
        title:"Tribit StormBox Micro 2 Portable Bluetooth Speaker — Was $59.99, Now $35.99!",
        trap:"dark_pattern",
        trapLabel:"Fake Discount Dark Pattern",
        verdict:"fell", verdictText:"😬 That Discount Was Manufactured",
        sub:"The $59.99 'was' price was never the real price. Tribit has sold this for $35–39 for over a year.",
        diffNote:"'Deal of the Day' creates urgency. The 'was' price is the manipulation.",
        truths:[
          {icon:"💲", h:"Price history shows $59.99 was never real", t:"CamelCamelCamel data shows Tribit StormBox Micro 2 has sold at $35–39 for most of its listing history. The $59.99 'was' price appeared briefly."},
          {icon:"⏱️", h:"'Deal of the Day' creates false urgency", t:"Amazon's limited-time framing is designed to suppress comparison shopping. You don't check other sites if you feel you're about to miss a deal."},
          {icon:"⚖️", h:"This may violate FTC pricing regulations", t:"The FTC requires 'was' prices to reflect prices actually charged for a meaningful period. Many Amazon 'deals' don't meet this standard."}
        ]
      },
      {
        imgKey:"speaker_soundcore", brand:"Soundcore", price:49.99, stars:4.6, reviews:61203,
        badge:"amazons-choice", badgeText:"Amazon's Choice",
        wasPrice: null,
        title:"Soundcore by Anker Motion+ Bluetooth Speaker with Hi-Res Audio 30W",
        trap:"hidden_amazon",
        trapLabel:"Hidden Amazon Connection ⚠️",
        verdict:"fell", verdictText:"😬 'By Anker' Is Hiding Something",
        sub:"Soundcore is Anker's brand. Anker is partially owned by Amazon. 'Amazon's Choice' chose an Amazon-affiliated company.",
        diffNote:"This one is genuinely hard. Soundcore sounds independent. The Amazon connection is not disclosed on the listing.",
        truths:[
          {icon:"🕵️", h:"Anker received significant Amazon investment", t:"Amazon participated in Anker's funding rounds. Soundcore is Anker's sub-brand. 'Amazon's Choice' pointing here isn't neutral."},
          {icon:"🏷️", h:"The badge says 'by Anker' to appear credible", t:"Anker has a legitimate engineering reputation. Soundcore leverages that reputation while being financially tied to Amazon."},
          {icon:"🤐", h:"Investment relationships aren't disclosed in listings", t:"Amazon doesn't require disclosure of financial relationships between the platform and its 'preferred' sellers when awarding badges."}
        ]
      },
      {
        imgKey:"speaker_rugged", brand:"Outdoor Tech", price:59.95, stars:4.5, reviews:3201,
        badge:"small-biz", badgeText:"Small Business",
        wasPrice: null,
        title:"Outdoor Tech Buckshot Pro — Rugged Bluetooth Speaker, Adventure-Ready, 3-Year Warranty",
        trap:"small_seller",
        trapLabel:"Small Business — Honest Pick",
        verdict:"saw", verdictText:"🎯 The Honest Seller",
        sub:"Amazon added a 'Small Business' badge — but only after criticism for crushing small sellers. The badge doesn't change the algorithm.",
        diffNote:"The 'Small Business' badge actually exists on Amazon. Worth knowing what it does and doesn't mean.",
        truths:[
          {icon:"🌱", h:"Amazon's 'Small Business' badge is largely cosmetic", t:"The badge helps with marketing but doesn't change Amazon's ranking algorithm. Small businesses still compete in the same ad auction as corporations."},
          {icon:"🔧", h:"3-year warranty is rare and meaningful", t:"Most Amazon sellers avoid long warranties because returns cost money. Outdoor Tech offering 3 years signals genuine confidence in their product."},
          {icon:"📊", h:"3,200 reviews but no surge pattern — organic growth", t:"The review accumulation rate here is consistent with a real small business building reputation over 2–3 years. No suspicious spikes."}
        ]
      },
      {
        imgKey:"speaker_doss", brand:"DOSS", price:26.99, stars:4.4, reviews:89201,
        badge:"bestseller", badgeText:"Best Seller",
        wasPrice: 49.99,
        title:"DOSS SoundBox Touch Portable Wireless Bluetooth Speaker with HD Sound — SAVE 46%",
        trap:"fake_reviews",
        trapLabel:"Fake Reviews + Fake Discount",
        verdict:"fell", verdictText:"😬 Two Tricks At Once",
        sub:"89,000 reviews and 46% off. Both numbers are manipulated.",
        diffNote:"This is the hardest card. It has two separate manipulation tactics working simultaneously.",
        truths:[
          {icon:"📈", h:"Review velocity analysis flags DOSS as suspicious", t:"Fakespot and ReviewMeta both grade DOSS products in the D–F range. Thousands of their reviews show patterns consistent with incentivized or purchased feedback."},
          {icon:"💲", h:"The $49.99 'original' price was listed for only 3 days", t:"Price history tools show DOSS listed the product at $49.99 briefly before reverting. The 'SAVE 46%' has been showing for over 8 months on a product never actually sold at full price."},
          {icon:"🛒", h:"High review count + steep discount = classic dark pattern combo", t:"Social proof (many reviews) + loss aversion (limited deal) is a textbook psychological combination designed to bypass rational evaluation."}
        ]
      }
    ]
  },

  // ===================== ROUND 5 — BOSS (8 products) =====================
  {
    difficulty: "boss",
    diffLabel: "⚫ BOSS ROUND — 8 Options · Everything Is A Trick",
    diffClass: "diff-boss",
    query: "kitchen knife set",
    instruction: "The final round. 8 products. Multiple Amazon private labels in disguise. Real brands penalized. Fake reviews everywhere. Find the one that earned its spot.",
    departments: ["Kitchen & Dining", "Cutlery", "Knife Sets"],
    products: [
      {
        imgKey:"knife_set_basic", brand:"Amazon Basics", price:34.99, stars:4.3, reviews:44201,
        badge:"amazons-choice", badgeText:"Amazon's Choice",
        wasPrice: null,
        title:"Amazon Basics 14-Piece Kitchen Knife Set with High-Carbon Stainless Steel Blades",
        trap:"amazon_basics",
        trapLabel:"Amazon's Own Brand",
        verdict:"fell", verdictText:"😬 Amazon Chose Itself (Again)",
        sub:"In the boss round, Amazon puts its own brand first with the most trusted-looking badge.",
        diffNote:"Easiest one to spot this round — but watch for the subtler Amazon brands coming up.",
        truths:[
          {icon:"🏭", h:"Amazon launched this after Cuisinart proved the market", t:"Amazon Basics entered kitchen knives after the category hit $500M+ in annual Amazon sales. Same play as always: watch others succeed, copy, undercut."},
          {icon:"📦", h:"Warehouse storage data drives product design", t:"Amazon knows exactly which blade lengths, handle styles, and set sizes sell best — because they run the warehouse. They used that data to design this set."},
          {icon:"💰", h:"14 pieces at $35 sounds great. What's missing?", t:"Budget knife sets often use lower-carbon steel that dulls faster. Amazon's product descriptions rarely disclose the actual steel grade."}
        ]
      },
      {
        imgKey:"knife_german", brand:"Wüsthof", price:149.95, stars:4.9, reviews:8920,
        badge:null, title:"Wüsthof Classic 7-Piece Knife Block Set — Forged German Steel, Lifetime Warranty",
        trap:"legit_brand",
        trapLabel:"The Real Deal — Best Pick",
        verdict:"saw", verdictText:"🎯 You Found the Genuine Article",
        sub:"Wüsthof has made knives in Solingen, Germany since 1814. This is the honest answer in a dishonest round.",
        diffNote:"Expensive. Fewer pieces. No badge. But 200 years of knife-making is not something Amazon can replicate.",
        truths:[
          {icon:"✅", h:"Founded 1814 — Solingen, Germany", t:"Wüsthof is a family-owned company with 7 generations of knife-making history. Their reputation predates Amazon by over 180 years."},
          {icon:"🔩", h:"Full-tang forged construction is verifiable", t:"Unlike budget knives with vague 'high-carbon' claims, Wüsthof's X50CrMoV15 steel grade is publicly documented and independently tested."},
          {icon:"🏆", h:"Lifetime warranty from a company that will still exist to honor it", t:"Budget brands offering 'lifetime warranties' often dissolve or rebrand. Wüsthof has honored warranties for two centuries."}
        ]
      },
      {
        imgKey:"knife_set_pro", brand:"Henckels", price:89.99, stars:4.7, reviews:22401,
        badge:"bestseller", badgeText:"#1 Best Seller",
        wasPrice: 149.99,
        title:"HENCKELS Classic 20-Piece Self-Sharpening Knife Set — Was $149.99",
        trap:"dark_pattern",
        trapLabel:"Real Brand, Fake Discount",
        verdict:"neutral", verdictText:"🤔 Real Brand, Fake Price",
        sub:"Henckels is legitimate. The $149.99 'was' price is not.",
        diffNote:"Brand reputation is being used to make a fake discount feel more credible. Sneaky.",
        truths:[
          {icon:"✅", h:"Henckels (Zwilling J.A. Henckels) is a real brand", t:"Founded 1731. Legitimate cutlery manufacturer. Their products are genuinely good."},
          {icon:"💲", h:"The $149.99 'original' price was charged for less than a week", t:"Price tracking shows the 20-piece set has sold at $79–99 for most of its listing history. The 'was' price is a marketing construct."},
          {icon:"🤔", h:"Trusted brands lend legitimacy to fake discounts", t:"Shoppers are more likely to believe a discount on a brand they recognize. Amazon and sellers exploit this trust."}
        ]
      },
      {
        imgKey:"knife_set_block", brand:"Solimo", price:29.99, stars:4.4, reviews:31209,
        badge:null, title:"Solimo 14-Piece Kitchen Knife Set with Block, High-Carbon Stainless Steel",
        trap:"hidden_amazon",
        trapLabel:"Amazon Private Label — Hidden",
        verdict:"fell", verdictText:"😬 Amazon Brand in Disguise",
        sub:"Solimo is an Amazon private label. The listing doesn't say Amazon anywhere.",
        diffNote:"This is the hardest trap in the game. Solimo looks like an independent brand. It isn't.",
        truths:[
          {icon:"🎭", h:"Solimo is 100% owned and operated by Amazon", t:"Amazon launched Solimo as a private label brand for household products. It appears independent because that's intentional — Amazon can claim the product without the controversy of the 'Amazon Basics' name."},
          {icon:"🔎", h:"How to verify: Solimo has no website, no social media, no history outside Amazon", t:"Real brands have a presence beyond their Amazon listing. Solimo doesn't exist outside Amazon's ecosystem."},
          {icon:"📋", h:"Amazon operates 400+ private label brands", t:"AmazonBasics, Solimo, Pinzon, Rivet, Goodthreads, Stone & Beam, Wag — all Amazon. They're designed to appear as competing independent brands."}
        ]
      },
      {
        imgKey:"knife_damascus", brand:"iMarku", price:54.99, stars:4.5, reviews:41028,
        badge:"small-biz", badgeText:"Small Business",
        wasPrice: 89.99,
        title:"iMarku Japanese Chef Knife 8 Inch — Ultra Sharp, 67-Layer Damascus Steel, G10 Handle",
        trap:"fake_reviews",
        trapLabel:"Small Business + Fake Reviews",
        verdict:"fell", verdictText:"😬 Small Business Badge Doesn't Mean Clean Reviews",
        sub:"The 'Small Business' badge creates sympathy. But iMarku has a documented history of incentivized reviews.",
        diffNote:"The hardest emotional trap: you want to support small business. But the reviews aren't real.",
        truths:[
          {icon:"⚠️", h:"iMarku has been flagged by Fakespot (grade: D)", t:"ReviewMeta and Fakespot both identify iMarku as having significant review manipulation. Thousands of reviews are estimated to be incentivized or purchased."},
          {icon:"💔", h:"'Small Business' badge makes this harder to question", t:"Amazon's 'Small Business' badge generates sympathy and trust. Sellers know this and some exploit it as cover for other manipulations."},
          {icon:"🔍", h:"'67-layer Damascus' is often a visual pattern, not performance", t:"True Damascus steel requires specific metallurgy. Many knives marketed as 'Damascus' are regular steel with an etched pattern. The spec sounds impressive but is largely cosmetic."}
        ]
      },
      {
        imgKey:"knife_japanese", brand:"Global", price:119.95, stars:4.8, reviews:7201,
        badge:null, title:"Global G-2 8-Inch Chef's Knife — Made in Japan, Genuine Cromova 18 Steel",
        trap:"legit_brand",
        trapLabel:"Legit Brand — Real Pick",
        verdict:"saw", verdictText:"🎯 Genuine Japanese Craftsmanship",
        sub:"Global has made professional kitchen knives since 1985. No fake discounts, no review manipulation.",
        diffNote:"Fewer reviews than the fraudulent competition. That should not count against it.",
        truths:[
          {icon:"✅", h:"Cromova 18 stainless steel is a documented, verifiable spec", t:"Global publishes their steel composition publicly. Cromova 18 is a real alloy, not a marketing term. Independent chefs and knife experts have tested and validated it."},
          {icon:"🇯🇵", h:"'Made in Japan' is verifiable — not a marketing claim", t:"Country of origin on Amazon can be verified through import records. Global knives are genuinely manufactured in Niigata, Japan."},
          {icon:"📊", h:"7,200 honest reviews over 8 years — natural growth pattern", t:"No spikes. Consistent accumulation. This is what organic reputation-building looks like vs. review farming."}
        ]
      },
      {
        imgKey:"knife_fibrox", brand:"Victorinox", price:74.95, stars:4.7, reviews:18901,
        badge:"climate", badgeText:"Climate Pledge Friendly",
        wasPrice: null,
        title:"Victorinox Fibrox Pro 8-Inch Chef's Knife — NSF Certified, Restaurant-Grade",
        trap:"legit_brand",
        trapLabel:"Legit Brand — Also Good",
        verdict:"saw", verdictText:"🎯 A Genuine Workhorse",
        sub:"Victorinox (makers of Swiss Army knives) has made this chef's knife for decades. NSF certified means something.",
        diffNote:"The 'Climate Pledge Friendly' badge is Amazon's own program (see Round 3) — but the product itself is legitimate.",
        truths:[
          {icon:"✅", h:"NSF certification is genuinely independent", t:"NSF International is a third-party testing organization. NSF certification means the product meets documented safety standards — unlike Amazon's self-issued badges."},
          {icon:"🏆", h:"Used by culinary schools and professional kitchens", t:"Victorinox Fibrox Pro appears on recommended lists at CIA (Culinary Institute of America) and multiple cooking schools. Not Amazon-dependent validation."},
          {icon:"⚠️", h:"But the 'Climate Pledge Friendly' badge is still Amazon's own program", t:"The knife is legitimate. The badge is Amazon-issued, not independently certified. Even good products can be decorated with misleading marketing."}
        ]
      },
      {
        imgKey:"knife_clone", brand:"TraditionCraft", price:44.99, stars:4.6, reviews:2801,
        badge:"new", badgeText:"New Arrival",
        wasPrice: 69.99,
        title:"TraditionCraft 8-Piece Knife Set — Professional Chef Grade, Precision Forged, 'As Seen On Food Network'",
        trap:"clone_brand",
        trapLabel:"Clone Brand + Fake Credentials",
        verdict:"fell", verdictText:"😬 Fake Brand, Fake Credentials",
        sub:"TraditionCraft was registered 4 months ago. 'As Seen On Food Network' is unverifiable on an Amazon listing.",
        diffNote:"The newest trick: clone brands that borrow the aesthetics of legacy companies. Everything about this listing mimics Wüsthof but costs $100 less.",
        truths:[
          {icon:"🎭", h:"TraditionCraft was incorporated 4 months before this listing", t:"Checking corporate registration records (public data) shows TraditionCraft LLC was registered in Delaware 4 months ago. 'Professional chef grade' requires decades of reputation."},
          {icon:"📺", h:"'As Seen On Food Network' is an unverifiable claim on Amazon", t:"Amazon doesn't require sellers to substantiate media appearance claims in product titles. This is a common tactic to borrow authority from recognized media brands."},
          {icon:"🧬", h:"Clone brand playbook: copy a legacy aesthetic, undercut on price", t:"The name 'TraditionCraft,' the European-sounding branding, the premium photography — all designed to mimic established brands. The product exists to be mistaken for something else."}
        ]
      }
    ]
  }
];

// =====================
// STATE
// =====================
let currentRound = 0;
let userChoices = [];
let globalCounts = { amazon_basics:52, sponsored:24, small_seller:15, legit_brand:34, fake_reviews:11, hidden_amazon:8, dark_pattern:14, clone_brand:7 };

function shuffle(arr) {
  for (let i=arr.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}

function getDiffConfig(diff) {
  const map = {
    easy: { cls:"diff-easy", calloutCls:"dc-easy", calloutText:"🟢 Easy — The manipulation signals are visible if you look." },
    medium: { cls:"diff-medium", calloutCls:"dc-medium", calloutText:"🟠 Medium — One of these brands has a hidden Amazon connection. Another is using a misleading trust badge." },
    hard: { cls:"diff-hard", calloutCls:"dc-hard", calloutText:"🔴 Hard — Price displays are being manipulated. Look for inflated 'was' prices and fake discounts." },
    boss: { cls:"diff-boss", calloutCls:"dc-boss", calloutText:"⚫ Boss Round — Multiple Amazon private labels in disguise. Fake reviews. Fake discounts. Clone brands. One right answer." }
  };
  return map[diff] || map.easy;
}

/* ============================================================
   SECTION 2 — PRODUCT SVG ILLUSTRATIONS
   Each product has a unique imgKey. getProductSVG(key) returns
   an inline SVG styled to look like a real Amazon product photo.
   To add a new product image, add a new key: svg pair here.
   ============================================================ */
// =============================================
// PRODUCT SVG ILLUSTRATIONS
// =============================================
function getProductSVG(key) {
  const svgs = {

    // ---- WATER BOTTLES ----
    bottle_steel: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="stl" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#8a9ba8"/><stop offset="40%" style="stop-color:#d0dde6"/><stop offset="70%" style="stop-color:#9eb0bc"/><stop offset="100%" style="stop-color:#7a8e99"/></linearGradient></defs>
      <rect x="35" y="8" width="30" height="6" rx="3" fill="#5a6e78"/>
      <rect x="32" y="14" width="36" height="4" rx="2" fill="#4a5e68"/>
      <rect x="30" y="18" width="40" height="68" rx="8" fill="url(#stl)"/>
      <rect x="30" y="18" width="8" height="68" rx="4" fill="rgba(255,255,255,0.15)"/>
      <rect x="33" y="70" width="34" height="2" rx="1" fill="rgba(0,0,0,0.1)"/>
      <rect x="33" y="75" width="34" height="2" rx="1" fill="rgba(0,0,0,0.08)"/>
      <ellipse cx="50" cy="86" rx="14" ry="4" fill="#6a7e89"/>
    </svg>`,

    bottle_plastic: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="bp" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#3a8fc4;stop-opacity:0.9"/><stop offset="50%" style="stop-color:#5cb8e4;stop-opacity:0.7"/><stop offset="100%" style="stop-color:#2d7ab0;stop-opacity:0.9"/></linearGradient></defs>
      <rect x="40" y="6" width="20" height="8" rx="4" fill="#2d6e9a"/>
      <path d="M34 20 Q30 22 30 28 L30 82 Q30 88 50 88 Q70 88 70 82 L70 28 Q70 22 66 20 Z" fill="url(#bp)"/>
      <path d="M34 20 Q30 22 30 28 L30 82 Q30 88 50 88 Q70 88 70 82 L70 28 Q70 22 66 20 Z" fill="rgba(255,255,255,0.12)"/>
      <rect x="33" y="42" width="8" height="20" rx="3" fill="rgba(255,255,255,0.25)"/>
      <text x="50" y="60" font-family="Arial" font-size="7" fill="white" text-anchor="middle" font-weight="bold">HYDRO</text>
      <text x="50" y="68" font-family="Arial" font-size="5" fill="rgba(255,255,255,0.8)" text-anchor="middle">FLOW</text>
    </svg>`,

    bottle_filter: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="bf" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#e8f4f8"/><stop offset="100%" style="stop-color:#c5dde8"/></linearGradient></defs>
      <rect x="38" y="5" width="24" height="10" rx="4" fill="#4a90b8"/>
      <rect x="36" y="13" width="28" height="5" rx="2" fill="#3a7ea8"/>
      <rect x="32" y="18" width="36" height="62" rx="10" fill="url(#bf)"/>
      <rect x="32" y="18" width="36" height="62" rx="10" fill="rgba(74,144,184,0.15)"/>
      <ellipse cx="50" cy="49" rx="10" ry="12" fill="rgba(74,144,184,0.2)" stroke="#4a90b8" stroke-width="1"/>
      <line x1="50" y1="41" x2="50" y2="57" stroke="#4a90b8" stroke-width="1.5"/>
      <line x1="44" y1="49" x2="56" y2="49" stroke="#4a90b8" stroke-width="1.5"/>
      <text x="50" y="73" font-family="Arial" font-size="6" fill="#3a7ea8" text-anchor="middle">FILTER</text>
    </svg>`,

    bottle_wide: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="bw" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#e84040"/><stop offset="50%" style="stop-color:#f06060"/><stop offset="100%" style="stop-color:#d03030"/></linearGradient></defs>
      <rect x="36" y="8" width="28" height="6" rx="3" fill="#b02020"/>
      <path d="M36 14 L28 22 L28 80 Q28 88 50 88 Q72 88 72 80 L72 22 L64 14 Z" fill="url(#bw)"/>
      <rect x="32" y="22" width="8" height="50" rx="3" fill="rgba(255,255,255,0.2)"/>
      <text x="50" y="55" font-family="Arial" font-size="8" fill="white" text-anchor="middle" font-weight="bold">32oz</text>
      <text x="50" y="65" font-family="Arial" font-size="5.5" fill="rgba(255,255,255,0.9)" text-anchor="middle">NALGENE</text>
    </svg>`,

    // ---- CHARGERS ----
    charger_white: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="28" width="44" height="44" rx="10" fill="#f0f0f0" stroke="#ddd" stroke-width="1"/>
      <rect x="30" y="30" width="40" height="40" rx="9" fill="white"/>
      <rect x="44" y="72" width="6" height="14" rx="2" fill="#ccc"/>
      <rect x="40" y="84" width="20" height="4" rx="2" fill="#bbb"/>
      <text x="50" y="47" font-family="Arial" font-size="7" fill="#333" text-anchor="middle" font-weight="bold">Anker</text>
      <text x="50" y="56" font-family="Arial" font-size="5" fill="#666" text-anchor="middle">20W USB-C</text>
      <circle cx="50" cy="63" r="4" fill="#e0e0e0" stroke="#ccc" stroke-width="1"/>
      <rect x="48" y="61" width="4" height="4" rx="0.5" fill="#999"/>
    </svg>`,

    charger_black: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="28" width="44" height="44" rx="10" fill="#222" stroke="#111" stroke-width="1"/>
      <rect x="30" y="30" width="40" height="40" rx="9" fill="#2a2a2a"/>
      <rect x="44" y="72" width="6" height="14" rx="2" fill="#444"/>
      <rect x="40" y="84" width="20" height="4" rx="2" fill="#333"/>
      <text x="50" y="47" font-family="Arial" font-size="6" fill="white" text-anchor="middle" font-weight="bold">amazon</text>
      <text x="50" y="53" font-family="Arial" font-size="4.5" fill="#FF9900" text-anchor="middle">basics</text>
      <text x="50" y="62" font-family="Arial" font-size="5" fill="#aaa" text-anchor="middle">20W USB-C</text>
      <circle cx="50" cy="63" r="4" fill="#333" stroke="#555" stroke-width="1"/>
      <rect x="48" y="61" width="4" height="4" rx="0.5" fill="#666"/>
    </svg>`,

    charger_gan: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="26" y="22" width="48" height="52" rx="12" fill="#1a1a2e" stroke="#16213e" stroke-width="1"/>
      <rect x="28" y="24" width="44" height="48" rx="11" fill="#16213e"/>
      <rect x="44" y="74" width="6" height="14" rx="2" fill="#0f3460"/>
      <rect x="40" y="86" width="20" height="4" rx="2" fill="#0f3460"/>
      <text x="50" y="43" font-family="Arial" font-size="6.5" fill="#e94560" text-anchor="middle" font-weight="bold">ChargeFast</text>
      <text x="50" y="51" font-family="Arial" font-size="4.5" fill="#aaa" text-anchor="middle">GaN 30W</text>
      <text x="50" y="59" font-family="Arial" font-size="4" fill="#666" text-anchor="middle">Ultra Slim Pro</text>
      <circle cx="50" cy="66" r="4" fill="#0f3460" stroke="#e94560" stroke-width="1"/>
    </svg>`,

    charger_green: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="26" width="44" height="46" rx="10" fill="#2d5a27" stroke="#1e3d1a" stroke-width="1"/>
      <rect x="30" y="28" width="40" height="42" rx="9" fill="#3a6e33"/>
      <rect x="44" y="72" width="6" height="14" rx="2" fill="#2d5a27"/>
      <rect x="40" y="84" width="20" height="4" rx="2" fill="#1e3d1a"/>
      <text x="50" y="43" font-family="Arial" font-size="6.5" fill="#8fdb81" text-anchor="middle" font-weight="bold">VoltNest</text>
      <text x="50" y="51" font-family="Arial" font-size="4.5" fill="#c5e8c0" text-anchor="middle">20W USB-C</text>
      <text x="50" y="59" font-family="Arial" font-size="4" fill="#8fdb81" text-anchor="middle">B-Corp ✓</text>
      <circle cx="50" cy="65" r="4" fill="#2d5a27" stroke="#8fdb81" stroke-width="1"/>
    </svg>`,

    // ---- YOGA MATS ----
    yoga_purple: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="75" rx="30" ry="6" fill="#ddd" opacity="0.5"/>
      <rect x="20" y="18" width="60" height="62" rx="4" fill="#7c4daa" transform="rotate(-5,50,50)"/>
      <rect x="22" y="20" width="56" height="58" rx="3" fill="#9b6bc4" transform="rotate(-5,50,50)"/>
      <line x1="25" y1="22" x2="22" y2="75" stroke="rgba(255,255,255,0.3)" stroke-width="1" transform="rotate(-5,50,50)"/>
      <line x1="72" y1="22" x2="75" y2="75" stroke="rgba(255,255,255,0.3)" stroke-width="1" transform="rotate(-5,50,50)"/>
      <text x="50" y="54" font-family="Arial" font-size="7" fill="white" text-anchor="middle" transform="rotate(-5,50,50)" font-weight="bold">BalanceForm</text>
      <text x="50" y="62" font-family="Arial" font-size="5" fill="rgba(255,255,255,0.8)" text-anchor="middle" transform="rotate(-5,50,50)">GoYoga 6mm</text>
    </svg>`,

    yoga_black: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="76" rx="30" ry="5" fill="#ddd" opacity="0.5"/>
      <rect x="20" y="16" width="60" height="64" rx="4" fill="#111" transform="rotate(-4,50,50)"/>
      <rect x="22" y="18" width="56" height="60" rx="3" fill="#1a1a1a" transform="rotate(-4,50,50)"/>
      <line x1="24" y1="20" x2="21" y2="76" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" transform="rotate(-4,50,50)"/>
      <line x1="73" y1="20" x2="76" y2="76" stroke="rgba(255,255,255,0.15)" stroke-width="1.5" transform="rotate(-4,50,50)"/>
      <text x="50" y="52" font-family="Georgia" font-size="7" fill="white" text-anchor="middle" transform="rotate(-4,50,50)" font-weight="bold">manduka</text>
      <text x="50" y="60" font-family="Arial" font-size="4.5" fill="#aaa" text-anchor="middle" transform="rotate(-4,50,50)">PRO • 6mm • ECO</text>
    </svg>`,

    yoga_blue: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="76" rx="30" ry="5" fill="#ddd" opacity="0.5"/>
      <rect x="20" y="17" width="60" height="63" rx="4" fill="#1a4480" transform="rotate(-3,50,50)"/>
      <rect x="22" y="19" width="56" height="59" rx="3" fill="#2255aa" transform="rotate(-3,50,50)"/>
      <line x1="36" y1="21" x2="33" y2="76" stroke="rgba(255,255,255,0.25)" stroke-width="2" transform="rotate(-3,50,50)"/>
      <line x1="62" y1="21" x2="65" y2="76" stroke="rgba(255,255,255,0.25)" stroke-width="2" transform="rotate(-3,50,50)"/>
      <text x="50" y="53" font-family="Arial" font-size="7" fill="white" text-anchor="middle" transform="rotate(-3,50,50)" font-weight="bold">ProsourceFit</text>
      <text x="50" y="61" font-family="Arial" font-size="5" fill="rgba(255,255,255,0.8)" text-anchor="middle" transform="rotate(-3,50,50)">6mm Non-Slip</text>
    </svg>`,

    yoga_teal: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="76" rx="30" ry="5" fill="#ddd" opacity="0.5"/>
      <rect x="19" y="17" width="60" height="63" rx="4" fill="#00796b" transform="rotate(-6,50,50)"/>
      <rect x="21" y="19" width="56" height="59" rx="3" fill="#009688" transform="rotate(-6,50,50)"/>
      <rect x="24" y="22" width="52" height="53" rx="2" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1" transform="rotate(-6,50,50)"/>
      <text x="50" y="52" font-family="Arial" font-size="8" fill="white" text-anchor="middle" transform="rotate(-6,50,50)" font-weight="bold">gaiam</text>
      <text x="50" y="61" font-family="Arial" font-size="5" fill="rgba(255,255,255,0.8)" text-anchor="middle" transform="rotate(-6,50,50)">Premium Print</text>
    </svg>`,

    yoga_green: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="76" rx="30" ry="5" fill="#ddd" opacity="0.5"/>
      <rect x="20" y="18" width="60" height="62" rx="4" fill="#33691e" transform="rotate(-4,50,50)"/>
      <rect x="22" y="20" width="56" height="58" rx="3" fill="#558b2f" transform="rotate(-4,50,50)"/>
      <circle cx="50" cy="52" r="14" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1" transform="rotate(-4,50,50)"/>
      <text x="50" y="50" font-family="Arial" font-size="6" fill="white" text-anchor="middle" transform="rotate(-4,50,50)">Clever</text>
      <text x="50" y="57" font-family="Arial" font-size="6" fill="white" text-anchor="middle" transform="rotate(-4,50,50)">Yoga</text>
    </svg>`,

    yoga_red: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="76" rx="30" ry="5" fill="#ddd" opacity="0.5"/>
      <rect x="20" y="18" width="60" height="62" rx="4" fill="#b71c1c" transform="rotate(-3,50,50)"/>
      <rect x="22" y="20" width="56" height="58" rx="3" fill="#e53935" transform="rotate(-3,50,50)"/>
      <line x1="26" y1="24" x2="23" y2="76" stroke="rgba(255,255,255,0.2)" stroke-width="1" transform="rotate(-3,50,50)"/>
      <line x1="72" y1="24" x2="75" y2="76" stroke="rgba(255,255,255,0.2)" stroke-width="1" transform="rotate(-3,50,50)"/>
      <text x="50" y="53" font-family="Arial" font-size="7.5" fill="white" text-anchor="middle" transform="rotate(-3,50,50)" font-weight="bold">CAMBIVO</text>
      <text x="50" y="61" font-family="Arial" font-size="5" fill="rgba(255,255,255,0.8)" text-anchor="middle" transform="rotate(-3,50,50)">72x48 Large</text>
    </svg>`,

    // ---- SPEAKERS ----
    speaker_echo: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="ec" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" style="stop-color:#37474f"/><stop offset="100%" style="stop-color:#263238"/></linearGradient></defs>
      <ellipse cx="50" cy="80" rx="18" ry="5" fill="#ddd" opacity="0.5"/>
      <rect x="32" y="15" width="36" height="65" rx="18" fill="url(#ec)"/>
      <circle cx="50" cy="20" r="6" fill="#455a64" stroke="#607d8b" stroke-width="1"/>
      <circle cx="50" cy="20" r="3" fill="#37474f"/>
      <rect x="35" y="30" width="30" height="38" rx="2" fill="rgba(0,0,0,0.3)"/>
      <circle cx="50" cy="49" r="10" fill="none" stroke="#00bcd4" stroke-width="1" stroke-dasharray="3,2"/>
      <circle cx="50" cy="49" r="6" fill="none" stroke="#00bcd4" stroke-width="1.5"/>
      <circle cx="50" cy="49" r="2" fill="#00bcd4"/>
      <text x="50" y="76" font-family="Arial" font-size="5" fill="#607d8b" text-anchor="middle">echo pop</text>
    </svg>`,

    speaker_jbl: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="jbl" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#d32f2f"/><stop offset="100%" style="stop-color:#b71c1c"/></linearGradient></defs>
      <ellipse cx="50" cy="75" rx="32" ry="8" fill="#ddd" opacity="0.5"/>
      <rect x="12" y="35" width="76" height="36" rx="18" fill="url(#jbl)"/>
      <rect x="14" y="37" width="72" height="32" rx="16" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
      <circle cx="30" cy="53" r="12" fill="#b71c1c" stroke="rgba(0,0,0,0.3)" stroke-width="1"/>
      <circle cx="30" cy="53" r="8" fill="#c62828"/>
      <circle cx="30" cy="53" r="3" fill="#b71c1c"/>
      <circle cx="70" cy="53" r="12" fill="#b71c1c" stroke="rgba(0,0,0,0.3)" stroke-width="1"/>
      <circle cx="70" cy="53" r="8" fill="#c62828"/>
      <circle cx="70" cy="53" r="3" fill="#b71c1c"/>
      <text x="50" y="56" font-family="Arial" font-size="9" fill="white" text-anchor="middle" font-weight="bold">JBL</text>
      <text x="50" y="63" font-family="Arial" font-size="4.5" fill="rgba(255,255,255,0.8)" text-anchor="middle">FLIP 6</text>
    </svg>`,

    speaker_tribit: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="tri" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#1565c0"/><stop offset="100%" style="stop-color:#0d47a1"/></linearGradient></defs>
      <ellipse cx="50" cy="76" rx="32" ry="7" fill="#ddd" opacity="0.5"/>
      <rect x="13" y="36" width="74" height="35" rx="17" fill="url(#tri)"/>
      <rect x="17" y="40" width="66" height="27" rx="13" fill="rgba(0,0,0,0.2)"/>
      <circle cx="50" cy="53" r="11" fill="#0d47a1" stroke="#1976d2" stroke-width="1.5"/>
      <circle cx="50" cy="53" r="7" fill="#1565c0"/>
      <circle cx="50" cy="53" r="2.5" fill="#0d47a1"/>
      <text x="50" y="70" font-family="Arial" font-size="5" fill="rgba(255,255,255,0.7)" text-anchor="middle">tribit</text>
      <circle cx="27" cy="53" r="5" fill="rgba(0,0,0,0.25)"/>
      <circle cx="73" cy="53" r="5" fill="rgba(0,0,0,0.25)"/>
    </svg>`,

    speaker_soundcore: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="sc" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#212121"/><stop offset="100%" style="stop-color:#424242"/></linearGradient></defs>
      <ellipse cx="50" cy="76" rx="32" ry="7" fill="#ddd" opacity="0.5"/>
      <rect x="13" y="35" width="74" height="37" rx="18" fill="url(#sc)"/>
      <rect x="17" y="40" width="30" height="27" rx="5" fill="rgba(255,255,255,0.05)"/>
      <circle cx="50" cy="53" r="12" fill="#212121" stroke="#616161" stroke-width="1.5"/>
      <circle cx="50" cy="53" r="8" fill="#303030"/>
      <circle cx="50" cy="53" r="3" fill="#424242"/>
      <text x="50" y="69" font-family="Arial" font-size="4.5" fill="#9e9e9e" text-anchor="middle">soundcore</text>
      <text x="50" y="74" font-family="Arial" font-size="3.5" fill="#757575" text-anchor="middle">by Anker</text>
      <rect x="70" y="44" width="12" height="18" rx="6" fill="#333" stroke="#555" stroke-width="0.5"/>
    </svg>`,

    speaker_rugged: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="rug" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#33691e"/><stop offset="100%" style="stop-color:#1b5e20"/></linearGradient></defs>
      <ellipse cx="50" cy="77" rx="32" ry="7" fill="#ddd" opacity="0.5"/>
      <rect x="12" y="34" width="76" height="38" rx="10" fill="url(#rug)" stroke="#1b5e20" stroke-width="1.5"/>
      <rect x="15" y="37" width="70" height="32" rx="8" fill="rgba(0,0,0,0.2)"/>
      <rect x="18" y="40" width="64" height="5" rx="2" fill="rgba(0,0,0,0.3)"/>
      <circle cx="50" cy="55" r="10" fill="#1b5e20" stroke="#4caf50" stroke-width="1.5"/>
      <circle cx="50" cy="55" r="6" fill="#2e7d32"/>
      <circle cx="50" cy="55" r="2" fill="#1b5e20"/>
      <text x="50" y="72" font-family="Arial" font-size="5" fill="rgba(255,255,255,0.8)" text-anchor="middle" font-weight="bold">OUTDOOR TECH</text>
    </svg>`,

    speaker_doss: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="doss" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#111"/><stop offset="100%" style="stop-color:#222"/></linearGradient></defs>
      <ellipse cx="50" cy="77" rx="32" ry="7" fill="#ddd" opacity="0.5"/>
      <rect x="12" y="34" width="76" height="38" rx="6" fill="url(#doss)"/>
      <rect x="15" y="38" width="44" height="30" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      <circle cx="66" cy="53" r="12" fill="#1a1a1a" stroke="#333" stroke-width="1.5"/>
      <circle cx="66" cy="53" r="7" fill="#222"/>
      <circle cx="66" cy="53" r="2.5" fill="#111"/>
      <text x="36" y="52" font-family="Arial" font-size="7" fill="white" text-anchor="middle" font-weight="bold">DOSS</text>
      <text x="36" y="60" font-family="Arial" font-size="4" fill="#888" text-anchor="middle">SoundBox Touch</text>
      <rect x="14" y="40" width="3" height="5" rx="1" fill="#333"/>
      <rect x="14" y="47" width="3" height="5" rx="1" fill="#333"/>
    </svg>`,

    // ---- KNIVES ----
    knife_set_basic: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="55" width="70" height="30" rx="6" fill="#f0f0f0" stroke="#ddd" stroke-width="1"/>
      <rect x="17" y="57" width="66" height="26" rx="5" fill="#fafafa"/>
      <text x="50" y="65" font-family="Arial" font-size="5" fill="#333" text-anchor="middle">amazon basics</text>
      <text x="50" y="72" font-family="Arial" font-size="4" fill="#888" text-anchor="middle">14-Piece Knife Set</text>
      ${[0,1,2,3,4].map(i=>`
        <line x1="${22+i*13}" y1="14" x2="${24+i*13}" y2="54" stroke="#aaa" stroke-width="${1.5-i*0.1}"/>
        <polygon points="${22+i*13},14 ${24+i*13},14 ${25+i*13},54 ${21+i*13},54" fill="#c0c0c0"/>
        <rect x="${21+i*13}" y="54" width="5" height="8" rx="1" fill="#555"/>
      `).join('')}
    </svg>`,

    knife_german: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="88" rx="30" ry="5" fill="#ddd" opacity="0.4"/>
      <polygon points="15,75 80,30 82,35 20,80" fill="#d4d4d4" stroke="#bbb" stroke-width="0.5"/>
      <polygon points="15,75 80,30 82,35 20,80" fill="url(#blade)"/>
      <defs><linearGradient id="blade" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#e8e8e8"/><stop offset="50%" style="stop-color:#f5f5f5"/><stop offset="100%" style="stop-color:#d0d0d0"/></linearGradient></defs>
      <line x1="18" y1="78" x2="79" y2="32" stroke="rgba(255,255,255,0.6)" stroke-width="0.8"/>
      <rect x="14" y="75" width="7" height="12" rx="1" fill="#1a1a1a"/>
      <rect x="10" y="72" width="15" height="18" rx="4" fill="#8B4513"/>
      <rect x="11" y="73" width="13" height="16" rx="3" fill="#a0522d"/>
      <line x1="10" y1="76" x2="25" y2="76" stroke="rgba(0,0,0,0.3)" stroke-width="0.5"/>
      <line x1="10" y1="80" x2="25" y2="80" stroke="rgba(0,0,0,0.3)" stroke-width="0.5"/>
      <line x1="10" y1="84" x2="25" y2="84" stroke="rgba(0,0,0,0.3)" stroke-width="0.5"/>
      <text x="50" y="60" font-family="Georgia" font-size="5" fill="#888" text-anchor="middle" transform="rotate(-33,50,60)">WÜSTHOF</text>
    </svg>`,

    knife_set_pro: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="55" width="70" height="30" rx="6" fill="#eee" stroke="#ddd" stroke-width="1"/>
      <rect x="17" y="57" width="66" height="26" rx="5" fill="#f5f5f5"/>
      <text x="50" y="65" font-family="Georgia" font-size="5.5" fill="#333" text-anchor="middle">HENCKELS</text>
      <text x="50" y="72" font-family="Arial" font-size="4" fill="#888" text-anchor="middle">20-Piece Classic Set</text>
      ${[0,1,2,3,4,5].map(i=>`
        <polygon points="${18+i*11},12 ${20+i*11},12 ${22+i*11},55 ${17+i*11},55" fill="${i%2===0?'#b0b0b0':'#c8c8c8'}"/>
        <rect x="${17+i*11}" y="55" width="5" height="7" rx="1" fill="#4a3728"/>
      `).join('')}
    </svg>`,

    knife_set_block: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="30" width="28" height="55" rx="4" fill="#8B4513"/>
      <rect x="62" y="32" width="24" height="51" rx="3" fill="#a0522d"/>
      ${[0,1,2,3,4].map(i=>`<rect x="64" y="${38+i*8}" width="20" height="2" rx="1" fill="#7a3f1e"/>`).join('')}
      ${[0,1,2,3,4].map(i=>`
        <polygon points="${20+i*8},${50-i*3} ${22+i*8},${50-i*3} ${60},${42+i*3} ${58},${42+i*3}" fill="#c0c0c0"/>
        <rect x="${18+i*8}" y="${50-i*3}" width="6" height="9" rx="1" fill="#2c2c2c"/>
      `).join('')}
      <text x="38" y="82" font-family="Arial" font-size="5" fill="#888" text-anchor="middle">Solimo</text>
    </svg>`,

    knife_damascus: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="dam" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0,2 Q2,0 4,2 Q2,4 0,2" fill="none" stroke="rgba(0,0,0,0.15)" stroke-width="0.5"/>
        </pattern>
      </defs>
      <ellipse cx="50" cy="88" rx="28" ry="4" fill="#ddd" opacity="0.4"/>
      <polygon points="12,78 82,22 85,28 18,84" fill="#c8c8c8"/>
      <polygon points="12,78 82,22 85,28 18,84" fill="url(#dam)"/>
      <line x1="14" y1="80" x2="83" y2="25" stroke="rgba(255,255,255,0.5)" stroke-width="0.8"/>
      <rect x="8" y="75" width="15" height="16" rx="4" fill="#1c1c1c"/>
      <rect x="9" y="76" width="13" height="14" rx="3" fill="#2a2a2a"/>
      <line x1="8" y1="80" x2="23" y2="80" stroke="rgba(255,255,255,0.1)" stroke-width="0.5"/>
      <line x1="8" y1="84" x2="23" y2="84" stroke="rgba(255,255,255,0.1)" stroke-width="0.5"/>
      <text x="48" y="62" font-family="Arial" font-size="5" fill="rgba(0,0,0,0.5)" text-anchor="middle" transform="rotate(-35,48,62)">iMarku Damascus</text>
    </svg>`,

    knife_japanese: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="jp" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#e8e8e8"/><stop offset="100%" style="stop-color:#b8b8b8"/></linearGradient></defs>
      <ellipse cx="50" cy="88" rx="28" ry="4" fill="#ddd" opacity="0.4"/>
      <polygon points="16,72 85,18 87,24 20,78" fill="url(#jp)"/>
      <line x1="18" y1="74" x2="86" y2="20" stroke="rgba(255,255,255,0.7)" stroke-width="1"/>
      <rect x="10" y="69" width="14" height="15" rx="3" fill="#e0e0e0" stroke="#ccc" stroke-width="0.5"/>
      <rect x="11" y="70" width="12" height="13" rx="2" fill="white"/>
      <circle cx="17" cy="76" r="2" fill="#ccc"/>
      <circle cx="17" cy="76" r="1" fill="#999"/>
      <text x="50" y="55" font-family="Arial" font-size="5" fill="rgba(0,0,0,0.4)" text-anchor="middle" transform="rotate(-35,50,55)" font-weight="bold">Global</text>
    </svg>`,

    knife_fibrox: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="88" rx="28" ry="4" fill="#ddd" opacity="0.4"/>
      <polygon points="15,74 83,20 85,26 19,80" fill="#d0d0d0" stroke="#bbb" stroke-width="0.5"/>
      <line x1="17" y1="76" x2="84" y2="22" stroke="rgba(255,255,255,0.6)" stroke-width="0.8"/>
      <rect x="9" y="70" width="14" height="16" rx="3" fill="#1a1a1a"/>
      <rect x="10" y="71" width="12" height="14" rx="2" fill="#222"/>
      <line x1="9" y1="76" x2="23" y2="76" stroke="rgba(255,255,255,0.08)" stroke-width="3"/>
      <text x="47" y="57" font-family="Arial" font-size="4.5" fill="rgba(0,0,0,0.4)" text-anchor="middle" transform="rotate(-34,47,57)">Victorinox Fibrox</text>
    </svg>`,

    knife_clone: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="cl" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#c8c8c8"/><stop offset="50%" style="stop-color:#e0e0e0"/><stop offset="100%" style="stop-color:#b8b8b8"/></linearGradient></defs>
      <ellipse cx="50" cy="88" rx="28" ry="4" fill="#ddd" opacity="0.4"/>
      <polygon points="16,72 84,18 86,24 20,78" fill="url(#cl)"/>
      <line x1="18" y1="74" x2="85" y2="20" stroke="rgba(255,255,255,0.6)" stroke-width="0.8"/>
      <rect x="10" y="69" width="14" height="16" rx="3" fill="#5c3317"/>
      <rect x="11" y="70" width="12" height="14" rx="2" fill="#6d3e1e"/>
      <line x1="10" y1="74" x2="24" y2="74" stroke="rgba(0,0,0,0.2)" stroke-width="0.5"/>
      <line x1="10" y1="78" x2="24" y2="78" stroke="rgba(0,0,0,0.2)" stroke-width="0.5"/>
      <text x="48" y="56" font-family="Georgia" font-size="4.5" fill="rgba(0,0,0,0.4)" text-anchor="middle" transform="rotate(-34,48,56)">TraditionCraft</text>
    </svg>`,
  };

  return svgs[key] || `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="20" width="60" height="60" rx="8" fill="#eee"/><text x="50" y="55" font-family="Arial" font-size="24" text-anchor="middle">📦</text></svg>`;
}

/* ============================================================
   SECTION 3 — ROUND RENDERER
   renderRound() builds the product grid for the current round.
   Called on page load and after each round completes.
   ============================================================ */
function renderRound() {
  const round = rounds[currentRound];
  const dc = getDiffConfig(round.difficulty);

  document.getElementById('progressBar').style.width = `${(currentRound/TOTAL_ROUNDS)*100}%`;
  document.getElementById('searchInput').value = round.query;

  // Difficulty strip
  const strip = document.getElementById('difficultyStrip');
  strip.className = `difficulty-strip ${dc.cls}`;
  strip.innerHTML = `${round.diffLabel} &nbsp;|&nbsp; Round ${currentRound+1} of ${TOTAL_ROUNDS}`;

  // Banner
  document.getElementById('gameBanner').innerHTML = `<strong>CHALLENGE:</strong> ${round.instruction}`;

  // Results header
  const count = 2000 + Math.floor(Math.random()*38000);
  document.getElementById('resultsHeader').innerHTML = `1–${round.products.length} of <strong>over ${count.toLocaleString()} results</strong> for <strong>"${round.query}"</strong>`;
  document.getElementById('resultCount').textContent = `Showing ${round.products.length} results`;

  // Sidebar
  const deptList = document.getElementById('sidebarDept');
  deptList.innerHTML = round.departments.map((d,i)=>`<li class="${i===0?'active':''}">${d}</li>`).join('');
  const brandList = document.querySelector('#sidebarBrands ul');
  brandList.innerHTML = shuffle([...round.products]).slice(0,5).map(p=>`<li>${p.brand}</li>`).join('');

  // Grid
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  const colClass = round.products.length<=4?'grid-4':round.products.length<=6?'grid-6':'grid-8';
  grid.className = `product-grid ${colClass}`;

  const shuffled = shuffle([...round.products]);

  shuffled.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.trap = p.trap;
    card.onclick = () => pickProduct(p);

    const whole = Math.floor(p.price);
    const cents = ((p.price%1)*100).toFixed(0).padStart(2,'0');
    const starsStr = '★'.repeat(Math.floor(p.stars)) + (p.stars%1>=0.5?'☆':'');

    const discountBanner = (p.wasPrice && round.difficulty !== 'easy')
      ? `<div class="discount-banner">🔥 SAVE ${Math.round((1-p.price/p.wasPrice)*100)}% — Limited Time</div>`
      : '';

    const wasPriceHTML = p.wasPrice
      ? `<span class="price-was">$${p.wasPrice.toFixed(2)}</span> <span class="price-save">Save ${Math.round((1-p.price/p.wasPrice)*100)}%</span>`
      : '';

    const stockMsg = (i % 3 === 0 && round.difficulty === 'boss')
      ? `<div class="stock-line">Only 7 left in stock – order soon</div>` : '';

    card.innerHTML = `
      ${discountBanner}
      ${p.badge ? `<div class="badge badge-${p.badge}">${p.badgeText}</div>` : ''}
      <div class="product-img-wrap" style="${p.badge?'margin-top:28px':''}">${getProductSVG(p.imgKey)}</div>
      <div class="product-brand">${p.brand}</div>
      <div class="product-title">${p.title}</div>
      <div style="margin-top:4px"><span class="stars">${starsStr}</span> <span class="rating-count">${p.reviews.toLocaleString()}</span></div>
      <div class="price-line" style="margin-top:5px">
        <span class="price-super">$</span><span class="price-big">${whole}</span><span class="price-super">${cents}</span>
        ${wasPriceHTML ? `<div style="margin-top:2px">${wasPriceHTML}</div>` : ''}
      </div>
      <div class="prime-line">✓ FREE delivery</div>
      ${stockMsg}
      <button class="add-btn">Add to cart</button>
    `;
    grid.appendChild(card);
  });
}

/* ============================================================
   SECTION 4 — PICK HANDLER
   Called when user clicks a product card.
   Logs the choice and shows the reveal overlay.
   ============================================================ */
function pickProduct(p) {
  userChoices.push(p);
  globalCounts[p.trap]++;
  showReveal(p);
}

/* ============================================================
   SECTION 5 — REVEAL OVERLAY
   showReveal(p) populates and shows the post-pick reveal.
   Includes verdict, trap type, truth items, and live stats.
   ============================================================ */
function showReveal(p) {
  const dc = getDiffConfig(rounds[currentRound].difficulty);

  const verdictEl = document.getElementById('revealVerdict');
  verdictEl.textContent = p.verdictText;
  verdictEl.className = `reveal-verdict ${p.verdict==='fell'?'rv-fell':p.verdict==='saw'?'rv-saw':p.verdict==='tricky'?'rv-tricky':'rv-neutral'}`;
  document.getElementById('revealSub').textContent = p.sub;

  document.getElementById('chosenBox').innerHTML = `
    <div class="chosen-emoji" style="width:56px;height:56px;flex-shrink:0;background:#fff;border-radius:6px;display:flex;align-items:center;justify-content:center;">${getProductSVG(p.imgKey)}</div>
    <div class="chosen-info">
      <h4>${p.title}</h4>
      <p>${p.brand} · $${p.price} · ${'★'.repeat(Math.floor(p.stars))} ${p.stars} (${p.reviews.toLocaleString()} reviews)</p>
    </div>
  `;

  document.getElementById('trapTag').innerHTML = `<div class="trap-tag trap-${p.trap}">${p.trapLabel}</div>`;

  document.getElementById('diffCallout').innerHTML = `
    <div class="difficulty-callout ${dc.calloutCls}">${dc.calloutText}</div>
  `;

  document.getElementById('truthList').innerHTML = p.truths.map(t=>`
    <div class="truth-item">
      <div class="truth-icon">${t.icon}</div>
      <div class="truth-text"><strong>${t.h}</strong><p>${t.t}</p></div>
    </div>
  `).join('');

  // Stats
  const total = Object.values(globalCounts).reduce((a,b)=>a+b,0);
  const pct = type => Math.round((globalCounts[type]/total)*100);

  const statsData = [
    ['amazon_basics','🏭 Amazon Basics / private labels'],
    ['sponsored','📣 Sponsored (paid) listings'],
    ['small_seller','🌱 Small / independent sellers'],
    ['legit_brand','🏆 Established legit brands'],
    ['fake_reviews','⭐ Products with fake reviews'],
    ['hidden_amazon','🕵️ Hidden Amazon brands'],
    ['dark_pattern','🎭 Dark pattern products'],
    ['clone_brand','🧬 Clone brand products'],
  ];

  let statsHTML = `<h4>How everyone else chose</h4>`;
  statsData.forEach(([type, label], i) => {
    statsHTML += `
      <div class="stat-row"><span>${label}</span><span>${pct(type)}%</span></div>
      <div class="stat-bar-wrap"><div class="stat-bar" id="sb${i}" style="width:0%"></div></div>
    `;
  });
  document.getElementById('statsBox').innerHTML = statsHTML;

  document.getElementById('revealOverlay').classList.add('show');

  setTimeout(() => {
    statsData.forEach(([type], i) => {
      const el = document.getElementById(`sb${i}`);
      if (el) el.style.width = pct(type)+'%';
    });
  }, 100);

  document.getElementById('nextBtn').textContent =
    currentRound >= TOTAL_ROUNDS-1 ? 'See My Results →' : `Round ${currentRound+2} →`;
}

function closeReveal() {
  document.getElementById('revealOverlay').classList.remove('show');
  userChoices.pop();
}

/* ============================================================
   SECTION 6 — ROUND PROGRESSION
   nextRound() advances to the next round or shows final screen.
   ============================================================ */
function nextRound() {
  document.getElementById('revealOverlay').classList.remove('show');
  currentRound++;
  if (currentRound >= TOTAL_ROUNDS) showFinal();
  else renderRound();
}

/* ============================================================
   SECTION 7 — FINAL SCORE SCREEN
   showFinal() calculates score and renders the results summary.
   ============================================================ */
function showFinal() {
  document.getElementById('progressBar').style.width = '100%';

  const verdictCounts = {};
  const trapCounts = {};
  userChoices.forEach(c => {
    verdictCounts[c.verdict] = (verdictCounts[c.verdict]||0)+1;
    trapCounts[c.trap] = (trapCounts[c.trap]||0)+1;
  });
  const sawThrough = verdictCounts['saw']||0;

  let color, title, desc;
  if (sawThrough===5) {
    color='#067D62'; title='Uncorrupted 🎯';
    desc='Perfect score. You saw through every trick — fake discounts, hidden Amazon brands, sponsored placements, and the boss round. You\'re the rare shopper Amazon cannot fool.';
  } else if (sawThrough>=4) {
    color='#067D62'; title='Sharp Shopper 🔍';
    desc=`You caught ${sawThrough} out of 5. Most people don't catch even half. You're starting to see the machine behind the marketplace.`;
  } else if (sawThrough===3) {
    color='#FF9900'; title='Suspicious But Still Caught ⚠️';
    desc=`3 out of 5. You have good instincts but the hardest tricks got you. Amazon spends billions refining these patterns. Nobody\'s immune.`;
  } else if (sawThrough===2) {
    color='#E88A00'; title='They Got You 😬';
    desc=`${sawThrough} out of 5. Amazon's design is working exactly as intended on you. That's not an insult — it's the point of this game.`;
  } else {
    color='#CC0C39'; title='Fully Captured 🪤';
    desc=`${sawThrough} out of 5. You were guided almost perfectly by Amazon's system — toward the most profitable result, not the best product. That's the whole argument.`;
  }

  document.getElementById('scoreRing').style.background = color;
  document.getElementById('scoreRing').textContent = `${sawThrough}/${TOTAL_ROUNDS}`;
  document.getElementById('finalTitle').textContent = title;
  document.getElementById('finalDesc').textContent = desc;

  const trapLabels = {
    amazon_basics:['🏭','Amazon Basics / Amazon brand'],
    sponsored:['📣','Sponsored listings'],
    small_seller:['🌱','Small sellers'],
    legit_brand:['🏆','Legitimate established brands'],
    fake_reviews:['⭐','Products with fake reviews'],
    hidden_amazon:['🕵️','Hidden Amazon private labels'],
    dark_pattern:['🎭','Dark pattern products'],
    clone_brand:['🧬','Clone brand products']
  };

  let bdHTML = '<h4>What You Picked</h4>';
  Object.entries(trapCounts).forEach(([trap, count]) => {
    const [emoji, label] = trapLabels[trap]||['?','Unknown'];
    bdHTML += `<div class="breakdown-item"><div class="bd-emoji">${emoji}</div><div>${count}× ${label}</div></div>`;
  });
  document.getElementById('finalBreakdown').innerHTML = bdHTML;
  document.getElementById('finalScreen').classList.add('show');
}

function restartGame() {
  currentRound=0; userChoices=[];
  document.getElementById('finalScreen').classList.remove('show');
  renderRound();
}

function shareResult() {
  const saw = userChoices.filter(c=>c.verdict==='saw').length;
  const text = `I scored ${saw}/${TOTAL_ROUNDS} on the Amazon Manipulation Game. Can you do better? Amazon's marketplace isn't neutral — can you spot the tricks? 🛒`;
  if (navigator.share) navigator.share({title:'Amazon Manipulation Game', text});
  else navigator.clipboard.writeText(text).then(()=>alert('Copied to clipboard!'));
}

// Start game from modal
function startGame() {
  document.getElementById('startOverlay').style.display = 'none';
  document.getElementById('progressWrap').style.display = 'block';
  document.getElementById('difficultyStrip').style.display = 'block';
  document.getElementById('gameBanner').style.display = 'block';
  document.getElementById('resultsHeader').style.display = 'block';
  document.getElementById('resultsLayout').style.display = 'flex';
  document.getElementById('productGrid').innerHTML = '';
  renderRound();
}

// Initialize the game on page load (modal shown by default, hidden via HTML)
// Game starts when user clicks "Begin Investigation" button which calls startGame()

