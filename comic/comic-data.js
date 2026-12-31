// Irina's backstory comic: reader data. Edit this file only.
//
// settings
//   autoTurn   true: pages turn by themselves (the Pause button switches this off and on)
//   intro      seconds before the controls appear over the cover
//   card       seconds a chapter title card stays up
//   vibrate    light tick on page turns (phones that support it; the reader can switch it off)
//   fade       music crossfade length in seconds
//
// cover: the first screen. img is the cover picture (portrait 2:3).
//   showTitle true draws the title over it; false when the art has its own title.
//
// tracks: one track per chapter. Each starts when its chapter's first page comes up, loops for as long
//   as the reader stays in that chapter, and crossfades into the next chapter's track.
//   file: an mp3 in music/, e.g. "music/moscow-night.mp3". Leave file empty ("") for silence.
//
// pages: one entry per page.
//   img     the whole lettered page
//   read    seconds before the page turns by itself (worked out from the panels and words; change freely)
//   panels  in reading order: img = the panel shown full screen when tapped,
//           box = where it sits on the page [left, top, width, height] in % of the page,
//           wide = true shows it sideways on an upright phone (turn the phone to read it),
//           video = optional mp4 clip to play instead of the still (muted, looping), e.g. "clips/p03-2.mp4",
//           overlay = optional transparent png with that panel's lettering, laid over the clip

