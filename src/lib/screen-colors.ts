export const colors = [
  ["Black", "#000000"], ["White", "#ffffff"], ["Red", "#ff0000"],
  ["Green", "#00ff00"], ["Blue", "#0000ff"], ["Yellow", "#ffff00"],
  ["Gray", "#808080"], ["Pink", "#ffc0cb"], ["Orange", "#ffa500"],
  ["Purple", "#800080"],
] as const;

export const screenPages = [
  ["red-screen", "Red Screen", "#ff0000", "Check the red subpixels", "Open the red field and look along a row of pixels at a time. A black dot on red that disappears on green and blue can point to a weak red subpixel. Compare the same spot on white, where it may look cyan."],
  ["green-screen", "Green Screen", "#00ff00", "Set up a chroma key background", "Place a small object in front of the display and leave a gap to reduce green spill. Use the green PNG as a reference in your editor. If you see horizontal bands on camera, adjust the shutter speed before changing the color."],
  ["blue-screen", "Blue Screen", "#0000ff", "Check the blue channel", "Compare a blue field with white if you notice yellow specks on light pages. A dark point on blue that turns yellow on white is worth checking on another input. This is a solid color tool for a working display."],
  ["yellow-screen", "Yellow Screen", "#ffff00", "Compare red and green output", "Yellow combines the red and green channels at full strength. A red spot can indicate missing green, while a green spot can indicate missing red. Open each primary color separately to check your observation."],
  ["gray-screen", "Gray Screen", "#808080", "Check midtone uniformity", "Scan the panel from the center for vertical bands or tinted patches. Compare this middle gray with #1a1a1a for shadows and #eeeeee for highlights. Keep the monitor brightness and your viewing position steady."],
  ["pink-screen", "Pink Screen", "#ffc0cb", "Create a soft pink fill light", "Place the screen beside a product, just outside the camera frame. Start at low brightness and move it closer for a stronger reflection. Compare with a white screen while keeping camera white balance fixed."],
  ["orange-screen", "Orange Screen", "#ffa500", "Add warm light to a photo", "Use orange as a side light to give a subject a warm edge. Angle glossy objects until the screen reflection falls outside the lens. Try a smaller preview first and switch to full screen to soften the shadow."],
  ["purple-screen", "Purple Screen", "#800080", "Build a purple backdrop", "Use the solid field behind a silhouette or download a vertical background for a title card. This purple uses equal amounts of red and blue. Try #a855f7 in the HEX field if you need a lighter violet."],
  ["black-screen-for-oled", "Black Screen for OLED", "#000000", "Compare black with near-black", "Start at your normal viewing brightness. Compare pure black with #0d0d0d and #1a1a1a in a dim room. On OLED, black pixels can switch off. Subtle stripes may appear only in the first few visible gray levels. Check whether they also show up in a dark movie scene."],
  ["blank-black-screen", "Blank Black Screen", "#000000", "Hide a second desktop", "Move this window to an extended display before opening the blank view. Set a timer if you want the desktop to reappear after a break. Mirroring sends the same image to both displays. Use your system lock when leaving the computer unattended."],
] as const;
