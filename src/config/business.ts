// ─── Business Configuration ───────────────────────────────────────────────────
// Update this file once per client site. Every page, schema, and component
// reads from here, you should not need to change business details anywhere else.

export const business = {
  // ── Identity ──
  name: "O.C.D. Precision Cleaning",
  tagline: "Obsessively Clean. Professionally Done.",
  niche: "Cleaning Services",          // e.g. "HVAC", "Roofing", "Plumbing", "Lawn Care"
  yearFounded: 2026,               // used in schema foundingDate and stats
  licenseNumber: "",               // show on About / footer (set "" to hide)

  // ── Contact ──
  phone: "(567) 806-1698",
  phoneRaw: "5678061698",          // digits only, used in tel: links
  // Optional. If `phone` above is a call-tracking number (for example a rented-site or ad number),
  // put the business's REAL main line here. Search engines (the LocalBusiness data) will use it, so it
  // matches the Google Business Profile. Leave "" to use `phone`. Format it the same way as `phone`.
  schemaPhone: "(567) 208-0454",
  email: "ocdprecisioncleaning@gmail.com",

  // ── Hours (optional) ──
  // Schema.org format, one entry per range, for example ["Mo-Fr 08:00-17:00", "Sa 09:00-13:00"].
  // Leave [] to leave hours out of the search-engine data.
  hours: ["Mo-Fr 08:00-18:00", "Sa 09:00-15:00"] as string[],

  // ── Location ──
  // Service-area businesses often have no public street address.
  // Fill city/state/zip for local SEO without exposing a home address.
  // Service-area business: no street address on the site or in search data (owner, 2026-11-27).
  streetAddress: "",
  city: "Fostoria",
  state: "OH",
  zip: "44830",
  serviceRadius: "50 mile radius", // e.g. "50 miles", "metro area"
  lat: 41.1570,   // city center coordinates for map embeds, update per client
  lng: -83.4169,

  // ── Google ──
  // placeId: get it from Google Maps → Share → copy the Place ID, or use
  //   https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder
  // Enable "Places API (New)" and "Maps Embed API" in Google Cloud Console.
  // Set GOOGLE_PLACES_API_KEY and PUBLIC_GOOGLE_MAPS_KEY in Cloudflare env vars.
  placeId: "ChIJ9YmQTPfAZ2YRmp6o9a61uNM",      // e.g. "ChIJN1t_tDeuEmsRUsoyG83frY4"
  // Optional: your Google Maps listing link (Google Maps > your business > Share > copy link).
  // Added to the search-engine data so Google can connect this site to your listing. "" to skip.
  googleMapsUrl: "https://share.google/oTirmZFj79YiOjIFA",

  // ── Hero photo (optional) ──
  // A wide photo of your work for the top of the home page, saved in public/images/ (WebP, about 1600px wide).
  // Leave "" to use the clean color background. heroImageAlt describes the photo: subject, service, city.
  heroImage: "/images/ocd-precision-cleaning-team-three-owners-nw-ohio.webp",
  heroImageAlt: "The three owners of O.C.D. Precision Cleaning, a house cleaning company serving Fostoria and Northwest Ohio",

  // ── Links used by /quiz, /survey and /links ──
  // bookingUrl: your online booking calendar (free estimate). Used by the quiz result screen and /links.
  // reviewUrl:  your direct Google review link (Google Business Profile > "Ask for reviews" > copy link).
  // storeUrl:   optional. Leave "" and the "Visit our store" button on /links is hidden.
  bookingUrl: "https://links.ocdprecisioncleaning.com/booking/OCD-Cleaning",
  reviewUrl: "https://search.google.com/local/writereview?placeid=ChIJ9YmQTPfAZ2YRmp6o9a61uNM",
  storeUrl: "",

  // ── Social ──
  socials: {
    facebook:  "https://www.facebook.com/profile.php?id=61588155522814",   // full URL: https://facebook.com/yourbusiness
    instagram: "https://www.instagram.com/o.c.d.precisioncleaningg/",   // full URL: https://instagram.com/yourbusiness
    google:    "https://share.google/oTirmZFj79YiOjIFA",   // Google Business Profile URL
    nextdoor:  "https://nextdoor.com/page/ocd-precision-cleaning/",   // Nextdoor business page URL
    tiktok:    "https://www.tiktok.com/@o.c.d.precision.c",   // full URL: https://tiktok.com/@yourbusiness
    youtube:   "",   // full URL: https://youtube.com/@yourbusiness
  },

  // ── Trust / SEO signals ──
  reviewCount: 23,            // shown in hero and trust bar ("200+ reviews")
  rating: "5.0",              // shown as "Rated 4.9/5"
  // Put the star rating and reviews into search-engine data (schema)? Leave false until
  // reviewCount and rating above are your REAL Google numbers. Fake ratings in schema can get a site penalized.
  showRatingInSchema: true,
  // How the reviews are described on the site, in the owner's words. Shown instead of a star rating.
  // CONFIRM with the owner where the 21 reviews live (Google or Facebook) before turning on the schema rating.
  reviewSummary: "Rated 5.0 by 23+ local customers",
  // Extra links shown in the footer.
  clientPortalUrl: "https://clientportal.ocdprecisioncleaning.com/",
  // Live chat bubble (from the CRM). "" turns it off. Loaded after the page settles so it never slows the first paint.
  chatWidgetId: "6a7d18e88ce6e21783e69da9",
  // CRM external form/visitor tracking script id (links.ocdprecisioncleaning.com/js/external-tracking.js). "" turns it off.
  externalTrackingId: "tk_643a60488001428dac93100af6bf1690",
  // Reviews widget shown on the home and /reviews pages. "" hides it.
  reviewWidgetUrl: "https://links.ocdprecisioncleaning.com/reputation/widgets/review_widget/o6rerQPLmKRFgZQ0FMBK?widgetId=6a7674240071ad30932d63a3",
  reviewWidgetScript: "https://links.ocdprecisioncleaning.com/reputation/assets/review-widget.js",
  legalName: "O.C.D. Precision Cleaning LLC",
  // The towns listed on the site (each one has a page in src/content/locations/).
  areaTowns: ["Fostoria", "Findlay", "Tiffin", "Bowling Green", "Toledo", "Perrysburg", "Maumee", "Sylvania", "Fremont", "Port Clinton"],
  priceRange: "$$",           // search-engine price hint: "$" cheap, "$$" typical, "$$$" premium, "$$$$" high end
  guaranteeText: "24-Hour Reclean Promise",
  // Short claims shown under the main buttons (separated by dots). Only list what is TRUE for you.
  // Examples: "Free estimate", "No obligation", "Licensed & insured", "Same-day response".
  ctaProof: ["Free quotes", "Fully insured", "Call or text"],

  // ── Quick-stats (homepage stat band) ──
  stats: {
    jobsCompleted:    0,     // e.g. 500+ jobs completed
    yearsInBusiness:  0,     // override or calculate from yearFounded
    satisfactionRate: 100,    // percentage
    citiesServed:     10,    // number of cities/towns in service area
  },

  // ── Optional pages ──
  // Switch a page off (false) if the business does not offer it. The page is then not built,
  // its footer link disappears and it stays out of the sitemap. Content: src/optional-pages/.
  optionalPages: {
    emergency: false,   // /emergency: promises fast, after-hours response. Only if they really do it.
    offers: false,      // /offers: current deals and discounts. Edit the offers first.
    financing: false,   // /financing: payment plans. Only if they offer financing through a real lender.
  },

  // ── Services (short list for footer quick-links) ──
  // Full service pages live in src/content/services/, this is just for the footer.
  primaryServices: [
    "Residential Cleaning",
    "Deep Cleaning",
    "Move-In / Move-Out Cleaning",
    "Recurring Cleaning",
    "Commercial Cleaning",
    "Airbnb & Vacation Rental Cleaning",
  ],
  // ── Home page FAQs (optional) ──
  // Shown in the FAQ section of the home page. Leave [] to use the built-in default questions.
  // Edit these so every answer is true for your business. Never promise a result you cannot back up.
  faqs: [
    { question: "Do you offer free quotes?", answer: "Yes. Call or text (567) 806-1698, book a time online, or fill out the quote form. Quotes are free and there is no obligation." },
    { question: "What cleaning services do you offer?", answer: "Residential cleaning, deep cleaning, move-in and move-out cleaning, apartment cleaning, recurring cleaning, commercial cleaning, Airbnb turnovers, property maintenance and unit turns, and junk removal and trash-outs." },
    { question: "What areas do you serve?", answer: "We are based in Fostoria and clean homes and businesses in Findlay, Tiffin, Bowling Green, Toledo, Perrysburg, Maumee, Sylvania, Fremont, Port Clinton and the towns in between." },
    { question: "Are you insured?", answer: "Yes. O.C.D. Precision Cleaning is fully insured, so you can feel good before every job begins." },
    { question: "Do you offer recurring cleaning?", answer: "Yes. We offer weekly, bi-weekly and monthly cleaning. You keep the same team, and you can pause or skip a visit with a quick call or text." },
    { question: "What if I am not happy with the cleaning?", answer: "Contact us within 24 hours of your cleaning and we will come back and reclean that area at no extra cost." },
  ] as { question: string; answer: string }[],
};
