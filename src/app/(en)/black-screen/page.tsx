import type { Metadata } from "next";
import Link from "next/link";
import FullScreenPanel from "@/components/FullScreenPanel";
import FaqSection, { FaqJsonLd } from "@/components/FaqSection";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { SITE_URL } from "@/lib/site";

const title = "Black Screen Guide – Monitor Checks and Troubleshooting";
const description = "Learn how to check a monitor for stuck pixels, backlight bleed and OLED uniformity, read the results and troubleshoot an unexpected black screen.";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/black-screen",
    languages: { en: "/black-screen", de: "/de", es: "/es", "x-default": "/black-screen" },
  },
  openGraph: { title, description, url: "/black-screen" },
};

const app = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Black Screen Display Check",
  description,
  url: SITE_URL + "/black-screen",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
};

const faq = [
  {
    question: "How do I make my whole screen black?",
    answer: "Select the black circle and click Start fullscreen test. The preview expands to cover your display. On a phone that restricts full screen, the browser may keep its address bar or gesture strip visible.",
  },
  {
    question: "How do I exit the black screen?",
    answer: "Press Esc or click anywhere on the screen. On a touchscreen, tap once. If you also put the browser itself into full screen, use its own full screen command to restore your tabs.",
  },
  {
    question: "How do I run a full black screen test?",
    answer: "Set a familiar brightness, dim the room and look at the center, corners and edges in turn. Change to white and then red, green and blue with the arrow keys. Compare any suspicious mark at the same position on each field.",
  },
  {
    question: "Does a black screen turn off my computer?",
    answer: "No. Your browser is drawing a solid color. Downloads, music and other apps can keep running until your device sleeps. To turn off the display or shut down the computer, use the device controls.",
  },
  {
    question: "Can a black screen find dead pixels?",
    answer: "A pixel that stays off blends into black. Look for a dark point on white, then check it on each primary color. A point that shines against black may be a stuck subpixel. Wipe away dust before drawing conclusions.",
  },
  {
    question: "Why does my LCD look gray on a black page?",
    answer: "A conventional LCD uses a backlight. Some light passes through even when the image requests black. A dark room makes this more visible. Compare the result at your normal brightness and viewing angle.",
  },
  {
    question: "Does an OLED screen still emit light on black?",
    answer: "An OLED pixel displaying true black can switch off. A reflection, a notification or a video player overlay can still look bright. Check the solid field without controls and compare it with a near-black gray.",
  },
];

const observations = [
  ["A tiny bright dot on black", "A subpixel may be stuck on.", "Compare the same point on red, green and blue."],
  ["A dark dot on white", "Dust or a pixel that stays off.", "Clean the panel and repeat on several light colors."],
  ["A bright patch near an edge", "Possible backlight bleed or viewing-angle glow.", "Move your head slightly and watch whether the patch shifts."],
  ["Stripes in dark gray", "Uneven near-black output.", "Compare a second input and a familiar dark video scene."],
];

