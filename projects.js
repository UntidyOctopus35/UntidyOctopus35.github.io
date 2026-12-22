/*
  PROJECTS: everything on the page comes from this list.

  To add a project, copy one block, change the text, and commit. Fields:

    id      short name with no spaces (used in the page address, e.g. #fly-horizon)
    title   the big heading
    year    shown as a small label
    blurb   one or two sentences
    tags    small labels under the blurb
    color   row colour: "persian", "grass", "cyan", "fuchsia", "majorelle",
            "berry" or "seagrass"
    kind    small label on the row when there is no live demo ("App", "Poster"...)

  To show something LIVE inside the card, add:

    embed   the address to put in the frame. Either a folder in this
            repository ("fly-horizon/") or a full https address
            (a Hugging Face Space, a Figma prototype, a YouTube
            "embed" link, a published Claude artifact...).
            Some sites refuse to be framed; if the frame stays blank,
            that site blocks embedding.
    poster  picture shown before the visitor presses play
    ratio   shape of the frame, width / height (default "16 / 9")

  For a project with no live demo, leave "embed" out and give:

    image      a picture or icon
    pixelated  true keeps pixel art crisp

  Optional for both kinds:

    links   [{ label: "Code", href: "https://..." }]
    caseStudy  a page on this site with the full story, for example "pixel/"
*/
window.PROJECTS = [
  {
    id: "fly-horizon",
    title: "Fly Horizon",
    year: "2026",
    blurb:
      "An airline seatback entertainment screen, taken from a 12-screen Figma file and rebuilt as a website that plays itself: a ghost finger taps through movies, music, the flight map and food while the sky outside the window changes mood.",
    tags: ["Figma to code", "GSAP", "three.js", "Built with Claude Code"],
    color: "persian",
    embed: "fly-horizon/?v=2",
    caseStudy: "fly-horizon-case/",
    poster: "assets/img/fly-horizon.jpg",
    ratio: "16 / 10",
  },
  {
    id: "clearday",
    title: "Clearday",
    year: "2026",
    blurb:
      "A calm to-do list for Windows. Quick add in plain words, repeating tasks and reminders, and your tasks stay on your own computer. No points, no streaks. Have a go with some made-up tasks. Nothing you do here is saved.",
    tags: ["Desktop app", "Tauri", "React", "SQLite"],
    color: "grass",
    kind: "Desktop app",
    embed: "clearday-demo/?v=4",
    caseStudy: "clearday/",
    poster: "assets/img/clearday/demo-poster.webp",
    ratio: "16 / 10",
  },
  {
    id: "pixel",
    title: "Pixel",
    year: "2026",
    blurb:
      "A pixel-art cat who lives on your Windows desktop and shows how hard the PC is working: he naps when the processor is busy and pants, holding up a sign, when the graphics card is overloaded. He can’t move into your browser, but he’ll show you every pose.",
    tags: ["Desktop pet", "Tauri", "Pixel art", "TypeScript"],
    color: "cyan",
    kind: "Desktop pet",
    embed: "pixel-demo/?v=3",
    caseStudy: "pixel/",
    poster: "assets/img/pixel/demo-poster.webp",
    ratio: "16 / 10",
  },
  {
    id: "claude-toolbox",
    title: "Claude Toolbox",
    year: "2026",
    blurb:
      "Flashcards for every plugin and skill I use with Claude Code, in plain words. Flip a card to learn what it does, drag cards into a project to plan it, or study them in short rounds. Your projects and notes stay in your own browser.",
    tags: ["Figma to code", "React", "Learning tool", "Built with Claude Code"],
    color: "majorelle",
    embed: "claude-toolbox/?v=1",
    poster: "assets/img/claude-toolbox.webp",
    ratio: "16 / 10",
  },
];
