import type { FaqItem } from "./faq";

export type UseCasePage = {
  slug: string;
  h1: string;
  title: string;
  description: string;
  keywords: string[];
  intro: string[];
  sections: { h2: string; paragraphs: string[]; steps?: string[] }[];
  faqs: FaqItem[];
};

export const USE_CASE_PAGES: UseCasePage[] = [
  {
    slug: "dead-pixel-test",
    h1: "Dead Pixel Test for OLED and LCD Screens",
    title:
      "Dead Pixel Test | Black Screen OLED Test & RGB",
    description:
      "Check any monitor, phone or TV for dead and stuck pixels in two minutes: full-screen black, white, red, green and blue test fields, no install or app required.",
    keywords: [
      "dead pixel test",
      "stuck pixel test",
      "screen pixel test",
      "backlight bleed test",
      "monitor test online",
    ],
    intro: [
      "A dead pixel never lights up and shows as a permanent dark dot, while a stuck pixel stays locked on one color and glows against a black field. Choose between full-screen solid colors so either defect becomes obvious in minutes, on any display with a browser.",
      "Run it before the return window of a new monitor or phone closes, and again when buying a second-hand device.",
    ],
    sections: [
      {
        h2: "How to run a black screen OLED test",
        paragraphs: ["Start with black to spot pixels that stay lit on an OLED panel. Then check white and each RGB color separately to isolate a faulty subpixel."],
        steps: [
          "Dim the room and clean the screen so dust is not mistaken for a defect.",
          "Open the full black screen and scan slowly for glowing dots (stuck pixels) and edge glow (backlight bleed).",
          "Repeat with the white screen, then red, green and blue: a dot that stays dark on every color is a dead pixel.",
          "Mark suspect positions with a piece of tape on the bezel and verify them again after a few minutes.",
        ],
      },
      {
        h2: "What the results mean",
        paragraphs: [
          "One or two isolated stuck pixels are common and often tolerated by manufacturers' warranty thresholds; clusters of dead pixels or visible bleed usually qualify for replacement. Check the vendor's pixel policy — many define a minimum number of defective pixels before accepting a return.",
        ],
      },
    ],
    faqs: [
      {
        question: "How can I test my screen for dead pixels?",
        answer:
          "Open the full-screen black, white, red, green and blue test fields one by one in a dark room. A pixel that stays black on all bright colors is dead; a pixel that glows on the black screen is stuck. The buttons above produce every test color instantly, with nothing to install.",
      },
      {
        question: "Can a dead pixel fix itself?",
        answer:
          "Dead pixels rarely recover because the associated transistor has failed. Stuck pixels sometimes loosen on their own or with gentle pressure/massage tools, but apply any physical method at your own risk — software color-flash videos are the safer first attempt.",
      },
      {
        question: "What is backlight bleed and how do I see it?",
        answer:
          "Backlight bleed is uneven glow around the edges of an LCD panel, visible only on a black image in a dark room. Display the full black screen below and inspect the borders; OLED panels should show no bleed at all because their pixels self-emit.",
      },
      {
        question: "How many dead pixels are acceptable?",
        answer:
          "Policies vary by brand: many warranties require 3–5 defective pixels, or even a single bright pixel in the central zone, before accepting a return. Document each defect with a macro photo and note its position before contacting support.",
      },
    ],
  },
  {
    slug: "dim-screen",
    h1: "Dim Screen to Minimum",
    title:
      "Dim Screen — Full Black Display Below Minimum Brightness",
    description:
      "Need a screen dimmer than the lowest system brightness? Open a full black screen for near-zero light at night, reading in bed or dark venues, on laptop, phone and tablet.",
    keywords: [
      "dim screen",
      "screen dimmer",
      "lower brightness beyond minimum",
      "dark screen for night",
      "reduce screen brightness",
    ],
    intro: [
      "Even the lowest brightness setting can feel blinding in a pitch-dark room. A full black display removes the light source entirely: use this page when the system slider simply does not go dark enough for reading in bed, theater use or nighttime audio.",
      "On OLED phones and laptops the black pixels switch off completely, so the panel genuinely emits nothing rather than dimming a backlight.",
    ],
    sections: [
      {
        h2: "When a dimmer screen helps",
        paragraphs: [
          "Common scenarios include checking the time or notifications without waking a partner, running music or meditation apps overnight, using a laptop as a silent clock on stage, and reducing glare in home theaters where even task lighting is unwelcome.",
        ],
      },
      {
        h2: "How to use it as a software dimmer",
        paragraphs: [],
        steps: [
          "Lower the system brightness to its minimum first — this also dims any LCD residual glow.",
          "Open the full black screen below so the display shows only #000000.",
          "Switch to your audio, clock or reading app with the black page kept open in a background tab when needed.",
          "Exit with Esc or a tap anywhere on the black field.",
        ],
      },
    ],
    faqs: [
      {
        question: "How do I make my screen darker than the minimum brightness?",
        answer:
          "The system brightness slider has a hardware floor, but a full black screen bypasses it: displaying #000000 leaves no bright pixels to emit light, which on OLED is effectively true zero brightness. On LCD, combine it with the lowest backlight setting for the dimmest possible result.",
      },
      {
        question: "Is a black screen better than night shift or blue light filters?",
        answer:
          "They solve different problems. Night shift shifts colors warmer but keeps emitting light; a black screen removes the light almost entirely. For late-night use, combine both — warm filter at minimum brightness, then the black display when you only need audio or a blank panel.",
      },
      {
        question: "Does dimming to black save battery?",
        answer:
          "On OLED and AMOLED, yes, substantially: black pixels draw almost no power. On LCD the backlight remains on at whatever brightness you set, so the saving is small, though lowering the backlight itself still helps.",
      },
      {
        question: "Can I keep using other apps while the screen is black?",
        answer:
          "On a laptop, yes: start audio or the timer first, then open this page in the active tab. On phones, the OS controls background apps — playing audio with this page open in the browser is the closest equivalent, and the screen can be switched off entirely for pure audio.",
      },
    ],
  },
  {
    slug: "sleep",
    h1: "Black Screen for Sleep",
    title:
      "Black Screen for Sleep — Zero-Light Night Display for Better Rest",
    description:
      "A black screen for sleeping removes blue light and glare at bedtime: play music, podcasts or meditation with the display showing pure #000000, ideal for OLED bedrooms and nurseries.",
    keywords: [
      "black screen for sleep",
      "screen to sleep with",
      "dark screen bedroom",
      "no blue light at night",
      "melatonin friendly screen",
    ],
    intro: [
      "Bright displays delay melatonin and fragment sleep, especially when used in the hour before bed. A pure black screen keeps the audio and timer functions you want overnight while removing the light your brain interprets as daytime.",
      "On OLED devices the effect is literal: the pixels power off, so the phone lying on your nightstand emits nothing at all.",
    ],
    sections: [
      {
        h2: "How to set up a sleep-friendly black screen",
        paragraphs: [],
        steps: [
          "Start your music, podcast, white noise or breathing app and begin playback.",
          "Open this page and tap the full-screen button so the entire display turns #000000.",
          "Set system brightness to minimum to eliminate any LCD residual glow.",
          "Place the device face-up on a dark surface or face-down, and enable Do Not Disturb so notifications do not relight the panel.",
        ],
      },
      {
        h2: "Why it works better than dark mode",
        paragraphs: [
          "Dark themes still render grey surfaces, text and icons — every lit element sends light into the room. A full black screen contains no visible UI, which is why it is also used in nurseries and by light sleepers who need audio without any visual stimulus.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is it OK to leave a black screen on all night?",
        answer:
          "Yes. There are no animations or video decode, and on OLED the powered-off pixels consume almost no battery. Plug the phone in if the battery is low and switch on Do Not Disturb so notifications cannot wake the display.",
      },
      {
        question: "Does a black screen emit blue light?",
        answer:
          "No. #000000 means the red, green and blue subpixels are all inactive, so there is no blue-light emission. On LCD a faint backlight may remain; pairing the black screen with the lowest brightness and a night-shift filter minimizes even that.",
      },
      {
        question: "Will this help if my baby wakes from light?",
        answer:
          "It removes the display as a light source in the nursery, which is often enough for light-sensitive sleepers. It complements — but does not replace — safe sleep guidelines: keep the crib clear, maintain a cool room and follow pediatric advice on screen exposure before bedtime.",
      },
      {
        question: "Black screen vs dark mode for sleeping — which is better?",
        answer:
          "The black screen is darker: dark mode keeps grey interface elements lit, while this page shows nothing but #000000. Use dark mode for active phone use at night and switch to the full black screen once playback has started and you are ready to sleep.",
      },
    ],
  },
];

export function findUseCase(slug: string): UseCasePage | undefined {
  return USE_CASE_PAGES.find((page) => page.slug === slug);
}