export default function BlackScreenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app).replace(/</g, "\\u003c") }} />
      <FaqJsonLd items={faq} />
      <SiteHeader active="/black-screen" />
      <main>
        <div className="mx-auto max-w-4xl px-5 pt-9">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Black Screen Testing and Troubleshooting</h1>
          <FullScreenPanel />
          <nav aria-label="Guide" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-300">
            <a href="#uses">Everyday uses</a>
            <a href="#test">Run a test</a>
            <a href="#results">Read results</a>
            <a href="#troubleshoot">Unexpected black screen</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
        <article className="mx-auto max-w-4xl px-5 pb-14 leading-7 text-zinc-300 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:border-t [&_h2]:border-zinc-800 [&_h2]:pt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_p]:mt-3">
          <h2>How to prepare your display</h2>
          <p>For a quick blank display, open the <Link href="/">full screen black screen</Link> on the homepage. For a panel check, use the controls here.
            Start with the preview above. The button, pointer and page text disappear so you can see the entire field,
            right out to the corners. You can keep listening to a podcast, inspect an unfamiliar monitor or put a
            presentation on hold without closing the slides.</p>
          <p>The preview and the download controls work independently. Changing the aspect ratio affects the saved image.
            The live view always fills the available screen, even on a wide monitor turned upright.
            Use the arrow keys to compare colors without bringing the controls back into view.</p>

          <h2>Black Screen for a Laptop, Monitor, TV, or Phone</h2>
          <p>On a laptop, open the test in the browser window on the built-in display.
            For an external monitor, drag the window across first. If you want an “all screen black” setup
            across several displays, mirror the desktop or open a separate window on each extended display.
            Check the result from the audience side before a presentation.</p>
          <p>On a TV, try the built-in browser or connect a laptop over HDMI. If the picture changes brightness
            after a few seconds, check the TV’s automatic dimming settings. On a phone, rotate to the orientation
            you want before starting. If the browser leaves controls on screen, save a portrait image and open it
            in a photo viewer with the controls hidden.</p>

          <h2 id="uses">What to Use a Black Screen For</h2>
          <h3>Sleep and background audio</h3>
          <p>Start your audiobook or playlist, then switch to this tab and open the black preview. The artwork
            and playback controls disappear from view. Some mobile players pause when you change tabs, so listen
            for a few seconds before settling in. If you want the sound to stop after a chapter, use the sleep timer
            in your player. The timer here controls only the display of this page.</p>
          <h3>Focus with a second monitor</h3>
          <p>Keep your notes and editor on the main display and move a <Link href="/blank-black-screen">blank black screen</Link> to
            the other one. This is handy when turning off a monitor would rearrange your windows or move your tools
            to a different desktop. Use extended mode so the main screen stays usable. Before a video call, check
            which display you are sharing and silence notifications that could appear over the blank view.</p>
          <h3 id="cleaning">Cleaning a laptop or monitor</h3>
          <p>A dark field makes fingerprints easy to see when light falls across the glass from the side.
            Tilt the screen slightly to catch streaks, then turn the device off and follow the manufacturer’s
            cleaning instructions. Avoid pressing on the panel or spraying liquid directly onto it. After the surface
            dries, compare black with a <Link href="/white-screen">white screen</Link> to find any remaining dust
            before you start a pixel test.</p>
          <h3>Presentations, filming, and OLED power saving</h3>
          <p>During a talk, put a black field on the projector while the audience tries an exercise.
            When filming a reflective product, use a black screen for video to remove the bright rectangle
            of a nearby desktop from the reflection. On OLED panels, large black areas can also lower display
            power compared with a bright slide. The processor, speakers and other components continue to use power.</p>

          <h2>Pure Black Screen or Dark Screen?</h2>
          <p>Choose <code>#000000</code> when you need zero red, green and blue in the source image.
            Choose <code>#1a1a1a</code> when you want a faint gray surface that remains visible in a dim room.
            That gray sets each channel to 26 out of 255. Switching between the two can reveal shadow detail
            that disappears into solid black.</p>
          <p>For a practical comparison, put a dark photograph beside the preview. Pick a shadow where you can
            still see texture. If it merges with black on one monitor but remains distinct on another, compare
            picture modes and input settings before adjusting the photo.</p>

          <h2>What a Black Screen Can Reveal</h2>
          <h3>Bright and stuck pixels</h3>
          <p>A colored pinprick that stays in exactly the same place as the background changes deserves a closer look.
            Run the <Link href="/tools/dead-pixel-test">dead pixel test</Link> and note which colors make the point disappear.
            A speck that changes position when you move your head may be on the glass.</p>
          <h3>Backlight bleed and IPS glow</h3>
          <p>Look at the corners from your usual chair, then move slightly left and right. A pale area that changes
            with your position is consistent with viewing-angle glow. Light concentrated along a fixed edge can
            indicate backlight bleed. Cameras often exaggerate both effects when exposure is automatic.</p>
          <h3>OLED black level and uniformity</h3>
          <p>Start with a <Link href="/black-screen-for-oled">black screen for OLED</Link>, then raise the color
            to a very dark gray. Pure black can hide banding because the pixels are off. Near-black fields make
            it easier to compare the left and right sides while the panel is emitting a little light.</p>

          <h2 id="test">A Simple Full Black Screen Testing Workflow</h2>
          <ol className="list-decimal space-y-4 pl-5 marker:text-zinc-500">
            <li><strong>Set a baseline.</strong> Use your normal brightness and viewing distance. Close curtains
              if a window is reflected in the display. Leave enough light to see the bezel and check the glass for dust.</li>
            <li><strong>Scan black in sections.</strong> Open full screen and look across the upper third from left
              to right. Repeat through the middle and bottom. Note the location of any bright dots or patches relative to the edges.</li>
            <li><strong>Change one variable at a time.</strong> Press the right arrow for white, then red, green
              and blue. Check each location again. Return to black with the left arrow and move your head to check for reflections.</li>
            <li><strong>Confirm in everyday content.</strong> Reopen a dark film scene and a light document.
              Check whether the mark is visible from your usual seat. If possible, repeat with another cable or input
              before deciding the display needs service.</li>
          </ol>
          <h2 id="results">How to Judge Black Screen Test Results</h2>
          <p>Use the pattern and location of a mark to choose the next check. A single frame in a dark room
            cannot establish whether a display is defective.</p>
          <div className="mt-5 overflow-x-auto rounded-xl border border-zinc-800">
            <table className="w-full text-left text-sm leading-6 [&_td]:p-3 [&_th]:p-3">
              <thead className="bg-zinc-900 text-white"><tr><th>What you see</th><th>Possible cause</th><th>Next check</th></tr></thead>
              <tbody>{observations.map(row => (
                <tr key={row[0]} className="border-t border-zinc-800 align-top">
                  {row.map(cell => <td key={cell}>{cell}</td>)}
                </tr>
              ))}</tbody>
            </table>
          </div>
          <p>If you document a problem for support, record the brightness setting, input and viewing distance.
            Take a photo from your usual position with exposure locked. A screenshot captures the source image
            and usually misses a physical defect in the panel.</p>

          <h2>LCD and OLED Black Screen Differences</h2>
          <p>LCD pixels control how much light passes through from a backlight. Even with a black image,
            a faint glow can remain. Local dimming can turn whole zones down when the frame is empty.
            To see how the display behaves with mixed content, compare the empty frame with a movie scene
            containing bright subtitles against a dark background.</p>
          <p>OLED controls light at individual pixels. A fully black frame can blend into the bezel in a dark room,
            while a small white caption stays bright. Room lighting, reflections and automatic picture adjustments
            can all change the apparent contrast. Use the same room and content when comparing two displays.</p>

          <h2>Download and Other Practical Uses</h2>
          <p>To create a black screen for videos, choose 16:9 and Full HD for a 1920 × 1080 project, or 4K for
            3840 × 2160. Import the still into your editor, place it between shots and drag its edge to set the
            pause length. Leave the audio track continuous if the narration should carry across the break.</p>
          <p>Use 9:16 for vertical clips, 1:1 for square posts and 4:3 for older presentation decks.
            The download button shows the final pixel dimensions before you save. PNG preserves exact color values.
            JPG is widely accepted by presentation software, while WebP is useful for web assets.
            For a reusable backdrop, download a <Link href="/black-background">black background 00000</Link> PNG
            or follow the <Link href="/video-call-black-background">video call background guide</Link>.</p>

          <h2>Blank Screen in Any Color</h2>
          <p>An all black page is simply a blank page with #000000 as its background. Choose white for a light field
            or dark gray to check shadows. For a custom shade, enter six hexadecimal digits in the HEX field.
            The preview updates as soon as the value is complete. Open the preview to inspect the color at full size.</p>
          <p>The arrow keys cycle through black, white, red, green, blue, yellow, gray, pink, orange and purple.
            To save the color currently on screen, click to exit and check the color name on the download button.
            Select black again before exporting a black image.</p>

          <h2>Minimal Black Screen Mode and Timer</h2>
          <p>Leave the exit timer off for an uninterrupted black field. For a short break, pick a duration before
            starting. The timer runs without a visible countdown and returns to the controls when time is up.
            Try ten seconds first so you know what the audience will see when the page returns.</p>
          <p>For a visible countdown or the current time, open the <Link href="/black-screen-clock">black screen clock and timer</Link>.
            Your system can still dim or sleep, and background tabs can delay browser timers.</p>

          <h2>Fake Off Screen</h2>
          <p>A fake off screen makes a working display look switched off while the computer continues to run.
            It can hide a busy desktop between takes or darken a spare monitor during a recording.
            Anyone can press Esc or click to bring the page back. Lock your device before walking away,
            especially if private messages or documents are open.</p>

          <h2 id="troubleshoot">Screen Went Black by Itself? Quick Checks</h2>
          <h3>Check the display and cables</h3>
          <p>Press Esc and try moving the pointer. If the screen stays dark, check the brightness, power indicator
            and selected input. Open the monitor’s own menu. If that appears, check the video cable at both ends
            and try a direct connection without a dock. A browser tool needs a working video signal.</p>
          <h3>Windows</h3>
          <p>Press <kbd>Windows + Ctrl + Shift + B</kbd> to reset the graphics driver. You may hear a beep
            or see the display flicker. If the problem began after disconnecting a projector, check the active
            display mode with Windows + P. See <a href="https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows">Microsoft’s blank screen guide</a> for more checks.</p>
          <h3>Mac</h3>
          <p>Connect power and check the brightness. Disconnect unnecessary accessories and try the built-in display
            if available. If the Mac is completely unresponsive, a forced shutdown can lose unsaved work.
            As a last resort, hold the power button for about ten seconds, release it and press it normally.
            Follow <a href="https://support.apple.com/en-us/102623">Apple’s startup checks</a> if the display stays blank.</p>
        </article>
        <FaqSection items={faq} heading="Black Screen FAQ" />
      </main>
      <SiteFooter />
    </>
  );
}