window.COMIC = {
  title: "Irina",
  subtitle: "The Dawn of the Granny",
  cover: { img: "img/cover.jpg", showTitle: false },
  settings: { autoTurn: true, intro: 1.5, fade: 2, card: 2.5, vibrate: true },
  // chapters: title cards between chapters, the chapter menu and the progress bar. thumb is optional.
  chapters: [
    { title: "Chapter One", name: "Moscow", from: 1, thumb: "img/thumb01.jpg" },
    { title: "Chapter Two", name: "Retirement Plan", from: 5, thumb: "img/thumb05.jpg" },
    { title: "Chapter Three", name: "A Quiet Life", from: 10, thumb: "img/thumb10.jpg" },
    { title: "Chapter Four", name: "Thirty-Two Years On", from: 17, thumb: "" },
    { title: "Chapter Five", name: "The Hunt", from: 20, thumb: "" },
    { title: "Chapter Six", name: "Harrods", from: 31, thumb: "" },
  ],
  totalPages: 31,
  tracks: [  // one per chapter, see granny-comic/suno-prompts.txt; put each mp3 in music/ and fill in file
    { from: "1", file: "music/ch1.mp3" },   // Chapter One: Moscow
    { from: "5", file: "music/ch2.mp3" },   // Chapter Two: Retirement Plan
    { from: "10", file: "music/ch3.mp3" },  // Chapter Three: A Quiet Life
    { from: "17", file: "music/ch4.mp3" },  // Chapter Four: Thirty-Two Years On
    { from: "20", file: "music/ch5.mp3" },  // Chapter Five: The Hunt
    { from: "31", file: "music/ch6.mp3" },  // Chapter Six: Harrods
  ],
  // sound effects: empty = the built-in sound made in code (soft paper swish, soft click). To use your own,
  //   put the file in sfx/ and fill in the name, e.g. "sfx/page-turn.mp3".
  //   pageTurn: page turning   tap: a tap on the page or a button   open/close: a picture opening full screen and closing
  sfx: { pageTurn: "", tap: "", open: "", close: "", volume: 0.8 },
  pages: [
    { img: "img/page01.jpg", read: 41, panels: [  // page 1
        { img: "img/p01-1.jpg", box: [2.197, 1.465, 95.605, 39.355], wide: true, video: "", overlay: "" },
        { img: "img/p01-2.jpg", box: [2.197, 41.667, 31.006, 56.868], wide: false, video: "", overlay: "" },
        { img: "img/p01-3.jpg", box: [34.473, 41.667, 31.006, 56.868], wide: false, video: "", overlay: "" },
        { img: "img/p01-4.jpg", box: [66.748, 41.667, 31.055, 56.868], wide: false, video: "", overlay: "" },
    ]},
    { img: "img/page02.jpg", read: 42, panels: [  // page 2
        { img: "img/p02-1.jpg", box: [2.197, 1.465, 95.605, 14.355], wide: true, video: "", overlay: "" },
        { img: "img/p02-2.jpg", box: [2.197, 16.667, 58.057, 41.764], wide: false, video: "", overlay: "" },
        { img: "img/p02-3.jpg", box: [61.523, 16.667, 36.279, 41.764], wide: false, video: "", overlay: "" },
        { img: "img/p02-4.jpg", box: [2.197, 59.277, 47.412, 39.258], wide: false, video: "", overlay: "" },
        { img: "img/p02-5.jpg", box: [50.879, 59.277, 46.924, 39.258], wide: false, video: "", overlay: "" },
    ]},
    { img: "img/page03.jpg", read: 30, panels: [  // page 3
        { img: "img/p03-1.jpg", box: [2.197, 1.465, 47.168, 28.841], wide: false, video: "", overlay: "" },
        { img: "img/p03-2.jpg", box: [50.635, 1.465, 47.168, 28.841], wide: false, video: "", overlay: "" },
        { img: "img/p03-3.jpg", box: [2.197, 31.152, 95.605, 32.096], wide: true, video: "", overlay: "" },
        { img: "img/p03-4.jpg", box: [2.197, 64.095, 95.605, 34.44], wide: true, video: "", overlay: "" },
    ]},
    { img: "img/page04.jpg", read: 49, panels: [  // page 4
        { img: "img/p04-1.jpg", box: [2.197, 1.465, 95.605, 17.773], wide: true, video: "", overlay: "" },
        { img: "img/p04-2.jpg", box: [2.197, 20.085, 95.605, 28.841], wide: true, video: "", overlay: "" },
        { img: "img/p04-3.jpg", box: [2.197, 49.772, 47.168, 18.424], wide: true, video: "", overlay: "" },
        { img: "img/p04-4.jpg", box: [50.635, 49.772, 47.168, 18.424], wide: true, video: "", overlay: "" },
        { img: "img/p04-5.jpg", box: [2.197, 69.043, 95.605, 29.492], wide: true, video: "", overlay: "" },
    ]},
    { img: "img/page05.jpg", read: 42, panels: [  // page 5
        { img: "img/p05-1.jpg", box: [2.197, 1.465, 95.605, 17.773], wide: true, video: "", overlay: "" },
        { img: "img/p05-2.jpg", box: [2.197, 20.085, 95.605, 26.237], wide: true, video: "", overlay: "" },
        { img: "img/p05-3.jpg", box: [2.197, 47.168, 47.168, 31.445], wide: false, video: "", overlay: "" },
        { img: "img/p05-4.jpg", box: [50.635, 47.168, 47.168, 31.445], wide: false, video: "", overlay: "" },
        { img: "img/p05-5.jpg", box: [2.197, 79.46, 95.605, 19.076], wide: true, video: "", overlay: "" },
    ]},
    { img: "img/page06.jpg", read: 43, panels: [  // page 6
        { img: "img/p06-1.jpg", box: [2.197, 1.465, 95.605, 21.029], wide: true, video: "", overlay: "" },
        { img: "img/p06-2.jpg", box: [2.197, 23.34, 47.168, 31.445], wide: false, video: "", overlay: "" },
        { img: "img/p06-3.jpg", box: [50.635, 23.34, 47.168, 31.445], wide: false, video: "", overlay: "" },
        { img: "img/p06-4.jpg", box: [2.197, 55.632, 95.605, 21.029], wide: true, video: "", overlay: "" },
        { img: "img/p06-5.jpg", box: [2.197, 77.507, 95.605, 21.061], wide: true, video: "", overlay: "" },
    ]},
    { img: "img/page07.jpg", read: 31, panels: [  // page 7
        { img: "img/p07-1.jpg", box: [2.197, 1.465, 95.605, 32.096], wide: true, video: "", overlay: "" },
        { img: "img/p07-2.jpg", box: [2.197, 34.408, 47.168, 30.143], wide: false, video: "", overlay: "" },
        { img: "img/p07-3.jpg", box: [50.635, 34.408, 47.168, 30.143], wide: false, video: "", overlay: "" },
        { img: "img/p07-4.jpg", box: [2.197, 65.397, 95.605, 33.138], wide: true, video: "", overlay: "" },
    ]},
    { img: "img/page08.jpg", read: 68, panels: [  // page 8
        { img: "img/p08-1.jpg", box: [2.197, 1.465, 95.605, 63.737], wide: false, video: "", overlay: "" },
        { img: "img/p08-2.jpg", box: [2.197, 66.048, 47.168, 32.487], wide: false, video: "", overlay: "" },
        { img: "img/p08-3.jpg", box: [50.635, 66.048, 47.168, 32.487], wide: false, video: "", overlay: "" },
    ]},
    { img: "img/page09.jpg", read: 48, panels: [  // page 9
        { img: "img/p09-1.jpg", box: [2.197, 1.465, 95.605, 26.237], wide: true, video: "", overlay: "" },
        { img: "img/p09-2.jpg", box: [2.197, 28.548, 47.168, 22.982], wide: true, video: "", overlay: "" },
        { img: "img/p09-3.jpg", box: [2.197, 52.376, 47.168, 7.617], wide: true, video: "", overlay: "" },
        { img: "img/p09-4.jpg", box: [50.635, 28.548, 47.168, 31.445], wide: false, video: "", overlay: "" },
        { img: "img/p09-5.jpg", box: [2.197, 60.84, 62.793, 37.695], wide: false, video: "", overlay: "" },
        { img: "img/p09-6.jpg", box: [66.26, 60.84, 31.543, 37.695], wide: false, video: "", overlay: "" },
    ]},
    { img: "img/page10.jpg", read: 58, panels: [  // page 10
        { img: "img/p10-1.jpg", box: [2.197, 1.465, 95.605, 26.237], wide: true, video: "", overlay: "" },
        { img: "img/p10-2.jpg", box: [2.197, 28.548, 47.168, 34.57], wide: false, video: "", overlay: "" },
        { img: "img/p10-3.jpg", box: [50.635, 28.548, 47.168, 34.57], wide: false, video: "", overlay: "" },
        { img: "img/p10-4.jpg", box: [2.197, 63.965, 47.168, 34.57], wide: false, video: "", overlay: "" },
        { img: "img/p10-5.jpg", box: [50.635, 63.965, 47.168, 34.57], wide: false, video: "", overlay: "" },
    ]},
    { img: "img/page11.jpg", read: 37, panels: [  // page 11
        { img: "img/p11-1.jpg", box: [2.197, 1.465, 95.605, 34.049], wide: true, video: "", overlay: "" },
        { img: "img/p11-2.jpg", box: [2.197, 36.361, 47.168, 24.674], wide: false, video: "", overlay: "" },
        { img: "img/p11-3.jpg", box: [50.635, 36.361, 47.168, 24.674], wide: false, video: "", overlay: "" },
        { img: "img/p11-4.jpg", box: [2.197, 61.882, 95.605, 36.654], wide: true, video: "", overlay: "" },
    ]},
    { img: "img/page12.jpg", read: 72, panels: [  // page 12
        { img: "img/p12-1.jpg", box: [2.197, 1.465, 47.168, 37.695], wide: false, video: "", overlay: "" },
        { img: "img/p12-2.jpg", box: [50.635, 1.465, 47.168, 9.961], wide: true, video: "", overlay: "" },
        { img: "img/p12-3.jpg", box: [50.635, 12.272, 47.168, 9.961], wide: true, video: "", overlay: "" },
        { img: "img/p12-4.jpg", box: [50.635, 23.079, 47.168, 16.081], wide: true, video: "", overlay: "" },
        { img: "img/p12-5.jpg", box: [2.197, 40.007, 47.168, 28.841], wide: false, video: "", overlay: "" },
        { img: "img/p12-6.jpg", box: [50.635, 40.007, 47.168, 28.841], wide: false, video: "", overlay: "" },
        { img: "img/p12-7.jpg", box: [2.197, 69.694, 47.168, 28.841], wide: false, video: "", overlay: "" },
        { img: "img/p12-8.jpg", box: [50.635, 69.694, 47.168, 28.841], wide: false, video: "", overlay: "" },
    ]},
  ]
};

