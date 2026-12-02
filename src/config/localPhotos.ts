// Local Northwest Ohio town photos (sourced from Wikimedia Commons, converted to WebP).
// CC BY-SA images require attribution, so every photo carries a credit + link to its Commons page.
export interface LocalPhoto {
  slug: string; // matches src/content/locations urlSlug
  city: string;
  src: string;
  alt: string;
  credit: string;
  creditUrl: string;
}

export const localPhotos: LocalPhoto[] = [
  {
    slug: "fostoria-oh",
    city: "Fostoria",
    src: "/images/ocd-local-fostoria-ohio.webp",
    alt: "Historic brick storefronts in downtown Fostoria, Ohio, home base of O.C.D. Precision Cleaning",
    credit: "Downtown Fostoria, Wikimedia Commons (CC BY-SA 4.0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Downtown_Fostoria_Ohio.jpg",
  },
  {
    slug: "findlay-oh",
    city: "Findlay",
    src: "/images/ocd-local-findlay-ohio.webp",
    alt: "Main Street in downtown Findlay, Ohio, where O.C.D. Precision Cleaning cleans homes and offices",
    credit: "Downtown Findlay, Wikimedia Commons (CC BY-SA 4.0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Downtown_Findlay_Ohio_Summer_2019.jpg",
  },
  {
    slug: "tiffin-oh",
    city: "Tiffin",
    src: "/images/ocd-local-tiffin-ohio.webp",
    alt: "Washington Street in downtown Tiffin, Ohio at dusk, served by O.C.D. Precision Cleaning",
    credit: "Downtown Tiffin, Wikimedia Commons (CC BY-SA 4.0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Downtown_Tiffin_Ohio_7_23_2022.png",
  },
  {
    slug: "toledo-oh",
    city: "Toledo",
    src: "/images/ocd-local-toledo-ohio.webp",
    alt: "Historic home in the Old West End of Toledo, Ohio, where O.C.D. Precision Cleaning deep cleans older homes",
    credit: "Old West End, Toledo, Wikimedia Commons (CC BY-SA 4.0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Judge_Julian_and_Lily_Heller_Tyler_house,_Old_West_End,_Toledo,_Ohio.jpg",
  },
  {
    slug: "perrysburg-oh",
    city: "Perrysburg",
    src: "/images/ocd-local-perrysburg-ohio.webp",
    alt: "Louisiana Avenue in historic downtown Perrysburg, Ohio, served by O.C.D. Precision Cleaning",
    credit: "Louisiana Avenue, Perrysburg, Wikimedia Commons (CC0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Looking_east_down_Louisiana_Avenue_at_Second_Street,_Perrysburg,_Ohio,_04-26-2025.jpg",
  },
  {
    slug: "bowling-green-oh",
    city: "Bowling Green",
    src: "/images/ocd-local-bowling-green-ohio.webp",
    alt: "Historic post office building in Bowling Green, Ohio, near homes and BGSU rentals cleaned by O.C.D. Precision Cleaning",
    credit: "Bowling Green, Wikimedia Commons (CC BY-SA 4.0)",
    creditUrl: "https://commons.wikimedia.org/wiki/File:US_Post_Office_in_Bowling_Green,_Ohio.jpg",
  },
];

export const photoFor = (slug: string) => localPhotos.find((p) => p.slug === slug);
