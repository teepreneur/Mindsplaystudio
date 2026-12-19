// The console's game library manifest.
// The launcher reads this list to draw the home screen. On the real console each entry also
// carries the Android package to start (the names below are placeholders until the Android builds exist); in this browser prototype "web" opens the browser build.
// To add a game: add an entry here and drop a 16:9 cover (800x450 JPEG) into art/.
window.MP_GAMES = [
  { id: "xed", title: "Xed", subject: "Maths", kind: "Adventure", ages: [6, 12], skills: 288,
    line: "A maths adventure across six worlds. Every quest is real maths, and every question is read aloud.",
    android: "com.mindsplay.xed", web: "https://mindsplaystudiogh.com/play.html" },
  { id: "graned", title: "GranED Prix", subject: "Maths", kind: "Kart racer", ages: [6, 14], skills: 11, players: 2,
    line: "A kart racer where knowledge is speed. Steer into the right lane at each Answer Gate to earn a boost.",
    android: "com.mindsplay.graned", web: "https://mindsplaystudiogh.com/graned-play.html" },
  { id: "inkbound", title: "Inkbound", subject: "English", kind: "Storybook adventure", ages: [7, 11], skills: 4,
    line: "Catch golden words and write them onto the world: freeze a river to cross it, or grow a seed into a bridge.",
    android: "com.mindsplay.inkbound", web: "https://mindsplaystudiogh.com/inkbound-play.html" },
  { id: "lamplight", title: "Lamplight", subject: "Bible stories", kind: "Open-world adventure", ages: [6, 12], skills: 15,
    line: "Step into fifteen Bible stories with Lumi, a little lamp. Earn a sticker and a memory verse at the end of each.",
    android: "com.mindsplay.lamplight", web: "https://mindsplaystudiogh.com/lamplight-play.html" },
  { id: "sworld", title: "Sworld", subject: "Science", kind: "Action roguelike", ages: [11, 16], skills: 15,
    line: "Science is the combat system. Coat your blade in alkali to neutralise acid slimes.",
    android: "com.mindsplay.sworld", web: "https://mindsplaystudiogh.com/sworld-play.html" },
  { id: "brightside", title: "Brightside", subject: "Engineering", kind: "Open world", ages: [13, 17], skills: 8,
    line: "Three friends fix a riverside town the way engineers do. Design a bridge, power the lights, bring water to a garden.",
    android: "com.mindsplay.brightside", web: "https://mindsplaystudiogh.com/brightside-play.html" },
];