// added by the game (tools/sync-comic.py): the blank last page, "To be continued..." (Roy 31 Dec)
window.COMIC.pages.push({ img: "img/end.jpg", read: 8, panels: [] });
// added by the game: the chapters as the game uses them (granny-comic/data.js), their music, and the chapter menu text
window.COMIC.chapters = [{"title": "Chapter One", "name": "Moscow", "from": 1, "unlock": "free", "thumb": "img/thumb01.jpg"}, {"title": "Chapter Two", "name": "Retirement Plan", "from": 5, "unlock": "free", "thumb": "img/thumb05.jpg"}, {"title": "Chapter Three", "name": "A Quiet Life", "from": 10, "unlock": "free", "thumb": "img/thumb10.jpg"}, {"title": "Chapter Four", "name": "Thirty-Two Years On", "from": 17, "unlock": "free", "thumb": ""}, {"title": "Chapter Five", "name": "Riverside", "from": 20, "unlock": "riverside", "thumb": "", "level": "the Riverside", "boss": "Sergei", "line": "You want my side of it, babushka? Get past me on the Riverside first."}, {"title": "Chapter Six", "name": "The Tube", "from": 21, "unlock": "tube", "thumb": "", "level": "The Tube", "boss": "Blind Pete", "line": "Can’t see you, but I can hear you coming. Beat me down the Tube, then we’ll talk."}, {"title": "Chapter Seven", "name": "King's Cross", "from": 22, "unlock": "kingscross", "thumb": "", "level": "King’s Cross", "boss": "Skinny Tom", "line": "Clear King’s Cross first. Then I might tell you. Might."}, {"title": "Chapter Eight", "name": "Countryside", "from": 23, "unlock": "countryside", "thumb": "", "level": "the Countryside", "boss": "Jimmy Le’ Dimwuit", "line": "Oi! You no read this before you beat Jimmy in Countryside. Is rule."}, {"title": "Chapter Nine", "name": "Stonehenge", "from": 25, "unlock": "stonehenge", "thumb": "", "level": "Stonehenge", "boss": "Lubatiov", "line": "Stonehenge first, Irina. Then you may read how it ends for you."}, {"title": "Chapter Ten", "name": "MI6", "from": 28, "unlock": "mi6", "thumb": "", "level": "MI6", "boss": "The MI6 boss", "line": "Classified. Clear MI6 and you’ll have the clearance."}];
window.COMIC.tracks = [{"from": "1", "file": "music/ch1.mp3"}, {"from": "5", "file": "music/ch2.mp3"}, {"from": "10", "file": "music/ch3.mp3"}, {"from": "17", "file": "music/ch4.mp3"}, {"from": "20", "file": ""}, {"from": "21", "file": ""}, {"from": "22", "file": ""}, {"from": "23", "file": ""}, {"from": "25", "file": ""}, {"from": "28", "file": ""}];
window.COMIC.totalPages = 31;
window.COMIC.game = { real: 12, about: "This is Irina’s story in comic form. The first four chapters are free and tell her life before the game: Moscow, her escape and the quiet years in England. After that there is one chapter for each level, telling the fight from Irina’s side, and it unlocks when you finish that level. Locked chapters are greyed out. Tap one to see who stands in your way." };
