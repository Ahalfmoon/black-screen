export type BlackShade = {
  slug: string;
  name: string;
  hex: string;
  rgb: string;
  /** One-line tagline used in the H1 suffix and meta description. */
  tagline: string;
  /** Why this tone exists and when designers pick it. */
  description: string;
  useCases: string[];
  /** How it differs visually from strict #000000. */
  vsPure: string;
};

export const BLACK_SHADES: BlackShade[] = [
  {
    slug: "jet-black",
    name: "Jet Black",
    hex: "#0A0A0A",
    rgb: "10, 10, 10",
    tagline: "the deepest usable black after pure #000000",
    description:
      "Jet black sits one notch above absolute black. It keeps the dramatic feel of #000000 while giving UI surfaces a whisper of separation, which is why dark-mode interfaces use it for cards sitting on a pure-black page.",
    useCases: [
      "Dark-mode card and sheet backgrounds",
      "Premium product packaging and hardware finishes",
      "Near-black wallpapers that stay visible on LCD screens",
    ],
    vsPure:
      "On OLED, #0A0A0A still lights the pixels very slightly, so it cannot match the zero-power, zero-glow behavior of true #000000.",
  },
  {
    slug: "matte-black",
    name: "Matte Black",
    hex: "#121212",
    rgb: "18, 18, 18",
    tagline: "the standard dark theme surface color",
    description:
      "Matte black (#121212) is the baseline surface color of Google's Material Design dark theme. It is deliberately lighter than pure black to reduce contrast glare and make text, icons and shadows readable in dark rooms.",
    useCases: [
      "App and website dark-mode backgrounds",
      "Dashboards and tools used for long sessions",
      "Mockups where shadows and elevation must stay visible",
    ],
    vsPure:
      "It reflects about 7% light versus 0% for #000000; on OLED every matte-black pixel remains powered, so battery savings are smaller than with pure black.",
  },
  {
    slug: "charcoal",
    name: "Charcoal Black",
    hex: "#1C1C1C",
    rgb: "28, 28, 28",
    tagline: "a soft, neutral dark grey-black",
    description:
      "Charcoal is a balanced dark grey with no warm or cool bias. Designers reach for it when pure black feels too harsh but the layout still needs to read as predominantly black, especially in print and editorial design.",
    useCases: [
      "Editorial layouts and magazine-style headers",
      "Neutral backgrounds for photo galleries",
      "Buttons and controls on top of darker surfaces",
    ],
    vsPure:
      "Clearly distinguishable from #000000 side by side: charcoal has visible luminance, which makes it a poor choice for OLED pixel tests or burn-in rest.",
  },
  {
    slug: "midnight-black",
    name: "Midnight Black",
    hex: "#1A1A2E",
    rgb: "26, 26, 46",
    tagline: "a cool black with a faint blue undertone",
    description:
      "Midnight black adds a subtle navy cast to the darkness, evoking a night sky rather than a void. It is popular in fintech, developer tools and luxury branding where a cold, calm and technical mood is wanted.",
    useCases: [
      "SaaS landing pages and developer-tool dashboards",
      "Night-sky and astronomy themed designs",
      "Cool-toned brand backgrounds paired with blue accents",
    ],
    vsPure:
      "Its blue channel is elevated (46 vs 0), so on OLED the blue subpixels stay active — it is a stylistic dark tone, not a power-saving black.",
  },
  {
    slug: "raisin-black",
    name: "Raisin Black",
    hex: "#242124",
    rgb: "36, 33, 36",
    tagline: "a warm black with a plum undertone",
    description:
      "Raisin black is an old color name describing a deep, slightly purplish-brown black. The warm undertone makes it feel organic and softer than neutral greys, a favorite for fashion, beauty and editorial palettes.",
    useCases: [
      "Fashion and beauty brand backgrounds",
      "Warm dark themes paired with gold or cream text",
      "Poster and album-art design",
    ],
    vsPure:
      "Raisin black reflects roughly 14% light and carries a visible hue; #000000 remains the only truly neutral, zero-hue black.",
  },
  {
    slug: "onyx",
    name: "Onyx Black",
    hex: "#2B2B2B",
    rgb: "43, 43, 43",
    tagline: "a smooth, polished mid-tone black",
    description:
      "Named after the banded gemstone, onyx is a smooth, polished grey-black that sits in the middle of the dark-tone range. It offers enough contrast for white body text while feeling gentler than near-black surfaces.",
    useCases: [
      "Secondary panels and sidebar backgrounds",
      "Form fields and disabled-state surfaces",
      "E-commerce dark themes with heavy text content",
    ],
    vsPure:
      "Onyx is almost 17% luminance — easy to tell apart from #000000, and it keeps OLED pixels fully lit.",
  },
  {
    slug: "coal",
    name: "Coal Black",
    hex: "#2F2F2F",
    rgb: "47, 47, 47",
    tagline: "a sturdy industrial dark grey",
    description:
      "Coal black leans into the utilitarian look of raw coal: sturdy, matte and unpretentious. It works well in industrial, automotive and gaming contexts where harsh pure black would swallow borders and outlines.",
    useCases: [
      "Gaming and automotive UI panels",
      "Borders and dividers on darker backgrounds",
      "Industrial dashboards and monitoring screens",
    ],
    vsPure:
      "Coal keeps outlines and edge details visible precisely because it is not #000000 — use pure black when you want edges to disappear, coal when you want structure.",
  },
  {
    slug: "ebony",
    name: "Ebony Black",
    hex: "#332F2E",
    rgb: "51, 47, 46",
    tagline: "a deep warm black inspired by hardwood",
    description:
      "Ebony takes its name from the dense dark hardwood. A touch of red and green over blue gives it a warm, natural feel that pairs beautifully with wood textures, leather and earthy palettes in premium product design.",
    useCases: [
      "Furniture, automotive and luxury goods branding",
      "Warm e-commerce and hospitality dark themes",
      "Backgrounds for photography with wood or leather",
    ],
    vsPure:
      "Ebony is the lightest tone in this library and clearly warm-hued; reserve #000000 for technical use cases like pixel tests and OLED saving.",
  },
];

export function findShade(slug: string): BlackShade | undefined {
  return BLACK_SHADES.find((shade) => shade.slug === slug);
}
