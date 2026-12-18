/**
 * The site's own words, in both languages.
 *
 * The archive is a Chinese collection — the bundles are filed under their
 * Chinese titles — but the site is read by people who do not read Chinese.
 * So the site speaks two languages: the English locale shows the original
 * English title of each game, with the Chinese name underneath it, and the
 * Chinese locale shows the Chinese name, with the English one underneath.
 *
 * Everything the site says to a reader lives here, so that a page never has
 * to decide for itself which language it is in. The generated game pages
 * carry their own prose — see `scripts/generate-dos-games.py` — and pick
 * the language from the same locale.
 */

/** The copy for one language. */
export type SiteCopy = {
  /** The name of the language, for the switcher. */
  localeName: string;
  common: {
    games: string;
    archive: string;
    categories: string;
    year: string;
    entryPoint: string;
    files: string;
    size: string;
    all: string;
    clear: string;
    searchPlaceholder: string;
    searchLabel: string;
    readThePage: string;
    download: string;
    noticeTitle: string;
    noticeText: string;
    contactTitle: string;
    contactText: string;
    contactEmail: string;
    comments: string;
    commentsText: string;
    englishTitle: string;
    englishTitleKnown: string;
    englishTitleBundle: string;
    englishTitlePublished: string;
    englishTitleWiki: string;
  };
  home: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: (games: string) => string;
    ctaCatalogue: string;
    ctaPlayed: string;
    categoriesTitle: string;
    categoriesIntro: string;
    crtCaption: string;
    stepsTitle: string;
    steps: {mark: string; title: string; body: string}[];
    universeBefore: string;
    universeLink: string;
    universeAfter: string;
  };
  catalogue: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: (games: string) => string;
    tallyOne: string;
    tallyMany: string;
    tallyCategories: (count: number) => string;
    empty: string;
  };
  /** The software section's catalogue — the same shape, plus a link back to the games. */
  softwareCatalogue: SiteCopy['catalogue'] & {toGames: string};
  game: {
    download: string;
    wholeCatalogue: string;
    playedThrough: string;
    atAGlance: (name: string) => string;
    seeAlso: string;
    /** The heading over a game's "more like this" links. */
    related: string;
    noticeTitle: string;
    noticeText: string;
    originalTitle: string;
    wikipedia: string;
    readOnWikipedia: string;
    developer: string;
    published: string;
    type: string;
    platform: string;
    entryPoint: string;
    bundle: string;
    crtCaption: string;
    commentsPrompt: string;
    /** The A-DOS panel and the header button on every game page. */
    ados: {
      headerButton: string;
      kicker: string;
      title: (name: string) => string;
      text: string;
      button: string;
    };
    /** The "support the archive" card near the foot of every game page. */
    support: {
      kicker: string;
      text: string;
      button: string;
    };
  };
  /**
   * What a program's page says differently from a game's: the rest of
   * `game` is shared. DosGamePage lays this over `game` when the page is in
   * the software section.
   */
  softwarePage: Partial<Omit<SiteCopy['game'], 'ados' | 'support'>> & {
    ados: Partial<SiteCopy['game']['ados']>;
  };
  played: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: string;
    intro: (count: number) => string;
    group: string;
    commentsText: string;
  };
  about: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: (games: string, gigabytes: string) => string;
    /**
     * A section of the About page. `links` is optional: the Resources
     * section carries a list of outbound links under its paragraphs.
     */
    sections: {
      title: string;
      paragraphs: string[];
      links?: {name: string; href: string; note: string}[];
    }[];
    compare: {
      title: string;
      intro: string;
      dosbox: {kind: string; points: string[]; apk: string; atlas: string};
      ados: {kind: string; points: string[]; href: string; cta: string; note: string};
    };
  };
  /**
   * The /contact page. The ways to reach a person about the site — a channel
   * per card, plus the takedown line (the same notice the rest of the site
   * carries).
   */
  contact: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: string;
    channels: {label: string; value: string; href: string; note: string}[];
  };
  /**
   * The /playground page: the two-player comparison (reusing
   * `about.compare`), a full walkthrough of WhereQ-DOSBox, and the Chinese
   * DOS collections the bundles themselves are gathered from.
   */
  playground: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: string;
    runTitle: string;
    walkTitle: string;
    walkIntro: string;
    /** The walkthrough's own notes: what the current release changed. */
    walkNotes: {title: string; body: string}[];
    /**
     * The walkthrough's frames. A frame may carry the heading of the block
     * it opens: the route on the current build first, then the same route
     * in the builds before it.
     */
    walk: {img: string; caption: string; portrait?: boolean; heading?: string}[];
  };
  /**
   * The /whats-new page: the site's own history, newest first.
   *
   * Every entry is a change a reader can see, with the day it landed. The
   * dates are written out rather than generated, because the version control
   * is not always there when the site is built — a shallow checkout, or a
   * build from an archive with no repository at all.
   */
  whatsNew: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: string;
    entries: {
      /** The day, as the machine writes it: 2026-12-09. */
      date: string;
      /** The same day, as a reader reads it. */
      dateLabel: string;
      title: string;
      body: string;
      link?: {label: string; href: string};
    }[];
    footerTitle: string;
    footerText: string;
  };
  /**
   * The /resources/ stub. That page became the playground, so this route
   * only sends anyone still holding the old address to the new one.
   */
  moved: {
    title: string;
    eyebrow: string;
    heading: string;
    body: string;
    cta: string;
  };
  /** The /support page. The platforms themselves are in `data/support.ts`. */
  support: {
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    lead: string;
    waysTitle: string;
    platformNotes: Record<'afdian' | 'buymeacoffee' | 'kofi' | 'github', string>;
    open: string;
    whyTitle: string;
    why: string[];
    otherTitle: string;
    other: string[];
  };
  notFound: {
    eyebrow: string;
    command: string;
    badCommand: string;
    heading: string;
    body: string;
    ctaHome: string;
    ctaCatalogue: string;
  };
};

/**
 * The English copy.
 */
const en: SiteCopy = {
  localeName: 'English',
  common: {
    games: 'Games',
    archive: 'Archive',
    categories: 'Categories',
    year: 'Year',
    entryPoint: 'Entry point',
    files: 'Files',
    size: 'Size',
    all: 'All',
    clear: 'Clear',
    searchPlaceholder: 'Search by name, pinyin or entry point…',
    searchLabel: 'Search the games',
    readThePage: 'Read the page',
    download: 'Download',
    noticeTitle: 'About these downloads',
    noticeText:
      'The archives linked from this site are published for study, communication and preservation only. They are the work of their authors and publishers, who hold the rights in them; publishing one here claims none of those rights and waives none of them. If you believe a download here breaks a licence, a copyright or any other right, tell us and we will take it down.',
    contactTitle: 'Found a problem?',
    contactText:
      'A download that 404s, a name that is wrong, a game that starts and then falls over — say so, and it will be looked at.',
    contactEmail: 'whereq@gmail.com',
    comments: 'Comments',
    commentsText:
      'A download that 404s, a name that is wrong, a game that starts and then falls over — say so here. The comments on a game’s own page are where the route in belongs.',
    englishTitle: 'Original title',
    englishTitleKnown:
      'The original title of this game. The bundle itself carries only the Chinese name.',
    englishTitleBundle:
      'The original title of this game, read out of the bundle’s own strings.',
    englishTitlePublished:
      'The original title of this game, as the archive’s own index records it.',
    englishTitleWiki:
      'The original title of this game, as the CN DOS Games Wiki records it.',
  },
  home: {
    title: 'The DOS games archive',
    description:
      'Every DOS game in the archive, with the facts read out of the bundle: the download, the setup it needs in WhereQ-DOSBox, and what is known about how to play it.',
    eyebrow: 'The DOS games archive',
    heading: 'Every game, with the facts read out of the bundle',
    lead: (games) =>
      `PC Legends holds ${games} DOS games. Each one has a page: the file list, the dates, the entry point and the checksum, read out of the bundle itself — then the download, and the setup that bundle’s own shape implies. Nothing here is written from memory.`,
    ctaCatalogue: 'Open the catalogue',
    ctaPlayed: 'Played through',
    categoriesTitle: 'The categories',
    categoriesIntro:
      'The category of a game comes from the manifest of the project the bundles were mirrored from — its own primary classification, not a guess. Where the same project publishes a description that names another genre, the game is listed under that one too: the manifest decides the first category, a description may add a second, and never takes one away.',
    crtCaption: 'FIG. 1 — Every fact on a game page is read from its bundle, like this.',
    stepsTitle: 'How a page is put together',
    steps: [
      {
        mark: '01',
        title: 'Read from the bundle',
        body: 'The file list, the file dates, the strings inside the entry point and the SHA-256 of the archive. The facts are the bundle’s, not a description of it.',
      },
      {
        mark: '02',
        title: 'Download the original',
        body: 'The link on a page goes to the archive the page was generated from. The file the reader downloads is the file the page describes, and the checksum on the page is the archive’s own.',
      },
      {
        mark: '03',
        title: 'Set it up in WhereQ-DOSBox',
        body: 'The entry point is named, and what to press is written down. A setup that has not been played through says so plainly — and if you get it running where the page could not, write to whereq@gmail.com and say so.',
      },
    ],
    universeBefore: 'PC Legends is part of the WhereQ Universe. The blog, the WhereQ Atlas and the rest of the documentation live at',
    universeLink: 'whereq.github.io',
    universeAfter: '.',
  },
  catalogue: {
    title: 'DOS Games',
    description:
      'Every DOS game in the archive: the facts read out of the bundle itself, the download, and the setup each one needs in WhereQ-DOSBox.',
    eyebrow: 'The DOS game archive',
    heading: 'Every DOS game in the archive',
    lead: (games) =>
      `The archive holds ${games} DOS games. Every one of them has a page here: the facts read out of the bundle itself, the download, and the setup its shape implies. The games are sorted into categories below — a game can be in more than one, and the ones that have been played through on an emulator sit on the played-through shelf with a drawn card mark.`,
    tallyOne: 'game',
    tallyMany: 'games',
    tallyCategories: (count) => ` in ${count} categor${count === 1 ? 'y' : 'ies'}`,
    empty: 'Nothing matches that. Try a shorter word, or clear the categories.',
  },
  softwareCatalogue: {
    title: 'DOS Software',
    description:
      'The tools, editors, finance programs, graphics and music software that run on DOS — every one with a page, the download, and what the archive says about it.',
    eyebrow: 'The DOS software shelf',
    heading: 'Everything else that runs on DOS',
    lead: (programs) =>
      `Not every DOS program was a game. The shelf holds ${programs} programs from four of the Internet Archive’s MS-DOS libraries — shareware, applications, text editors and the programs filed among its games: the disk tools, editors, compilers, checkbooks, paint programs, terminals and music trackers of the era. Every one has a page: the files inside, the year they were built, the command it starts with, and a download straight from the archive. A-DOS and WhereQ-DOSBox run them the same way they run the games.`,
    tallyOne: 'program',
    tallyMany: 'programs',
    tallyCategories: (count) => ` in ${count} categor${count === 1 ? 'y' : 'ies'}`,
    empty: 'Nothing matches that. Try a shorter word, or clear the categories.',
    toGames: 'Looking for games? They are in the games catalogue.',
  },
  game: {
    download: 'Download the bundle',
    wholeCatalogue: 'The whole catalogue',
    playedThrough: 'Played through',
    atAGlance: (name) => `${name} at a glance`,
    seeAlso: 'See also',
    related: 'More like this',
    noticeTitle: 'About this download',
    noticeText:
      'The archive on this page is published for study, communication and preservation only. It is the work of its authors and publishers, who hold the rights in it; publishing it here claims none of those rights and waives none of them. If you believe this download breaks a licence, a copyright or any other right, tell us and we will take it down.',
    originalTitle: 'Original title',
    wikipedia: 'Wikipedia',
    readOnWikipedia: 'Read more on Wikipedia',
    developer: 'Developer',
    published: 'Published',
    type: 'Type',
    platform: 'Platform',
    entryPoint: 'Entry point',
    bundle: 'Bundle',
    crtCaption: 'FIG. 1 — The route in, as the bundle’s shape implies it.',
    commentsPrompt:
      'Got this one running where the page could not? Say what you did — the next reader will thank you. The comments sign in with GitHub, and what you write is public.',
    ados: {
      headerButton: 'Play it on Android',
      kicker: 'Play it on a phone',
      title: (name) => `${name} on Android`,
      text: 'A-DOS runs DOS bundles like this one on an Android phone or tablet: download the zip, import it, press Play. Game Mode lays a gamepad over the screen, every button can be taught the keys a game reads, and a save state freezes the whole machine. One purchase on Google Play, and every later update is included.',
      button: 'Get A-DOS on Google Play',
    },
    support: {
      kicker: 'Support the archive',
      text: 'PC Legends is free, with no account and nothing held back. If this page saved you an evening of fiddling, a coffee keeps the next one coming.',
      button: '☕ Support the archive',
    },
  },
  softwarePage: {
    crtCaption: 'FIG. 1 — The way in, as the bundle’s shape implies it.',
    ados: {
      headerButton: 'Run it on Android',
      kicker: 'Run it on a phone',
      text: 'A-DOS runs DOS bundles like this one on an Android phone or tablet: download the zip, import it, press Play. The on-screen keyboard types what the program asks for, every button can be taught the keys it reads, and a save state freezes the whole machine. One purchase on Google Play, and every later update is included.',
    },
  },
  played: {
    title: 'Played through',
    description:
      'The DOS games that have been run on an emulator, with the route in written down: which file to start, which key opens the menu, and what the screen behind it says.',
    eyebrow: 'Played through',
    heading: 'The games, and how to get into them',
    lead:
      'Most DOS games here just start: import the bundle into WhereQ-DOSBox or A-DOS and press Play. When a bundle holds more than one program, the Launch button lets you pick any command inside it and run that one — you can usually tell which from the names.',
    intro: () =>
      'The pages on this shelf write the way in out in full, for the games worth a longer look. You rarely need that much — but if a game will not start, raise it on its page and WhereQ Universe will always be here to help.',
    group: 'Played through',
    commentsText:
      'Found a cleaner way into one of these, or got a stubborn one running? Say what you did — the next reader will thank you.',
  },
  about: {
    title: 'About',
    description:
      'What PC Legends is, where the DOS game archives come from, how a page is generated from its bundle, and what the site says about the licence of the downloads.',
    eyebrow: 'About',
    heading: 'An archive of DOS games, and the facts about each one',
    lead: (games, gigabytes) =>
      `PC Legends holds ${games} DOS games — ${gigabytes} GB of them — and gives every one a page of its own. The page is generated from the bundle it describes: the file list, the file dates, the strings inside the entry point, and the checksum of the archive.`,
    sections: [
      {
        title: 'What this site is',
        paragraphs: [
          'A catalogue of old PC games with the documentation that goes with them. There is a game on every page, a link to the bundle, the name of the file the bundle wants to be started from, and — where anybody has actually done it — the setup and the controls.',
          'The site is a set of static pages. There is no account, no login and no database. A reader who gets further than the page says can write to [whereq@gmail.com](mailto:whereq@gmail.com) and say how.',
        ],
      },
      {
        title: 'Where the games come from',
        paragraphs: [
          'Every bundle here is collected from the public archives that preserve DOS software. None of it is hosted by PC Legends: the download button on a page points straight at the external archive the page was generated from, so the file travels from that archive to you and never passes through this site. The SHA-256 printed on the page is that archive’s own checksum, so the copy you fetch can be checked against what the page describes rather than taken on trust.',
          'Those same archives are where the facts come from — the dates, the file list, the entry point and the category are read from what each collection already records, not guessed. The archives a game is drawn from may grow and change over time; a page always links at wherever its copy lives today, and says nothing about it beyond what that source does.',
          'Two shelves make up the archive today. The first is the Chinese DOS collection gathered by [rwv/chinese-dos-games](https://github.com/rwv/chinese-dos-games) and served from dos-bin.zczc.cz — the games filed under their Chinese names. The second is the [Internet Archive’s MS-DOS Shareware library](https://archive.org/details/softwarelibrary_msdos_shareware): the games of the shareware era, made to be copied and passed on. Beside it now stand three more of its collections: the [MS-DOS Games](https://archive.org/details/softwarelibrary_msdos_games) library, whose most-downloaded titles are here, the [MS-DOS Showcase](https://archive.org/details/softwarelibrary_msdos_showcase), and [Finnish DOS games](https://archive.org/details/fin-dos-games), the games made at home in Finland. Their pages are written from what the Internet Archive publishes about each one — its record, and its own listing of the files inside the zip — and the download goes straight to archive.org. The same library’s other programs, the disk tools, editors, checkbooks and paint programs, are on a shelf of their own: [DOS software](/dos-software/), together with the Internet Archive’s [MS-DOS applications](https://archive.org/details/softwarelibrary_msdos_apps) and [text editors](https://archive.org/details/softwarelibrary_msdos_texteditors) — the word processors, compilers, terminals and Morse code trainers. Only what runs on DOS itself is there: the programs that need Windows, and the operating systems themselves, are left out.',
        ],
      },
      {
        title: 'How a page is generated',
        paragraphs: [
          'A script reads every bundle in the archive and writes a module per game: the facts, the download, the setup the bundle’s own shape implies, and the sections that say where each fact came from. The script is in the [site repository](https://github.com/whereq/pclegends.games), and regenerating it produces the same pages it produced last time.',
          'A page that has not been played through says so, in plain words, under “Set it up in WhereQ-DOSBox”. The handful that have been played through are written by hand and say what worked instead — the launcher, the key, and the screens behind it. They are on the [played-through shelf](/played/).',
        ],
      },
      {
        title: 'The downloads, and who owns them',
        paragraphs: [
          'The archives are published for study, communication and preservation only. They are the work of their authors and publishers, who hold the rights in them. Publishing a link here claims none of those rights and waives none of them.',
          'If you believe a download here breaks a licence, a copyright or any other right, write to [whereq@gmail.com](mailto:whereq@gmail.com) and it will be taken down. The same goes for a bundle that is missing something — write to us and it will be replaced.',
        ],
      },
      {
        title: 'Running the games',
        paragraphs: [
          'A bundle is a DOS program, so it needs a player — and there are two, both from the WhereQ Universe. *A-DOS* is the finished app, on its way to Google Play: install it, open a bundle and it starts the entry point the page names, no setup to speak of. *WhereQ-DOSBox* is the open-source emulator these pages are written against, for anyone who would rather read the source or build it themselves.',
          'A-DOS is the one most people will want — it installs from the Play Store, keeps itself up to date and stays out of the way. The [playground](/playground/) sets the two side by side and walks through WhereQ-DOSBox from the first import to the last save state.',
        ],
      },
      {
        title: 'Keeping it running',
        paragraphs: [
          'PC Legends has no paywall, no account and, for now, no ads. The domain, the hosting and the hours that go into playing a game through and writing down what worked are paid for out of pocket. If the archive has been useful to you, you can [chip in on the support page](/support/) — it keeps the pages coming. A ☕ Support button sits in the header of every page. Nothing on the site changes for anyone who does or does not.',
        ],
      },
      {
        title: 'Resources',
        paragraphs: [
          'PC Legends is one shelf among many. These are the collections, stores and emulators the DOS community has built — good places to find a game that is not here, buy a polished re-release, or just play something in the browser.',
        ],
        links: [
          {
            name: 'GOG.com',
            href: 'https://www.gog.com/',
            note: 'DRM-free classics — many DOS-era games sold and patched to run cleanly on modern machines.',
          },
          {
            name: 'Internet Archive — MS-DOS Games',
            href: 'https://archive.org/details/softwarelibrary_msdos_games',
            note: 'Thousands of MS-DOS games, preserved and playable right in the browser.',
          },
          {
            name: 'DOSGames.com',
            href: 'https://dosgames.com/',
            note: 'Freeware and shareware DOS games, sorted by genre and still downloadable.',
          },
          {
            name: 'Classic DOS Games',
            href: 'https://www.classicdosgames.com/all.html',
            note: 'A long-running index of the classic DOS catalogue.',
          },
          {
            name: 'ClassicReload',
            href: 'https://classicreload.com/',
            note: 'DOS and other retro games emulated in the browser — nothing to install.',
          },
          {
            name: 'DOSBox',
            href: 'https://www.dosbox.com/',
            note: 'The original desktop DOS emulator the WhereQ players are built on.',
          },
          {
            name: 'MobyGames',
            href: 'https://www.mobygames.com/',
            note: 'A deep catalogue of game metadata, covers and credits for cross-checking a title.',
          },
          {
            name: 'rwv/chinese-dos-games',
            href: 'https://github.com/rwv/chinese-dos-games',
            note: 'A collection of Chinese DOS games, mirrored from the original discs with the file lists intact. The download script and the IPFS mirror are both in the repository.',
          },
          {
            name: 'dos.lol',
            href: 'https://dos.lol/',
            note: '在线 DOS 游戏 — the same collection, playable in the browser. Every game runs on DOSBox without an install, and the full list sits at /games/.',
          },
          {
            name: 'dos-bin.zczc.cz',
            href: 'https://dos-bin.zczc.cz/',
            note: 'A file host for that collection: the root path answers nothing, and each game is one .zip, addressed by its own name.',
          },
          {
            name: 'CN DOS Games Wiki',
            href: 'https://cn-dos-games.fandom.com/',
            note: 'A wiki of the Chinese DOS catalogue, recording each game’s original English name, its year and its publisher beside it.',
          },
          {
            name: '青衫之友交流網',
            href: 'https://chiuinan.github.io/game/game/list-1.htm',
            note: 'A long-running catalogue of the Chinese DOS games — the master list, 遊戲總表 — with each title’s English name, its publisher, and the notes of the players who have been through it.',
          },
        ],
      },
      {
        title: 'The rest of WhereQ',
        paragraphs: [
          'PC Legends is the games shelf of the WhereQ family. The blog, the WhereQ Atlas and the rest of the documentation live at [whereq.github.io](https://whereq.github.io), and the games that used to sit there now live here.',
        ],
      },
    ],
    compare: {
      title: 'Two ways to run these games',
      intro:
        'The bundles here are DOS programs; something has to run them. There are two players for that, and they are built for two kinds of person — WhereQ-DOSBox is the open-source emulator you can pull apart, and A-DOS is the finished app, now on Google Play.',
      dosbox: {
        kind: 'OPEN SOURCE · ANDROID',
        points: [
          'A native DOS emulator for Android, built in the open — the whole thing is on GitHub to read, build and fork.',
          'You install the signed APK from the repository: turn on installs from outside the store, and fetch each new build yourself.',
          'It keeps a service running in the background the way a development build does, so it stays a little busy even after you set it down.',
          'Press Play and it runs — close to the metal, and happiest in the hands of someone who likes to look under the hood.',
          'Game Mode lays a d-pad and mouse over the screen, and its top bar carries a profile button that is just one letter — H, A or P — beside a green save chip, a floppy-disk icon that opens the save states over the gamepad: five slots of the running game, each one stamped with the time it was made.',
          'Android 6.0 or newer. The checksum sits beside the file on GitHub Releases.',
        ],
        apk: 'Download the APK',
        atlas: 'Read it in the Atlas',
      },
      ados: {
        kind: 'ANDROID · GOOGLE PLAY',
        points: [
          'The finished DOS player: one tap from Google Play and it is installed, trusted and kept current on its own — nothing to sideload, nothing to manage.',
          'It bows out the moment you leave — no background service, no drain on memory or battery, just the game while you are playing it.',
          'The same bundles and the same one-tap setup as the emulator, with every rough edge sanded smooth.',
          'The one most people will simply want: open it, pick a game, play.',
          'Android 5.0 or newer.',
        ],
        href: 'https://play.google.com/store/apps/details?id=com.whereq.ados',
        cta: 'Get it on Google Play — $6.99',
        note: 'Live on Google Play: one purchase, every future update included. The licence travels with the app and the full source is published.',
      },
    },
  },
  contact: {
    title: 'Contact',
    description:
      'How to reach a person about PC Legends — email, the site’s repository, the comment thread on every game page, and where to send a takedown.',
    eyebrow: 'Contact',
    heading: 'Reach a person about the archive',
    lead: 'PC Legends is a small project with a real person behind it. A broken download, a wrong name, a game that will not start, a takedown — here is how to say so, fastest first.',
    channels: [
      {
        label: 'Email',
        value: 'whereq@gmail.com',
        href: 'mailto:whereq@gmail.com',
        note: 'The direct line. Good for anything that does not belong in public — a takedown, a licence question, or a note meant for the maintainer rather than the thread.',
      },
      {
        label: 'The comment thread',
        value: 'On every game page',
        href: '/dos-games/',
        note: 'Each game carries its own thread. A download that 404s, a name that is off, the setup that finally worked — it belongs on that game’s page, where the next reader will find it.',
      },
      {
        label: 'The repository',
        value: 'github.com/whereq/pclegends.games',
        href: 'https://github.com/whereq/pclegends.games',
        note: 'The site is open source. Open an issue for a bug or a wrong fact, or a discussion for anything larger; the pages are generated, so a fix to the generator fixes every page at once.',
      },
    ],
  },
  playground: {
    title: 'Playground',
    description:
      'The two players that run the games — A-DOS and WhereQ-DOSBox — set side by side, and a full walkthrough of WhereQ-DOSBox.',
    eyebrow: 'Players & playground',
    heading: 'Running DOS games',
    lead:
      'A bundle from the archive is a DOS program; it needs a player. Here are the two from the WhereQ Universe, and then the whole route into WhereQ-DOSBox.',
    runTitle: 'Two ways to run these games',
    walkTitle: 'A run through WhereQ-DOSBox',
    walkIntro:
      'The whole route in, on WhereQ-DOSBox 1.0.0.28 — the signed APK comes from the card at the top of this page, not from a store — using 偷金子 (Lode Runner), the game the front page shows, and 决战富士山 (Karateka). Take a bundle from the archive, install it, press Play, and you are in; Game Mode lays a d-pad and mouse over the screen, with a one-letter profile button and a green save chip — a floppy-disk icon — in the top bar, and the emulator keeps running when you switch away. Save states freeze the whole machine — five slots, each one stamped with the time it was made — and a folder of your own keeps them safe when the app is uninstalled. The on-screen keyboard carries a ⇄ key that trades the arrow pad and the action keys between the two thumbs, and every button — and the D-pad — can be taught the keys this game reads: the Action profile carries six buttons instead of four, a button can be taught a combo like Ctrl+1, and even Y and X can be given another key. The first pictures are the route as 1.0.0.28 walks it; the older ones after them are the same tour in the builds before it, where a few corners are still different.',
    walkNotes: [
      {
        title: 'Game Mode is entered with a code, and left with another',
        body:
          'The pads come out when you type ↑ ↑ ↓ ↓ ← → ← → and then B and A on the on-screen keyboard — with Caps Lock on first, which is a double-tap on Shift: the code watches the case you actually type, so a lowercase "ba" just types "ba" into the DOS prompt. The reverse code — the same arrows, then X and Y — puts them away again, and it has to be typed on the gamepad’s D-pad, which only the Hybrid and Action profiles have. Point & click has no D-pad, so switch back to Hybrid before you leave — or press the phone’s Back button, which returns you to the keyboard from Game Mode.',
      },
      {
        title: 'The profile button is one letter, and ESC talks to the game',
        body:
          'The gold button at the top left used to spell HYBRID with "game mode" underneath — longer than the button itself, so on a narrow phone it broke into HYB over "game". Since 1.0.0.22 it carries one capital letter instead: H for Hybrid, A for Action, P for Point & click. Tap it and the profile cycles; hold it and the picker opens with the full names spelled out beside the letters. The ESC chip at the other end of the bar sends the Escape key into the emulated machine — the Escape a game uses for its own menu, or to cancel what it is doing. It was never an app menu, and nothing opens in the app when you press it; in Game Mode it is the only Escape key on screen.',
      },
      {
        title: 'The save button saves the game without leaving it',
        body:
          'The green save chip in the top bar is new in 1.0.0.20; in 1.0.0.21 it carries the floppy-disk mark instead of the word, and the bar has the room to breathe; in 1.0.0.23 one tap opens the Save states sheet over the gamepad, with the game still running behind it: all five slots of the running game, and each row carries its own Save and Load buttons — so the player picks the slot and says whether to save into it or load from it. Before a game is running there is nothing to freeze, so the chip stays dimmed until one starts.',
      },
      {
        title: 'Five slots, and the time on each of them',
        body:
          'There are five save slots now, not three. A save made today reads just now, 12 minutes ago or 3 hours ago; from yesterday on it carries the clock time as well — Yesterday 21:40, then Nov 25 09:12 — so two saves from the same day can be told apart by eye.',
      },
      {
        title: 'The keyboard can swap its two thumb pads',
        body:
          'Karateka (决战富士山) walks with the arrows and fights with six letters — Q, A and Z in one column, W, S and X in the next — so one thumb was asked to steer and to fight at the same time. Since 1.0.0.24 the top row of the left pad carries a ⇄ key next to RMB: tap it and the arrow D-pad moves under the right thumb, while the action keys — Alt, Ctrl, Shift, Space, Enter — come to the left. The letters do not move: the left half of the alphabet stays on the left, which is the whole point of a split keyboard. The key lights up while the swap is on, and the choice is remembered per game, so one game stays swapped and the others stay as they are. It is a pads-layout feature — the columns layout carries no letters on either side, and the portrait bar layout has no left and right to swap — so the key shows itself only where there is something to swap.',
      },
      {
        title: 'The buttons can be taught the keys this game reads',
        body:
          '偷金子 (Lode Runner) moves on I J K L, and the gamepad had no way to say so. Now every button — and the D-pad — can be taught the keys a game actually reads, and the choice is remembered per game. Long-press the gold profile button and choose "Remap buttons & D-pad…"; the screen enters remap mode with a banner that says *Tap a button or the D-pad to remap*, and the things you can change are outlined in gold — while that mode is on, the same row of the profile picker reads "Done remapping", so the mode always has a way out. Tap the D-pad and its four directions come up one at a time — set one to **I** and the pad switches to **CUSTOM**, each arm showing the key it sends, with a diagonal firing the two neighbours. A button’s own list carries one more entry, **⌨ Press a key…**: the keyboard comes up, you tap the key you want, and it is bound, while **Cancel** leaves the old mapping exactly as it was. The D-pad’s output button — **ARROWS**, **NUMPAD**, **WASD** — now has a fourth setting, **CUSTOM**, for the games that steer on other keys.',
      },
      {
        title: 'The Action profile has six buttons, and a button can hold two keys at once',
        body:
          'The right-hand side of the Action profile was a four-button diamond — FIRE, JUMP, USE and ENT — and a game that wanted more keys had nowhere to put them. It is now a 2×3 grid of six: USE and ENT on the top row, JUMP and E in the middle, FIRE (still gold, still autofiring) and R on the bottom. And some games need a *held* modifier with another key: Red Alert assigns a unit group with **Ctrl+1** and queues a move with **Shift+click**, and one key cannot say that. The remap list carries a third entry now, **Ctrl / Alt / Shift + key… (combo)**: tick the modifiers to hold, pick the base key, and the button sends the whole thing — the modifiers, then the key, letting go in reverse. A combo button reads short, like **C-1** or **S-↵**. The **Y** and **X** buttons can be taught any key now, like every other one; the way back to the keyboard still works, because the reverse Konami code reads the two face buttons themselves, not the keys they send.',
      },
      {
        title: 'The keyboard itself can be remapped',
        body:
          'The on-screen keyboard can be taught too: **File → Config → Remap keyboard keys** puts it in remap mode, a banner says *Remap: tap a key, then pick what it sends*, and the ordinary keys light up while the modifiers go dim. Tap the key you want to change, pick what it should send, and the key shows the new one — **Reset to default** puts it back. **Done** (or Back) leaves remap mode and the keys type again. The mapping is remembered per game, like the rest of them.',
      },
      {
        title: 'The sound went quiet and clean in 1.0.0.28',
        body:
          'The current release changed no feature and two sounds. The PC speaker now gates to silence instead of to a low DC step: turning the speaker off used to leave a -15% FS step behind every beep, and the walk that took it away took about 4.5 seconds, which is the thump that followed every sound effect. And a channel that runs at another rate is interpolated again — the OPL and the PC speaker run at 44100 Hz while the mixer runs at 48000 Hz, and the resampler was holding every third sample instead of interpolating, which threw the carrier’s images back into the audio band and roughened every sustained FM note. Nothing in the app changed and nothing has to be configured. The save-state format did not change either, so every save written by the earlier releases still loads, and the APK is signed with the same key, so it installs over 1.0.0.27.',
      },
    ],
    walk: [
      {img: '/img/playground/v2/01-playground.png', caption: 'The WhereQ-DOSBox card at the top of this page: what the app is, the link to its source on GitHub, and the ↓ Download the APK button — the signed build, fetched from here rather than from a store.', portrait: true, heading: 'The route, on 1.0.0.28'},
      {img: '/img/playground/v2/02-pclegends-home.png', caption: 'The archive behind it: 1,898 DOS bundles, each one with a page of its own — the file list, the dates, the entry point and the checksum, read out of the bundle itself.', portrait: true},
      {img: '/img/playground/v2/03-pclegends-bundle.png', caption: 'The page of one game — 偷金子 (Lode Runner), the gold collector — with the download for its bundle on the same page, and the command that imports it.', portrait: true},
      {img: '/img/playground/v2/04-launcher-icon.png', caption: 'The WhereQ-DOSBox icon on the home screen: the >_ mark, and the app it opens.', portrait: true},
      {img: '/img/playground/v2/05-files-panel-empty.png', caption: 'The first run: the Files panel is empty, and the gold Install a bundle (.zip) button is the whole of the setup. The version is written at the bottom of the panel — WhereQ-DOSBox 1.0.0.28.'},
      {img: '/img/playground/v2/06-picker-download.png', caption: 'Android\'s own file picker, on Downloads, with tou-jin-zi.zip selected — the bundle you just took from the game\'s page.', portrait: true},
      {img: '/img/playground/v2/07-bundle-installed.png', caption: 'Installed: the entry point LR.COM, the size, and the Play / States / Launch… / Remove buttons. The app says it stays installed, and the version is printed at the bottom of the panel.'},
      {img: '/img/playground/v2/08-dos-prompt.png', caption: 'The DOSBox banner and the C:\> prompt, with the on-screen keyboard beneath it.'},
      {img: '/img/playground/v2/09-game-running.png', caption: '偷金子 (Lode Runner) running inside WhereQ-DOSBox, framed by the on-screen keyboard. Nothing comes over a network: the app asks for no internet permission at all.'},
      {img: '/img/playground/v2/10-game-mode-hint.png', caption: 'The first time Game Mode opens, it says where the mapping lives: every button — and the D-pad — can be mapped to the keys this game reads. Behind the dialog the Hybrid profile is already up.'},
      {img: '/img/playground/v2/11-game-mode-hybrid.png', caption: 'Game Mode, Hybrid profile: the 8-way d-pad, L/R-CLICK and the trackball — and in the top bar the gold profile button carrying its letter H, the green save chip (the floppy-disk icon), and the ESC chip.'},
      {img: '/img/playground/v2/12-game-mode-action.png', caption: 'The Action profile: six buttons down the right — USE, ENT, JUMP, E, the gold FIRE and R — each one showing the key it sends. The profile button now shows its letter A.'},
      {img: '/img/playground/v2/13-combo-builder.png', caption: 'The combo builder: tick the modifiers to hold — Ctrl, Alt or Shift — and then pick the base key.'},
      {img: '/img/playground/v2/14-combo-applied.png', caption: 'The button now sends Ctrl+1, and says so in short: C-1.'},
      {img: '/img/playground/v2/15-dpad-custom.png', caption: 'The D-pad set to CUSTOM: the chip says CUSTOM, and each arm shows the key it sends — up is I now.'},
      {img: '/img/playground/v2/16-key-remap-modal.png', caption: 'The on-screen keyboard in remap mode: the banner says Remap: tap a key, then pick what it sends, the ordinary keys are lit and the modifiers are dim.'},
      {img: '/img/playground/v2/17-key-remap-action.png', caption: 'In Action mode every button on the gamepad opens the same sheet: Reset to default, ⌨ Press a key…, Ctrl / Alt / Shift + key… (combo), and the curated keys it can send — SPACE and ENT here.'},
      {img: '/img/playground/v2/18-key-capture.png', caption: 'Press a key… brings up the keyboard in capture mode: a banner asks you to press a key, and Cancel leaves the old mapping alone.'},
      {img: '/img/playground/v2/19-key-remap-mapped.png', caption: 'Six buttons taught the letters 决战富士山 (Karateka) reads — Q, A and Z down the left, W, S and X down the right — with the game behind them.'},
      {img: '/img/playground/v2/20-states-slot.png', caption: 'The Save states sheet over the running game: five slots, each with its own Save and Load, and each stamped with the time it was made — here Slot 1 · 1 minute ago, the rest empty.'},
      {img: '/img/playground/v2/21-saves-offer.png', caption: 'After the first save, the app asks whether to keep a second copy of your saves in a folder of your own.'},
      {img: '/img/playground/v2/22-folder-permission.png', caption: 'Android will not hand an app the whole Download folder, so the app asks for one of its own — and then for access to it.', portrait: true},
      {img: '/img/playground/v2/23-config-dialog.png', caption: 'The Saves folder dialog in Config: a folder is set, every save-state is mirrored into it compressed, and Change folder is there to set another.'},
      {img: '/img/playground/v2/24-files-panel-resume.png', caption: 'The Files panel carries a green Resume line — jue-zhan-fu-shi-shan · slot 1 · 2 minutes ago — so a save survives leaving the app, and it says how old it is.'},
      {img: '/img/playground/01-files-panel-empty.png', caption: 'A fresh install: the Files panel is empty, and the gold “Install a bundle (.zip)” button starts the import.', heading: 'The same route, in the builds before it'},
      {img: '/img/playground/02-picker-download.png', caption: 'The Android file picker on Downloads, with tou-jin-zi.zip selected — the bundle the PC Legends page for 偷金子 (Lode Runner) links to.', portrait: true},
      {img: '/img/playground/03-bundle-installed.png', caption: 'Installed: its entry point LR.COM, its size, and the Play / States / Launch… / Remove buttons.'},
      {img: '/img/playground/04-notification-permission.png', caption: 'Android asks once whether the app may send notifications — the foreground service needs them, and nothing else is asked.'},
      {img: '/img/playground/05-game-running.png', caption: '偷金子 (Lode Runner) running inside WhereQ-DOSBox, framed by the on-screen keyboard.'},
      {img: '/img/playground/06-files-panel-resume.png', caption: 'The Files panel over the running game, with a green Resume tou-jin-zi line above the list.'},
      {img: '/img/playground/07-dos-prompt.png', caption: 'The DOSBox banner and the C:\> prompt, with the on-screen keyboard below.'},
      {img: '/img/playground/08-game-mode-hybrid.png', caption: 'Game Mode, Hybrid profile: the 8-way d-pad, L/R-CLICK and the trackball — and in the top bar the gold profile button carrying its letter H, a green save chip (the floppy-disk icon) that opens the save states over the gamepad, and the ESC chip.'},
      {img: '/img/playground/34-game-mode-no-game.png', caption: 'The same gamepad at a plain DOS prompt: with no game running there is nothing to freeze, so the save chip is dimmed and does not answer.'},
      {img: '/img/playground/09-game-mode-profile-picker.png', caption: 'A long press on the gold profile button opens the picker — now wide enough that every name stays on one line: H for Hybrid, A for Action, P for Point & click, and Remap buttons & D-pad…'},
      {img: '/img/playground/44-game-mode-remap-hint.png', caption: 'The first time Game Mode opens, it says where the mapping lives: every button — and the D-pad — can be mapped to the keys this game reads.'},
      {img: '/img/playground/10-game-mode-action.png', caption: 'The Action profile: the 8-way d-pad on the left, and on the right Y, X, STR, a 2×3 grid of six buttons — USE and ENT, JUMP and E, the gold FIRE and R — then Fn and the digits 1 to 9. The profile button now shows its letter A.'},
      {img: '/img/playground/11-game-mode-point.png', caption: 'The Point & click profile: big LEFT and RIGHT mouse buttons instead of a d-pad, and the trackball. The profile button now shows its letter P.'},
      {img: '/img/playground/12-game-mode-remap.png', caption: 'Remap mode: the banner says Tap a button or the D-pad to remap, the buttons you can change are outlined in gold, and the D-pad wears a gold ring with TAP MAP in the middle.'},
      {img: '/img/playground/45-dpad-map-direction.png', caption: 'Tapping the D-pad opens its four directions, one after another — each with the key it sends now.'},
      {img: '/img/playground/46-dpad-press-a-key.png', caption: 'A direction’s own list: the keys the app knows, plus ⌨ Press a key… for the ones it does not.'},
      {img: '/img/playground/47-key-capture.png', caption: 'Press a key… brings up the keyboard in capture mode: a banner asks you to press a key, and Cancel leaves the old mapping alone.'},
      {img: '/img/playground/48-dpad-custom.png', caption: 'The D-pad set to CUSTOM: the chip says CUSTOM, and each arm shows the key it sends — up is I now.'},
      {img: '/img/playground/51-remap-combo-entry.png', caption: 'A button\'s own list now carries a third entry: Reset to default, ⌨ Press a key…, and Ctrl / Alt / Shift + key… (combo).'},
      {img: '/img/playground/52-combo-builder.png', caption: 'The combo builder: tick the modifiers to hold with the key — Ctrl, Alt or Shift — and then pick the base key.'},
      {img: '/img/playground/53-combo-applied.png', caption: 'The R button now sends Ctrl+1 — and says so in short: C-1.'},
      {img: '/img/playground/54-y-remap.png', caption: 'The Y button taught another key: it reads Z now, and the way back to the keyboard still works.'},
      {img: '/img/playground/13-game-mode-save-sheet.png', caption: 'A tap on the gamepad’s green save chip opens the Save states sheet, floating over the running game: five slots, each with its own Save and Load, and the gamepad still behind it.'},
      {img: '/img/playground/14-game-mode-off.png', caption: 'Back to the plain keyboard pads after the reverse Konami code — the game keeps running underneath.'},
      {img: '/img/playground/15-states-empty.png', caption: 'The Save states sheet: five empty slots. Open it with States, next to the game.'},
      {img: '/img/playground/16-saves-offer.png', caption: 'After the first save, the app asks whether to keep a second copy of your saves in a folder of your own.'},
      {img: '/img/playground/17-folder-permission.png', caption: 'Android will not hand an app the whole Download folder, so the app asks for one of its own — and then for access to it.', portrait: true},
      {img: '/img/playground/18-files-panel-resume-slot.png', caption: 'The Files panel now carries a Resume line: tou-jin-zi · slot 1 · just now.'},
      {img: '/img/playground/19-states-slot.png', caption: 'Slot 1 · 2 minutes ago, and two saves made yesterday that read Yesterday 10:00 and Yesterday 20:00 — so the newer one is obvious. Load puts the whole machine back exactly where it was.'},
      {img: '/img/playground/20-settings.png', caption: 'The Settings dialog, and the Saves folder row that points at the folder you chose.'},
      {img: '/img/playground/21-saves-folder.png', caption: 'With a folder set, every save-state is mirrored there, compressed, next to the game itself.'},
      {img: '/img/playground/22-saves-folder-unset.png', caption: 'With no folder set, the saves live only inside the app — and go with it when you uninstall.'},
      {img: '/img/playground/23-durable-folder-contents.png', caption: 'The folder on the phone after the app was uninstalled. The game is still there, because it was never inside the app.', portrait: true},
      {img: '/img/playground/24-restore-games-offer.png', caption: 'The app looks inside the folder and offers to bring back what is not installed.'},
      {img: '/img/playground/25-games-restored.png', caption: 'Restored 1 game(s). Your saves are ready.'},
      {img: '/img/playground/26-states-restored-slot.png', caption: 'The restored slots still say 4 minutes ago, Yesterday 10:00 and Yesterday 20:00. A save made before the reinstall still knows when it was made.'},
      {img: '/img/playground/27-keyboard-symbols.png', caption: 'The punctuation layer of the on-screen keyboard, with the #+= key lit.'},
      {img: '/img/playground/28-keyboard-functions.png', caption: 'The function layer, with the Fn key lit — F1 to F12.'},
      {img: '/img/playground/42-keypad-swap-normal.png', caption: 'The on-screen keyboard in the pads layout, with the ⇄ key on the top row of the left pad next to RMB: the arrow pad under the left thumb, the action keys under the right.'},
      {img: '/img/playground/43-keypad-swap-swapped.png', caption: 'One tap on ⇄ later: the arrow pad under the right thumb, the action keys under the left, the key lit — and the letters exactly where they were.'},
      {img: '/img/playground/49-keyboard-remap-mode.png', caption: 'The keyboard in remap mode: Remap: tap a key, then pick what it sends, with the ordinary keys lit and the modifiers dimmed.'},
      {img: '/img/playground/50-keyboard-remap-mapped.png', caption: 'The j key now sends a space — and says so, right on the key.'},
      {img: '/img/playground/29-launcher-home.png', caption: 'The WhereQ-DOSBox icon on the launcher, the way you find it after installing.', portrait: true},
      {img: '/img/playground/30-app-info.png', caption: 'The Android App info page for WhereQ-DOSBox.', portrait: true},
      {img: '/img/playground/31-running-in-background.png', caption: 'The “Playing tou-jin-zi — tap to return” notification: the service that keeps the machine resident while you are in another app.', portrait: true},
      {img: '/img/playground/32-tap-to-return.png', caption: 'Back in the game after tapping the notification. The emulator never stopped.'},
      {img: '/img/playground/33-narrow-18x9.png', caption: 'On an 18:9 screen the letter keys get tighter; the d-pad and the action keys keep their size.'},
    ],
  },
  whatsNew: {
    title: 'What’s New',
    description:
      'Every change to PC Legends, newest first — the players, the pages, the policy and the plumbing, since the archive opened on 24 November 2026.',
    eyebrow: 'Changelog',
    heading: 'What’s new on this site',
    lead:
      'The site is a working thing, and this is the record of the working: what changed, when it changed, and where it changed. Newest first, from the day the archive opened.',
    entries: [
      {
        date: '2026-12-18',
        dateLabel: '18 Dec 2026',
        title: '990 more games: the classics, the Finnish homebrew and the Showcase',
        body:
          'The game shelf grows from 2,603 to 3,593. The new pages come from three more of the Internet Archive’s collections. From its MS-DOS Games library come the most-downloaded titles that were not here yet: The Secret of Monkey Island, Full Throttle, Sid Meier’s Civilization and Pirates!, SimCity Classic, Transport Tycoon Deluxe, Dungeon Keeper, X-Wing and TIE Fighter, Zork I to III, Phantasmagoria and the Carmen Sandiego games. From Finnish DOS games come 123 games made at home in Finland, Tapan Kaikki and Pekka Kana among them. The rest come from the MS-DOS Showcase. Sports gets the biggest lift, from 37 games to 216. Every title was read before it went in: games already on the site, Windows-only items, adult titles, and fan copies of other companies’ characters were left out. Thirty-four programs filed among the games, such as Norton Commander, Kid Pix and Mavis Beacon Teaches Typing, went to the software shelf. The Finnish games have no emulator set up at the archive, so their pages offer the download and the Android players, not the browser. One fix comes with them: the applications and text-editor pages had said they came from the Shareware library, and every page now names the collection it really comes from.',
        link: {label: 'Open the sports shelf', href: '/dos-games/#sports'},
      },
      {
        date: '2026-12-18',
        dateLabel: '18 Dec 2026',
        title: 'The software shelf doubles: 396 more programs, and a Communications category',
        body:
          'The DOS software shelf now holds 784 programs. The new 396 come from two more of the Internet Archive’s libraries — MS-DOS applications and text editors — and they are the big names as well as the small ones: Microsoft Word 5.5, WordPerfect, Quicken, Turbo C, Turbo Pascal, QBasic, Procomm Plus, the Lynx and Arachne web browsers, PC Paintbrush, XTree, UCDOS and forty-two text editors. A new category, Communications, holds the terminals, the BBS and packet-radio programs, the browsers and the sixty-odd Morse code trainers of the ham shack. Every item was read before it went in: the programs that need Windows, the operating systems themselves and the movie trailers are left out, and only what runs on DOS is on the shelf. One QBasic adventure, Pruebas, joins the games.',
        link: {label: 'Open the Communications shelf', href: '/dos-software/#communications'},
      },
      {
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        title: 'A program’s page no longer calls it a game',
        body:
          'The pages on the DOS software shelf were written with a game’s words in a few places, and most of them in Chinese: the bundle was a 游戏包, a game bundle, the first heading asked what kind of game this was, the A-DOS panel offered to play it, and the list at the foot was of similar games. A program’s page now says program and software wherever a game’s says game, in both languages — the button reads Run it on Android, and the list is of similar software. The archive’s own descriptions are quoted as they are.',
        link: {label: 'See Fractint’s page', href: '/dos-software/fractint/'},
      },
      {
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        title: '704 shareware games, and a new shelf for everything else that runs on DOS',
        body:
          'The archive has a second source: the Internet Archive’s MS-DOS Shareware library, the software of the shareware era that was made to be copied and passed on. Its 704 games join the catalogue — Crystal Caves, Ken’s Labyrinth, Jetpack, Scorched Earth and hundreds more — and they show up in the More like this lists beside the games already here. And there is a new shelf, DOS software, for the 388 programs in the same library that are not games: disk tools and diagnostics, editors, checkbooks and budgets, paint programs, music trackers and tutors. Every page is written from what the Internet Archive publishes about the program — its record, and its listing of the files inside the zip — with the archive’s own description quoted, a link to play it in the browser there, and the download straight from archive.org. Nothing is copied to this site.',
        link: {label: 'Open the software shelf', href: '/dos-software/'},
      },
      {
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        title: 'Every game page links to eight more like it',
        body:
          'Near the foot of every game page there is now a More like this list: the eight games beside it in the catalogue, the same kind of game and from about the same years. Until now the only way to a game page was the catalogue, one list of 1,898 links; now every game is linked from about eight others, so a reader who liked one has somewhere to go next — and so does a search engine, which until now had found nearly a thousand of these pages only in the sitemap and not yet read them.',
        link: {label: 'Open the catalogue', href: '/dos-games/'},
      },
      {
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        title: 'A way to support the archive',
        body:
          'There is now a page that says how to support PC Legends, and a ☕ Support button in the header of every page that opens it. Each game page carries a short card near its foot that points the same way, and so does the footer. The support page lists where to chip in — Buy Me a Coffee today, with more on the way — what the money goes to, and the ways to help that cost nothing. The site stays free, with no account and nothing held back; the platforms open in a new tab, and nothing from them loads on these pages.',
        link: {label: 'Open the support page', href: '/support/'},
      },
      {
        date: '2026-12-17',
        dateLabel: '17 Dec 2026',
        title: 'Every game page says where to play it, and the comments are back',
        body:
          'A game page now says how to play the game on a phone. Beside the Download button there is a Play it on Android button, and at the foot of the page a short note on A-DOS — the finished player on Google Play: download the zip, import it, press Play, with a gamepad over the screen and keys that can be taught. And the comment threads are back: on every game page, the catalogue and the played-through shelf, a thread opens at the foot of the page, stored as a public GitHub Discussion. The address whereq@gmail.com stays where it was, for anything that does not belong in public. The privacy policy says what the comments are, where they live and how to delete one, in both languages.',
        link: {label: 'Read the privacy policy', href: '/privacy/'},
      },
      {
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        title: 'The Playground walks the app the way 1.0.0.28 does it',
        body:
          'The Playground page still said its walkthrough was on WhereQ-DOSBox 1.0.0.26, and its pictures were the ones taken when that was the current build. The first twenty-four frames are now the route as 1.0.0.28 walks it: the signed APK fetched from the card at the top of the page, the bundle installed, the game running, the gamepad, the six buttons taught the letters 决战富士山 (Karateka) reads, the save states, the saves folder, and the Resume line that says how old a save is. The version is written where the app writes it — the Files panel says WhereQ-DOSBox 1.0.0.28 at the bottom. The forty-five older pictures stay below them, in the builds that came before, under a heading that says so. And a note about 1.0.0.28 itself joins the notes: the thump after every beep is gone, and the sustained FM notes no longer sound rough.',
        link: {label: 'Read the Playground page', href: '/playground/'},
      },
      {
        date: '2026-12-16',
        dateLabel: '16 Dec 2026',
        title: 'The Playground notes read cleanly, and Karateka’s keys are right there too',
        body:
          'The notes on the Playground page printed their own formatting marks: a key the reader should press showed up as **CUSTOM** or **C-1**, asterisks and all, and a banner’s wording sat between single stars. They are bold and italic now, in both languages. And the note about the ⇄ key still said Karateka (决战富士山) punches with a s d x — the mistake its own page lost on 12 December. It now says what the game reads: the arrows to walk, and Q, A, Z, W, S and X to fight.',
        link: {label: 'Read the Playground page', href: '/playground/'},
      },
      {
        date: '2026-12-15',
        dateLabel: '15 Dec 2026',
        title: 'The ad placements are switched off',
        body:
          'The three ad placements — the front page, the catalogue and the foot of a game page — no longer render. Google has not approved the site for ad serving, so every one of them came back empty; the loader stays in the page, so a review can still read the ad code. They come back when the site is approved.',
      },
      {
        date: '2026-12-15',
        dateLabel: '15 Dec 2026',
        title: 'The thump after a beep is gone',
        body:
          'WhereQ-DOSBox 1.0.0.28 is out, and it is all sound. Two fixes in the emulator core. The PC speaker now gates to silence instead of to a low DC step: turning the speaker off used to leave a -15% FS step behind every beep, and the walk that took it away took about 4.5 seconds, which is the thump that followed every sound effect. And a channel that runs at another rate is interpolated again — the OPL and the PC speaker run at 44100 Hz while the mixer runs at 48000 Hz, and the resampler was holding every third sample instead of interpolating, which threw the carrier’s images back into the audio band and roughened every sustained FM note. Nothing in the app changed and nothing has to be configured; the APK installs over 1.0.0.27 as it is.',
      },
      {
        date: '2026-12-15',
        dateLabel: '15 Dec 2026',
        title: 'The app on Google Play reads the hardware keyboard now',
        body:
          'A-DOS 1.0.1.5 is the build on Google Play that finally reads the keyboard you brought with it. Until now a Bluetooth or USB keyboard could be connected to A-DOS and lit up, but a key pressed on it never reached the emulator at all: SDL2\'s Android back end feeds the IME, and the native side never sees a hardware key event. From 1.0.1.5 the keys are forwarded into DOSBox - the Android key code becomes the name of a DOSBox key, the name becomes an SDL scancode through the same table the on-screen keyboard uses, and the scancode is pushed into the emulator\'s event queue. Shift, Ctrl and Alt travel with the key, a held key is not held twice, and the numeric keypad follows the guest\'s Num Lock exactly as the on-screen keypad does. Measured on the release-signed build: at the guest\'s own command line a hardware key changed nothing before the change and typed its character after it, the command line reading C:\\>a6. That is the Mortal Kombat story in one line - the title screen wants F1, and F1 is not on the on-screen keyboard\'s face. The Mortal Kombat page now says so in both languages: the hardware keyboard works in the app on the Play Store as well, from 1.0.1.5.',
        link: {label: 'Read the Mortal Kombat page', href: '/dos-games/mortal-kombat/'},
      },
      {
        date: '2026-12-15',
        dateLabel: '15 Dec 2026',
        title: 'The app on Google Play turns the guest’s Num Lock on too',
        body:
          'A-DOS 1.0.1.4 is on Google Play, and it carries the same fix that WhereQ-DOSBox 1.0.0.27 shipped: switching the D-pad’s chip to NUMPAD sends one Num Lock to the guest, so the numeric keypad arrives in its digit form without the reader touching anything — and the app sends it only when it believes the flag is off, so a keypad that already works is never switched off again. Measured on the release-signed build: at the guest’s own command line a keypad 6 typed nothing before the switch and a 6 after it, the command line reading C:\\>BAa6, and in 偷金子 (Lode Runner) a held NUMPAD right walked the runner over the gold, the score going from 00000000 to 00000250 with the level unmoved and the man counter still at 001. The Lode Runner page now says so in both languages: the app that turns the guest’s Num Lock on is not only the open-source one but the finished app on the Play Store as well, from 1.0.1.4.',
        link: {label: 'Read the Lode Runner page', href: '/dos-games/tou-jin-zi/'},
      },
      {
        date: '2026-12-13',
        dateLabel: '13 Dec 2026',
        title: 'The app turns the guest’s Num Lock on by itself',
        body:
          'WhereQ-DOSBox 1.0.0.27 is out, and it closes the second switch on the 偷金子 (Lode Runner) page. A DOS machine booted by the app comes up with the BIOS Num Lock flag off, so the numeric keypad arrives in its cursor form — and this game rewrites that form into one of its menu codes before it compares anything, which is what made the D-pad look broken. Now, switching the D-pad’s chip to NUMPAD sends one Num Lock to the guest, so the keypad arrives in its digit form the moment the mode says so, and the game reads it. Measured on the published app: at the guest’s own command line a keypad key typed nothing before the switch and a digit after it, and a held NUMPAD right typed a stream of digits. The app sends it only when it believes the flag is off, so a keypad that already works is never switched off again. The page now says so — and what is left for the reader is the game’s own input switch, the K(eyboard / J(oystick slot in its Esc menu.',
        link: {label: 'Read the Lode Runner page', href: '/dos-games/tou-jin-zi/'},
      },
      {
        date: '2026-12-12',
        dateLabel: '12 Dec 2026',
        title: 'Lode Runner walks, and the page shows it walking',
        body:
          'The 偷金子 (Lode Runner) page said the numeric keypad was the control but could not show it moving. It can now: four new pictures, taken in WhereQ-DOSBox 1.0.0.26 on the emulator, show the runner standing at the far left of level 1, the NUMPAD right of the D-pad held for 1.8 seconds, and the same runner 693 pixels further right with the level itself unmoved behind it — the bricks, the ladders and the gold do not move while he does. The same hold with the chip on ARROWS, and then on WASD, moved him 0 pixels. The page carries the game’s own key setup screen too, which says Key to MOVE RIGHT is <6 num>, and the one direction the D-pad cannot give this game: MOVE LEFT is the space bar, not the keypad 4. And it names the trap that makes a keypad look broken — when the game is not listening to the keyboard, nothing the app sends moves anything, six inputs measured and 0 pixels each, and the game’s own initials field will not take a letter at all, not even one injected as an Android key event, the very path a hardware keyboard takes.',
        link: {label: 'Read the Lode Runner page', href: '/dos-games/tou-jin-zi/'},
      },
      {
        date: '2026-12-12',
        dateLabel: '12 Dec 2026',
        title: 'Lode Runner wants the numpad, not the arrows',
        body:
          'The 偷金子 (Lode Runner) page told readers to leave the gamepad on ARROWS, and that is the wrong setting: this game takes its keys from the numeric keypad. Read the program and it is plain — LR.COM recognises only the scan codes 0x47–0x50, the keypad block, and turns a key that arrives with no ASCII behind it, which is what an arrow key is, into a menu code first. The page now says so, names the control that sends those keys — the D-pad in NUMPAD mode — and says what the arrows are for: they move the gamespeed line in the menu of the game and nothing else. The pictures were taken again in WhereQ-DOSBox 1.0.0.26, in Game Mode, with the chip under the D-pad reading NUMPAD; the frame that used to show the on-screen keyboard is gone, because that keyboard cannot send a keypad key at all.',
        link: {label: 'Read the Lode Runner page', href: '/dos-games/tou-jin-zi/'},
      },
      {
        date: '2026-12-12',
        dateLabel: '12 Dec 2026',
        title: 'Karateka gets its six fighting keys',
        body:
          'The 决战富士山 (Karateka) page had the controls wrong: the game fights with six letters — Q, A, Z and W, S, X — not four. It now shows how to teach all six to the gamepad’s Action profile, button by button, with a picture of the profile taught, so the left thumb walks and the right thumb fights. And 偷金子 (Lode Runner) has its cover on the played-through shelf, where the card had been showing a broken picture.',
        link: {label: 'Read the Karateka page', href: '/dos-games/jue-zhan-fu-shi-shan/'},
      },
      {
        date: '2026-12-12',
        dateLabel: '12 Dec 2026',
        title: 'The site fits a phone',
        body:
          'On a phone the search button sat on top of the 中 button, so the Chinese site could only be reached through the menu; now EN, 中 and search sit side by side at every width. Every game page was wider than a phone screen — one long line on the DOS screen pushed it out — and scrolled sideways; the line wraps now. And the footer no longer stays pinned over the bottom of a phone screen: it sits at the end of the page.',
      },
      {
        date: '2026-12-12',
        dateLabel: '12 Dec 2026',
        title: 'The site counts its readers',
        body:
          'PC Legends now runs Google Analytics, so it knows how many people read which pages and from which countries — not who they are. In the EEA, the UK and Switzerland nothing is stored until you agree in Google’s consent message, the same one that covers the ads. The privacy policy says what is recorded, how long it is kept, and how to opt out.',
        link: {label: 'Read the privacy policy', href: '/privacy/'},
      },
      {
        date: '2026-12-11',
        dateLabel: '11 Dec 2026',
        title: 'The Action profile grows six buttons, and a button can send Ctrl+1',
        body:
          'WhereQ-DOSBox 1.0.0.26 is out. The gamepad’s Action profile carries six buttons instead of four — USE and ENT, JUMP and E, the gold FIRE and R — a button can be taught a combo of a modifier and a key (Ctrl+1, the way Red Alert assigns a unit group), the Y and X buttons can be taught any key like the rest, and the profile and remap dialogs are wide enough now to keep every name on one line. The guide follows: four new frames of the combo builder and the remapped buttons, and the two whose screen changed re-shot from the release-signed 1.0.0.26 APK — the file people download.',
      },
      {
        date: '2026-12-10',
        dateLabel: '10 Dec 2026',
        title: 'The gamepad can be taught the keys a game reads',
        body:
          'The WhereQ-DOSBox guide is audited against release 1.0.0.25: every button — and the D-pad — can be remapped to the keys a game actually reads, with a CUSTOM D-pad for the games that steer on other keys, a press-a-key capture for the keys the list does not show, and the on-screen keyboard itself remappable from File → Config. The frames are new, two that had grown stale were taken again, and all nine now come from the release-signed 1.0.0.25 APK — the one people download.',
      },
      {
        date: '2026-12-10',
        dateLabel: '10 Dec 2026',
        title: 'Two more games, played through',
        body:
          '决战富士山 (Karateka) and 偷金子 (Lode Runner) have pages of their own now, written by hand and photographed on the emulator: the ⇄ key that trades the arrow pad and the action keys between the two thumbs, and the speed the game keeps for itself, which lives behind Esc and runs from 1 to 9. Both are on the played-through shelf.',
      },
      {
        date: '2026-12-10',
        dateLabel: '10 Dec 2026',
        title: 'The walkthrough follows the app again',
        body:
          'The WhereQ-DOSBox guide is audited against release 1.0.0.24: the keyboard carries the ⇄ key that trades the arrow pad and the action keys between the two thumbs, the Save states sheet scrolls so its last slot is reachable, and every frame is one the release actually shows.',
      },
      {
        date: '2026-12-09',
        dateLabel: '9 Dec 2026',
        title: 'A-DOS is on Google Play',
        body:
          'The finished player is on the store now: one tap installs it, $6.99 buys it once and every later update comes with it, the licence travels with the app, and the full source is published beside it. The Playground grew a button that takes you there — and its two call-to-action buttons now sit on one line.',
        link: {label: 'Open the playground', href: '/playground/'},
      },
      {
        date: '2026-12-05',
        dateLabel: '5 Dec 2026',
        title: 'A privacy policy in plain words',
        body:
          'Rewritten to say what the site is and what it does not do: it hosts no files of its own, the archives it links to live elsewhere, and the only route to a person is an email address. The comment widget came out with it — the pages that carried it now carry the address instead.',
        link: {label: 'Read the policy', href: '/privacy/'},
      },
      {
        date: '2026-12-01',
        dateLabel: '1 Dec 2026',
        title: 'Dates that mean something',
        body:
          'The sitemap now carries the day each page last changed, so a crawler can tell a page that never moves from one that does. The privacy policy also says what the consent message actually does before it asks for anything, in both languages.',
      },
      {
        date: '2026-12-01',
        dateLabel: '1 Dec 2026',
        title: 'The walkthrough follows the app',
        body:
          'The WhereQ-DOSBox guide is audited against release 1.0.0.23: the save button opens the states it claims to, and every frame is one the release actually shows.',
      },
      {
        date: '2026-11-29',
        dateLabel: '29 Nov 2026',
        title: 'The playground',
        body:
          'The resources page became the Playground — the two players side by side, the whole WhereQ-DOSBox walkthrough, and the Chinese DOS collections the bundles are gathered from. The old address still answers, and points here.',
        link: {label: 'Open the playground', href: '/playground/'},
      },
      {
        date: '2026-11-28',
        dateLabel: '28 Nov 2026',
        title: 'Cloudflare, search, and a way to write',
        body:
          'GitHub Pages retired; the site moved to Cloudflare Workers, and the domain and its certificate moved with it. A search box arrived in the navbar, a Contact page joined the site, and the pages began publishing structured data for search engines.',
      },
      {
        date: '2026-11-27',
        dateLabel: '27 Nov 2026',
        title: 'The WhereQ-DOSBox walkthrough',
        body:
          'Thirty-four frames taken from the release-signed APK — the file picker, the install, the permission, the game running, the save states — with the guide’s own notes on the save button, the five slots, and the clock each one carries.',
        link: {label: 'See the walkthrough', href: '/playground/'},
      },
      {
        date: '2026-11-26',
        dateLabel: '26 Nov 2026',
        title: 'The terminal redesign',
        body:
          'The whole site was redone as a DOS terminal: the catalogue, the game pages, the guide, the playground. Amber on black, a monospaced grid, and every page laid out to be read like a screen.',
      },
      {
        date: '2026-11-25',
        dateLabel: '25 Nov 2026',
        title: 'The English title of every game',
        body:
          'Where a game was released under an English name, its page now carries that name — checked against the bundle rather than guessed, and left out where it cannot be confirmed. The Chinese page shows the original name beside the transliteration.',
      },
      {
        date: '2026-11-24',
        dateLabel: '24 Nov 2026',
        title: 'The archive opens',
        body:
          'pclegends.games goes live with the DOS games archive: 1,898 bundles, each one read out of the zip itself — the title, the entry point, the files inside, the size and the checksum — with the download on the same page.',
        link: {label: 'Open the catalogue', href: '/dos-games/'},
      },
    ],
    footerTitle: 'Out of date?',
    footerText:
      'If something here says something that is no longer true, or a change is missing, say so and it will be corrected.',
  },
  moved: {
    title: 'Moved',
    eyebrow: 'Moved',
    heading: 'This page is the playground now',
    body: 'The resources page was renamed. Everything it held — the two players, the WhereQ-DOSBox walkthrough, and the Chinese collections the bundles are gathered from — lives on the playground now.',
    cta: 'Open the playground',
  },
  support: {
    title: 'Support the archive',
    description:
      'PC Legends is free, with no account and no paywall. If it has been useful to you, here is how to chip in towards the domain, the hosting and the hours of playing games through.',
    eyebrow: 'Support',
    heading: 'Keep the archive running',
    lead: 'Every page here is free to read and every download is free to fetch. There is no account, no paywall and, for now, no ads. If the archive has saved you some time — or brought back a game you had forgotten — this is how to say so.',
    waysTitle: 'Ways to chip in',
    platformNotes: {
      buymeacoffee: 'A one-off coffee, or a monthly one. Card, Apple Pay or Google Pay; no account needed.',
      kofi: 'A one-off tip with no fee taken from it. Card or PayPal.',
      github: 'For readers who live on GitHub: a one-off or monthly sponsorship, billed with your GitHub account.',
      afdian: 'For readers in China: WeChat Pay or Alipay, one-off or monthly.',
    },
    open: 'Open',
    whyTitle: 'Where it goes',
    why: [
      'The domain and the hosting, so every game page and its download stay up.',
      'The hours of playing a game through, finding the launcher and the key that works, and writing it down — the pages on the [played-through shelf](/played/) are the ones that cost the most.',
      'The players: [WhereQ-DOSBox](/playground/) is open source and its builds are free.',
    ],
    otherTitle: 'Other ways that help as much',
    other: [
      'Got a game running that its page says nothing about? Leave a comment at the foot of the page — the next reader will find it.',
      'Found a broken download or a wrong fact? Write to [whereq@gmail.com](mailto:whereq@gmail.com).',
      'Tell somebody who still remembers these games.',
    ],
  },
  notFound: {
    eyebrow: 'Page not found',
    command: 'TYPE THIS-PAGE.HTM',
    badCommand: 'Bad command or file name',
    heading: 'There is no page at that address',
    body: 'The link may be out of date, or the address mistyped. The archive is all still here — start from the front door or jump straight to the catalogue.',
    ctaHome: 'Back to the front page',
    ctaCatalogue: 'Open the catalogue',
  },
};

/**
 * The Chinese copy.
 *
 * The archive is Chinese, so the Chinese locale is the closer one to the
 * source: the name of a game is the name the bundle is filed under, and the
 * original English title sits under it as the second line.
 */
const zhCN: SiteCopy = {
  localeName: '简体中文',
  common: {
    games: '游戏',
    archive: '归档',
    categories: '分类',
    year: '年代',
    entryPoint: '启动文件',
    files: '文件数',
    size: '大小',
    all: '全部',
    clear: '清除',
    searchPlaceholder: '按名称、拼音或启动文件搜索…',
    searchLabel: '搜索游戏',
    readThePage: '查看详情',
    download: '下载',
    noticeTitle: '关于这些下载',
    noticeText:
      '本站链接的归档文件仅供学习、交流与保存之用。它们是原作者与出版方的作品，相关权利归其所有；在此发布链接既不主张这些权利，也不放弃这些权利。如果你认为某个下载侵犯了许可、著作权或其他权利，请与我们联系，我们会将其下架。',
    contactTitle: '发现问题了？',
    contactText:
      '下载链接失效、名称有误、游戏启动后崩溃——写下来，我们就会去看。',
    contactEmail: 'whereq@gmail.com',
    comments: '评论',
    commentsText:
      '下载链接失效、名称有误、游戏启动后崩溃——都可以在这里说。每个游戏页面下的评论区，才是记录「怎么玩进去」的地方。',
    englishTitle: '原名',
    englishTitleKnown: '这款游戏的原名。游戏包本身只带有中文名称。',
    englishTitleBundle: '这款游戏的原名，读自游戏包自身的字符串。',
    englishTitlePublished: '这款游戏的原名，与归档站自己的索引记录一致。',
    englishTitleWiki: '这款游戏的原名，与 CN DOS Games Wiki 的记录一致。',
  },
  home: {
    title: 'DOS 游戏归档',
    description:
      '归档里的每一款 DOS 游戏，事实都读自游戏包本身：下载链接、在 WhereQ-DOSBox 中的运行方法，以及已知的玩法。',
    eyebrow: 'DOS 游戏归档',
    heading: '每一款游戏，事实都读自游戏包本身',
    lead: (games) =>
      `PC Legends 收录了 ${games} 款 DOS 游戏。每一款都有自己的页面：文件列表、文件日期、启动文件与校验和，全部直接读自游戏包本身——再加上下载链接，以及由游戏包自身结构所决定的运行方法。这里的内容没有一条是凭记忆写下的。`,
    ctaCatalogue: '打开游戏目录',
    ctaPlayed: '已通关的游戏',
    categoriesTitle: '游戏分类',
    categoriesIntro:
      '一款游戏属于哪个分类，取自这些游戏包所镜像的那个项目的清单——那是它自己的首要归类，而不是猜测。如果同一项目还发布了提到另一种类型的介绍，这款游戏也会同时列在那个分类下：清单决定第一个分类，介绍可以补上第二个，但绝不会拿走任何一个。',
    crtCaption: '图 1 —— 游戏页面上的每一条事实，都是这样从游戏包里读出来的。',
    stepsTitle: '一个页面是怎么组成的',
    steps: [
      {
        mark: '01',
        title: '从游戏包里读出来',
        body: '文件列表、文件日期、启动文件里的字符串，以及归档的 SHA-256。这些事实属于游戏包本身，而不是对它的描述。',
      },
      {
        mark: '02',
        title: '下载原件',
        body: '页面上的链接指向生成该页的那个归档。读者下载到的文件，就是页面所描述的那个文件；页面上的校验和也是归档自己的。',
      },
      {
        mark: '03',
        title: '在 WhereQ-DOSBox 里跑起来',
        body: '启动文件写在页面上，该按哪个键也写下来了。还没有人实测过的运行方式会直说——如果你跑通了而页面没有，写信到 whereq@gmail.com 说一声。',
      },
    ],
    universeBefore: 'PC Legends 是 WhereQ 家族的一员。博客、WhereQ 图鉴以及其余文档都在',
    universeLink: 'whereq.github.io',
    universeAfter: '。',
  },
  catalogue: {
    title: 'DOS 游戏',
    description:
      '归档里的每一款 DOS 游戏：事实读自游戏包本身，附下载链接，以及在 WhereQ-DOSBox 中各自需要的运行方法。',
    eyebrow: 'DOS 游戏归档',
    heading: '归档里的每一款 DOS 游戏',
    lead: (games) =>
      `归档收录了 ${games} 款 DOS 游戏，每一款在这里都有自己的页面：事实读自游戏包本身，附下载链接，以及由其结构决定的运行方法。下面的游戏按分类排列——一款游戏可以同时属于多个分类；那些已经在模拟器上通关过的游戏，则带着手绘的卡片标记放在「已通关」那一架上。`,
    tallyOne: '款游戏',
    tallyMany: '款游戏',
    tallyCategories: (count) => `，属于 ${count} 个分类`,
    empty: '没有匹配的结果。换一个更短的词，或者清除分类筛选。',
  },
  softwareCatalogue: {
    title: 'DOS 软件',
    description:
      '能在 DOS 上运行的工具、编辑器、理财程序、图形与音乐软件——每一款都有自己的页面、下载，以及档案馆对它的介绍。',
    eyebrow: 'DOS 软件架',
    heading: '其他能在 DOS 上运行的一切',
    lead: (programs) =>
      `并不是每个 DOS 程序都是游戏。这一架收了 ${programs} 款程序，来自互联网档案馆的四个 MS-DOS 库——共享软件、应用程序、文本编辑器，以及混在游戏库里的程序：那个年代的磁盘工具、编辑器、编译器、记账软件、绘图程序、终端程序和音乐编辑器。每一款都有自己的页面：里面有哪些文件、它们是哪一年构建的、用哪条命令启动，以及直接从档案馆下载的链接。A-DOS 和 WhereQ-DOSBox 运行它们的方式，和运行游戏一样。`,
    tallyOne: '款程序',
    tallyMany: '款程序',
    tallyCategories: (count) => `，共 ${count} 个分类`,
    empty: '没有符合的结果。换个短一点的词，或者清除分类。',
    toGames: '想找游戏？它们在游戏目录里。',
  },
  game: {
    download: '下载游戏包',
    wholeCatalogue: '完整目录',
    playedThrough: '已通关',
    atAGlance: (name) => `${name} 速览`,
    seeAlso: '相关链接',
    related: '同类游戏',
    noticeTitle: '关于这次下载',
    noticeText:
      '本页的归档文件仅供学习、交流与保存之用。它是原作者与出版方的作品，相关权利归其所有；在此发布既不主张这些权利，也不放弃这些权利。如果你认为这个下载侵犯了许可、著作权或其他权利，请与我们联系，我们会将其下架。',
    originalTitle: '原名',
    wikipedia: '维基百科',
    readOnWikipedia: '在维基百科上阅读',
    developer: '开发',
    published: '发行',
    type: '类型',
    platform: '平台',
    entryPoint: '启动文件',
    bundle: '游戏包',
    crtCaption: '图 1 —— 进入游戏的路径，由游戏包自身的结构推断而来。',
    commentsPrompt:
      '在这个页面没能跑通的地方，你把它跑起来了？说说你是怎么做的——下一位读者会感谢你。评论用 GitHub 账号登录，写下的内容是公开的。',
    ados: {
      headerButton: '在 Android 上玩',
      kicker: '在手机上玩',
      title: (name) => `在 Android 上玩${name}`,
      text: 'A-DOS 能在 Android 手机或平板上运行像这样的 DOS 游戏包：下载 zip，导入，按 Play。游戏模式会在屏幕上铺一个手柄，每个按键都能改成游戏真正读的键，存档状态能把整台机器冻结下来。在 Google Play 上一次购买，以后的每次更新都包含在内。',
      button: '在 Google Play 获取 A-DOS',
    },
    support: {
      kicker: '支持本站',
      text: 'PC Legends 免费，不需要账号，也没有任何内容被扣着。如果这一页帮你省了一晚上的折腾，请杯咖啡，下一页就能接着写下去。',
      button: '☕ 支持本站',
    },
  },
  softwarePage: {
    download: '下载软件包',
    related: '同类软件',
    bundle: '软件包',
    crtCaption: '图 1 —— 运行程序的路径，由软件包自身的结构推断而来。',
    ados: {
      headerButton: '在 Android 上运行',
      kicker: '在手机上运行',
      title: (name) => `在 Android 上运行${name}`,
      text: 'A-DOS 能在 Android 手机或平板上运行像这样的 DOS 软件包：下载 zip，导入，按 Play。屏幕键盘可以输入程序要的内容，每个按键都能改成程序真正读的键，存档状态能把整台机器冻结下来。在 Google Play 上一次购买，以后的每次更新都包含在内。',
    },
  },
  played: {
    title: '已通关',
    description:
      '已经在模拟器上跑过的 DOS 游戏，写下了进去的路线：从哪个文件开始、哪个键打开菜单，以及背后的画面是什么。',
    eyebrow: '已通关',
    heading: '这些游戏，以及怎么进去',
    lead:
      '这里的大多数 DOS 游戏，直接就能开始：把游戏包导入 WhereQ-DOSBox 或 A-DOS，按下「Play」。如果一个游戏包里不止一个程序，用「Launch」按钮就能挑出其中任意一条命令来运行——看名字通常就能分辨该选哪个。',
    intro: () =>
      '这一架上的页面，把进入游戏的路线写得最详尽，留给值得细看的那些游戏。大多数时候你并不需要这么多——但如果哪个游戏启动不了，就在它的页面上提出来，WhereQ Universe 会一直在这里帮你。',
    group: '已通关',
    commentsText:
      '找到了进入其中某一款更顺的方法，或者把某个难搞的跑起来了？把你做了什么写下来——下一位读者会感谢你。',
  },
  about: {
    title: '关于',
    description:
      'PC Legends 是什么，这些 DOS 游戏归档从哪里来，一个页面如何从它的游戏包生成，以及本站对下载内容版权的说明。',
    eyebrow: '关于',
    heading: '一个 DOS 游戏归档，以及每一款游戏的事实',
    lead: (games, gigabytes) =>
      `PC Legends 收录了 ${games} 款 DOS 游戏——共 ${gigabytes} GB——并为每一款游戏配一个自己的页面。页面由它所描述的那个游戏包生成：文件列表、文件日期、启动文件里的字符串，以及归档的校验和。`,
    sections: [
      {
        title: '这个站点是什么',
        paragraphs: [
          '一个老 PC 游戏目录，连同与之配套的说明。每个页面上都有一款游戏、一个指向游戏包的链接、游戏包希望被启动的文件名，以及——在真有人跑通过的地方——运行方法与操作键位。',
          '本站是一组静态页面。没有账号、没有登录、没有数据库。读得比页面更远的读者，可以写信到 [whereq@gmail.com](mailto:whereq@gmail.com)，把自己走通的路写下来。',
        ],
      },
      {
        title: '这些游戏从哪里来',
        paragraphs: [
          '这里的每一个游戏包，都收集自那些保存着 DOS 软件的公共归档。它们都不由 PC Legends 托管：页面上的下载按钮直接指向生成该页的那个外部归档，文件是从那个归档直接传到你这里，从不经过本站。页面印出的 SHA-256 是那个归档自己的校验和，因此你取到的副本可以与页面所述相核对，而不必被凭空信任。',
          '这些事实也同样来自那些归档——日期、文件清单、入口文件和分类，都是从每个归档已经记录的内容里读出来的，而不是猜测。一款游戏所取自的归档，可能会随时间增长或变化；页面始终链接到它的副本如今所在之处，对它的陈述不会超出那个来源本身所说的范围。',
          '如今这个归档由两部分组成。第一部分是 [rwv/chinese-dos-games](https://github.com/rwv/chinese-dos-games) 收集、由 dos-bin.zczc.cz 提供下载的中文 DOS 游戏合集——这些游戏以中文名归档。第二部分是[互联网档案馆的 MS-DOS 共享软件库](https://archive.org/details/softwarelibrary_msdos_shareware)：共享软件时代的游戏，当年就允许自由复制、传给别人。旁边如今又多了档案馆的另外三个合集：[MS-DOS Games](https://archive.org/details/softwarelibrary_msdos_games) 库（这里收的是其中下载最多的游戏）、[MS-DOS Showcase](https://archive.org/details/softwarelibrary_msdos_showcase)，以及芬兰人自己做的游戏合集 [Finnish DOS games](https://archive.org/details/fin-dos-games)。它们的页面根据互联网档案馆对每一款公开的信息写成——它的条目记录，以及档案馆自己对 zip 内文件的清单——下载则直接指向 archive.org。同一个库里的其他程序，磁盘工具、编辑器、记账软件和绘图程序，放在另一架上：[DOS 软件](/dos-software/)，和互联网档案馆的 [MS-DOS 应用程序库](https://archive.org/details/softwarelibrary_msdos_apps)、[文本编辑器库](https://archive.org/details/softwarelibrary_msdos_texteditors)放在一起——文字处理器、编译器、终端程序和摩尔斯电码练习程序。只收直接在 DOS 上运行的程序：需要 Windows 的程序，以及操作系统本身，都没有收。',
        ],
      },
      {
        title: '一个页面是怎么生成的',
        paragraphs: [
          '一个脚本读取归档里的每一个游戏包，为每款游戏写出一个模块：事实、下载链接、由游戏包自身结构所决定的运行方法，以及说明每一项事实来源的各个小节。脚本放在[站点仓库](https://github.com/whereq/pclegends.games)里，重新运行会生成与上次完全相同的页面。',
          '没有被人通关的页面会直说——在「在 WhereQ-DOSBox 里跑起来」那一节下，用平实的话写明。已经通关的那少数几页是手写的，改为记录什么才有效：启动器、按键，以及其后的画面。它们在[已通关的那一架](/played/)上。',
        ],
      },
      {
        title: '这些下载，以及它们归谁',
        paragraphs: [
          '这些归档文件仅供学习、交流与保存之用。它们是原作者与出版方的作品，相关权利归其所有。在此发布链接既不主张这些权利，也不放弃这些权利。',
          '如果你认为某个下载侵犯了许可、著作权或其他权利，请写信至 [whereq@gmail.com](mailto:whereq@gmail.com)，我们会将其下架。游戏包缺了什么东西也是一样——写信告诉我们，我们会补上。',
        ],
      },
      {
        title: '怎么跑这些游戏',
        paragraphs: [
          '游戏包是 DOS 程序，所以需要一个播放器——而这样的播放器有两个，都来自 WhereQ 家族。*A-DOS* 是成品应用，正在上架 Google Play：装上它、打开一个游戏包，它就会启动页面所标明的入口文件，几乎不需要任何设置。*WhereQ-DOSBox* 则是这些页面所面向的开源模拟器，留给更愿意阅读源码、或自己动手构建的人。',
          'A-DOS 是大多数人会想要的那一个——从 Play 商店安装，自动保持更新，并且从不碍事。[游乐场](/playground/)把这两者并排放在一起，并从第一次导入走到最后一次存档。',
        ],
      },
      {
        title: '让它继续运转',
        paragraphs: [
          'PC Legends 不收费、不需要账号，目前也没有广告。域名、托管，以及把一款游戏玩通并把可行的办法写下来所花的时间，都是自掏腰包。如果这个归档对你有用，可以在[支持页面](/support/)出一份力——它让新页面继续写下去。每个页面的顶栏都有一个「☕ 支持」按钮。无论支持与否，网站对谁都一样。',
        ],
      },
      {
        title: '资源',
        paragraphs: [
          'PC Legends 只是众多书架中的一架。下面这些，是 DOS 社区多年来建起的合集、商店与模拟器——想找一款这里没有的游戏、买一个打磨过的复刻版，或者只是在浏览器里玩一玩，都是好去处。',
        ],
        links: [
          {
            name: 'GOG.com',
            href: 'https://www.gog.com/',
            note: '无 DRM 的经典游戏——其中许多 DOS 时代的游戏经过修补，可在现代机器上顺畅运行，并在此出售。',
          },
          {
            name: 'Internet Archive —— MS-DOS Games',
            href: 'https://archive.org/details/softwarelibrary_msdos_games',
            note: '成千上万款 MS-DOS 游戏，经过保存，可直接在浏览器里游玩。',
          },
          {
            name: 'DOSGames.com',
            href: 'https://dosgames.com/',
            note: '免费与共享版 DOS 游戏，按类型分好，仍可下载。',
          },
          {
            name: 'Classic DOS Games',
            href: 'https://www.classicdosgames.com/all.html',
            note: '一份经营多年的经典 DOS 游戏索引。',
          },
          {
            name: 'ClassicReload',
            href: 'https://classicreload.com/',
            note: 'DOS 及其他复古游戏在浏览器中模拟运行——无需安装。',
          },
          {
            name: 'DOSBox',
            href: 'https://www.dosbox.com/',
            note: 'WhereQ 的播放器所基于的那个最初的桌面 DOS 模拟器。',
          },
          {
            name: 'MobyGames',
            href: 'https://www.mobygames.com/',
            note: '一个关于游戏元数据、封面与制作人员的深厚目录，便于核对一款游戏。',
          },
          {
            name: 'rwv/chinese-dos-games',
            href: 'https://github.com/rwv/chinese-dos-games',
            note: '一个中文 DOS 游戏合集，从原版光盘镜像而来，文件清单完好。下载脚本与 IPFS 镜像都在这个仓库里。',
          },
          {
            name: 'dos.lol',
            href: 'https://dos.lol/',
            note: '在线 DOS 游戏——同一个合集，可以直接在浏览器里玩。每款游戏都由 DOSBox 运行，无需安装；完整清单在 /games/。',
          },
          {
            name: 'dos-bin.zczc.cz',
            href: 'https://dos-bin.zczc.cz/',
            note: '那个合集的文件主机：根路径不返回任何东西；每款游戏就是一个 .zip，以它自己的名字寻址。',
          },
          {
            name: 'CN DOS Games Wiki',
            href: 'https://cn-dos-games.fandom.com/',
            note: '一个关于中文 DOS 目录的维基，在旁边记着每款游戏最初的英文名、年份与出版商。',
          },
          {
            name: '青衫之友交流網',
            href: 'https://chiuinan.github.io/game/game/list-1.htm',
            note: '一份经营多年的中文 DOS 游戏目录——遊戲總表——上面有每个名字的英文名、出版商，以及走过一遍的玩家们留下的笔记。',
          },
        ],
      },
      {
        title: 'WhereQ 的其余部分',
        paragraphs: [
          'PC Legends 是 WhereQ 家族里的游戏架。博客、WhereQ 图鉴以及其余文档都在 [whereq.github.io](https://whereq.github.io)，原本放在那里的游戏现在都搬到了这里。',
        ],
      },
    ],
    compare: {
      title: '跑这些游戏的两种方式',
      intro:
        '这里的游戏包都是 DOS 程序，总得有东西来运行它们。有两个播放器可供选择，面向的是两类人——WhereQ-DOSBox 是你可以拆开研究的开源模拟器，而 A-DOS 则是已经上架 Google Play 的成品应用。',
      dosbox: {
        kind: '开源 · ANDROID',
        points: [
          'Android 原生 DOS 模拟器，完全公开开发——整套代码都在 GitHub 上，可阅读、可构建、可 fork。',
          '以签名版 APK 的形式从仓库安装：需要允许来自商店之外的安装，每个新版本也要自己去取。',
          '它会像开发版那样在后台保持一个服务常驻，所以即便你放下它，它仍在悄悄忙活。',
          '按下开始就能跑——贴近底层，最适合喜欢掀开盖子看个究竟的人。',
          '「游戏模式」会在画面上叠一层方向键和鼠标，顶栏里是一个只写一个字母的档案按钮（H、A 或 P），旁边那个绿色的存档键（软盘图标）会在手柄上打开存档面板——正在运行这个游戏的五个档位，每个档位都标着保存时的时间。',
          '需要 Android 6.0 或更新版本。校验值就在 GitHub Releases 的文件旁边。',
        ],
        apk: '下载 APK',
        atlas: '在图鉴中了解',
      },
      ados: {
        kind: 'ANDROID · GOOGLE PLAY',
        points: [
          '成品 DOS 播放器：在 Google Play 上一键即装，受信任、自动保持最新——无需手动安装，也没有任何需要你操心的地方。',
          '你一离开，它就退下：没有后台服务，不占内存、不耗电，只有你在玩时的那个游戏。',
          '与模拟器相同的游戏包、相同的一键设置，只是把每一处粗糙的边角都打磨得顺滑。',
          '大多数人想要的，正是它：打开、选一款、开玩。',
          '需要 Android 5.0 或更新版本。',
        ],
        href: 'https://play.google.com/store/apps/details?id=com.whereq.ados',
        cta: '上 Google Play 获取 — $6.99',
        note: '已在 Google Play 上线：一次购买，之后的更新全部包含在内。许可证随应用一同附带，完整源代码也已公开。',
      },
    },
  },
  contact: {
    title: '联系',
    description:
      '如何就 PC Legends 联系到人——电子邮件、站点仓库、每个游戏页面上的评论区，以及把下架请求发往何处。',
    eyebrow: '联系',
    heading: '就这个归档联系到人',
    lead: 'PC Legends 是一个小项目，背后有一个真实的人。下载失效、名称有误、游戏打不开、需要下架——以下是反馈的途径，最快的排在前面。',
    channels: [
      {
        label: '电子邮件',
        value: 'whereq@gmail.com',
        href: 'mailto:whereq@gmail.com',
        note: '直达的联系方式。凡是不适合公开的事项都走这里——下架请求、授权问题，或是想发给维护者本人、而非评论区的留言。',
      },
      {
        label: '评论区',
        value: '在每个游戏页面',
        href: '/dos-games/',
        note: '每款游戏都有自己的评论区。下载 404、名称不对、终于跑通的设置办法——都应留在那款游戏的页面上，下一位读者会在那里看到。',
      },
      {
        label: '代码仓库',
        value: 'github.com/whereq/pclegends.games',
        href: 'https://github.com/whereq/pclegends.games',
        note: '本站是开源的。发现缺陷或事实有误，开一个 issue；更大的事情，开一个 discussion。页面是生成的，改一处生成器就修好了所有页面。',
      },
    ],
  },
  playground: {
    title: '游乐场',
    description:
      '运行这些游戏的两个播放器——A-DOS 与 WhereQ-DOSBox——并排放在一起，外加一份 WhereQ-DOSBox 的完整走查。',
    eyebrow: '播放器与游乐场',
    heading: '怎么跑 DOS 游戏',
    lead:
      '归档里的游戏包是 DOS 程序，需要一个播放器。这里是 WhereQ 家族的两个，接着是走进 WhereQ-DOSBox 的完整路线。',
    runTitle: '跑这些游戏的两种方式',
    walkTitle: '走一遍 WhereQ-DOSBox',
    walkIntro:
      '完整的进入路线，基于 WhereQ-DOSBox 1.0.0.28——签名 APK 就来自这一页顶上的那张卡片，不是应用商店——用的是 偷金子（Lode Runner，也就是首页展示的那款）和 决战富士山（Karateka）。从档案馆取一个游戏包、装进应用、按下 Play，就进去了；「游戏模式」会在画面上叠一层方向键和鼠标，顶栏里是一个只写字母的档案按钮和一个绿色的存档键（软盘图标），而你切换到别的应用时，模拟器仍在后台继续运行。存档把整台机器冻住——五个档位，每个都标着保存时的时间——而你自己选的那个文件夹，会在应用被卸载之后把它们保住。屏幕键盘上有一个 ⇄ 键，能把方向键和功能键在两只拇指之间对调；而手柄上的每一个按键——以及方向键本身——都能改成这个游戏真正在读的键：Action 档案的按键从四个变成六个，一个按键还能绑成 Ctrl+1 这样的组合，连 Y 与 X 也能改成别的键。前面这些图是 1.0.0.28 一步步走出来的路线，后面那些是同一条路线在更早的版本里的样子，还有几处边角至今不同。',
    walkNotes: [
      {
        title: '游戏模式要用暗号进去，也要用暗号出来',
        body:
          '在屏幕键盘上敲 ↑ ↑ ↓ ↓ ← → ← →，再敲 B 和 A，手柄就出来了——敲字母前先把 Caps Lock 打开，也就是双击 Shift：暗号看的是你实际敲出的大小写，小写的「ba」只会打进 DOS 提示符里。反过来是同一串方向键、再敲 X 和 Y，手柄就收回去——但退出暗号必须打在手柄的方向键上，而只有 Hybrid 和 Action 档案有方向键。Point & click 没有方向键，所以要先切回 Hybrid 再退出；当然，直接按手机的返回键，也能从游戏模式回到键盘。',
      },
      {
        title: '档案按钮只有一个字母，ESC 则是说给游戏的',
        body:
          '左上角那个金色按钮原来写的是 HYBRID，下面还缀着「game mode」——比按钮本身还长，窄屏手机上就被截成 HYB 配「game」。从 1.0.0.22 起，它只写一个大写字母：Hybrid 是 H，Action 是 A，Point & click 是 P。点一下轮换档案，长按打开选择器，那里会把完整的名字和字母并排列出来。顶栏另一头的 ESC 键，是把 Escape 键送进模拟出来的那台机器——就是游戏用来开自己菜单、或者取消当前操作的那个 Escape。它从来不是应用菜单，按下去应用里什么也不会弹出来；而在游戏模式里，它是屏幕上唯一的 Escape 键。',
      },
      {
        title: '存档键让你不离开游戏就能存档',
        body:
          '顶栏上那个绿色的存档键是 1.0.0.20 才有的；1.0.0.21 把它换成了软盘图标，顶栏也终于宽松了。从 1.0.0.23 起，点一下它，Save states 面板就会浮在手柄上面，游戏还在后面跑着：面板里是这个游戏的五个档位，每一行都带着自己的存档和读取按钮——档位由你挑，存进去还是读出来也由你决定。游戏还没跑起来的时候没有什么可以存档，所以按键会一直是暗的，直到游戏开始。',
      },
      {
        title: '五个档位，每个都带着它自己的时间',
        body:
          '现在存档档位有五个，不是三个。今天做的存档写着「刚刚」「12 分钟前」或者「3 小时前」；从昨天开始，它还会带上钟点——Yesterday 21:40，再往前是 Nov 25 09:12——于是同一天做的两个存档，一眼就能分出先后。',
      },
      {
        title: '键盘能让两只拇指对调位置',
        body:
          '决战富士山用方向键走路，用六个字母打斗——Q、A、Z 一列，W、S、X 一列——于是同一根拇指得同时管走位和打架。从 1.0.0.24 起，左侧键盘顶栏多了一个 ⇄ 键，就在 RMB 旁边：点一下，方向键就挪到右手拇指下面，而 Alt、Ctrl、Shift、Space、Enter 这些功能键换到左边。字母是不动的——左半边的字母仍旧在左边，这正是分体键盘的意义所在。对调之后这个键会亮着，而这次选择是按游戏记住的：这个游戏保持对调，换一个游戏又照原样。它只是双键盘布局的功能——分栏布局两边都没有字母，竖屏的单条布局也没有左右可换——所以只有在真的有的可换的时候，它才出现。',
      },
      {
        title: '按键可以改成这个游戏在读的键',
        body:
          '偷金子（Lode Runner）用 I J K L 移动，而手柄以前没法说出这件事。现在每个按键——以及方向键——都能改成游戏真正在读的键，而且按游戏记住。长按那个金色档案按钮，选择 **Remap buttons & D-pad…**，屏幕就进入改键模式：顶上写着 *Tap a button or the D-pad to remap*，能改的东西都镀着金边——改键模式开着的时候，选择器里那一行就变成 **Done remapping**，所以这个模式总有一条出去的路。点方向键，它的四个方向会一个一个列出来——把其中一个设成 **I**，方向键就切到 **CUSTOM**，每条臂都写着自己要送的键，而斜方向会同时送出相邻两个键。某个按键自己的列表里还多了一项 **⌨ Press a key…**：键盘会弹出来，你点哪个键，它就绑上哪个键；**Cancel** 会让原来的映射原封不动。方向键那个输出按钮——**ARROWS**、**NUMPAD**、**WASD**——现在多了第四种设置 **CUSTOM**，给那些用别的键走路的游戏。',
      },
      {
        title: 'Action 档案有六个按键，一个按键还能同时送出两个键',
        body:
          'Action 档案的右边原来是一个四键的菱形——FIRE、JUMP、USE、ENT——而想要更多键的游戏没有地方放。现在它是一列两行三排的六个按键：上面是 USE 与 ENT，中间是 JUMP 与 E，下面是 FIRE（还是金色，还是自动连发）与 R。有些游戏还需要按住修饰键再按另一个键：红色警戒用 Ctrl+1 编队，用 Shift+点击 排队移动，而一个键说不出这件事。改键列表里现在多了第三项 **Ctrl / Alt / Shift + key… (combo)**：勾上要一起按住的修饰键，再选基础键，这个按键就会把整套一起送出去——先按修饰键，再按那个键，然后反着松开。组合键的名字很短，比如 **C-1** 或者 **S-↵**。**Y** 与 **X** 现在也能像别的按键一样改键；回到键盘的路仍然通，因为退出的那段 Konami 暗号读的是按键本身，不是它们送出的键。',
      },
      {
        title: '键盘本身也可以改',
        body:
          '屏幕键盘同样能被改键：**File → Config → Remap keyboard keys** 会让它进入改键模式，横幅写着 *Remap: tap a key, then pick what it sends*，普通按键被点亮，而修饰键暗下去。点你想改的那个键，选它该送出什么，那个键就改写成新的样子——**Reset to default** 能把它还原。**Done**（或者返回键）退出改键模式，按键重新开始打字。这些映射和别的设置一样，按游戏记住。',
      },
      {
        title: '1.0.0.28 里，声音安静下来，也干净了',
        body:
          '这一次发布没有改功能，只改了两处声音。PC 扬声器现在直接关到零，而不是停在一个低电平上——以前关掉它会在每个哔声后面留下 -15% FS 的直流台阶，而把它走完要大约 4.5 秒，那就是每个音效后面那一声闷响。而采样率与混音器不同的声道现在重新做插值了：OPL 和 PC 扬声器是 44100 Hz，混音器是 48000 Hz，而重采样以前是每三个采样点取一个，不是插值，于是载波的高次谐波又折回音频带里，每个持续的 FM 音都发毛。应用本身没有改，也不用配置什么。存档格式同样没有变——所以早期版本写的每个存档都照常能读，而 APK 用的是同一把签名钥匙，直接盖在 1.0.0.27 上装就行。',
      },
    ],
    walk: [
      {img: '/img/playground/v2/01-playground.png', caption: '这一页顶上的 WhereQ-DOSBox 卡片：它是什么、GitHub 上的源码链接，以及 ↓ Download the APK 那个按钮——签名的构建从这里取，不是从应用商店。', portrait: true, heading: '1.0.0.28 里的路线'},
      {img: '/img/playground/v2/02-pclegends-home.png', caption: '它背后的档案馆：1,898 个 DOS 游戏包，每一个都有自己的页面——文件清单、日期、入口文件和校验值，都是从游戏包里读出来的。', portrait: true},
      {img: '/img/playground/v2/03-pclegends-bundle.png', caption: '其中一款游戏的页面——偷金子（Lode Runner），那个专偷金子的——同一个页面上就有游戏包下载，还有导入它的那条命令。', portrait: true},
      {img: '/img/playground/v2/04-launcher-icon.png', caption: '桌面上的 WhereQ-DOSBox 图标：那个 >_ 标记，以及它打开的应用。', portrait: true},
      {img: '/img/playground/v2/05-files-panel-empty.png', caption: '第一次运行：文件面板是空的，金色的 Install a bundle (.zip) 按钮就是全部的安装步骤。版本号印在面板底部——WhereQ-DOSBox 1.0.0.28。'},
      {img: '/img/playground/v2/06-picker-download.png', caption: 'Android 自己的文件选择器，停在「下载」文件夹，选中了 tou-jin-zi.zip——正是你刚从那个游戏的页面取下来的游戏包。', portrait: true},
      {img: '/img/playground/v2/07-bundle-installed.png', caption: '装好了：入口文件 LR.COM、大小，以及 Play / States / Launch… / Remove 几个按钮。应用说它会一直留着，版本号照旧印在面板底部。'},
      {img: '/img/playground/v2/08-dos-prompt.png', caption: 'DOSBox 的欢迎横幅与 C:\> 提示符，下方是屏幕键盘。'},
      {img: '/img/playground/v2/09-game-running.png', caption: '偷金子（Lode Runner）在 WhereQ-DOSBox 里跑着，四周是屏幕键盘。什么也不走网络：这个应用连联网权限都没要。'},
      {img: '/img/playground/v2/10-game-mode-hint.png', caption: '游戏模式第一次打开时会告诉你改键在哪里：每个按键——以及方向键——都能改成这个游戏在读的键。对话框后面，Hybrid 档案已经摆好了。'},
      {img: '/img/playground/v2/11-game-mode-hybrid.png', caption: '游戏模式，Hybrid 档案：八向方向键、L/R-CLICK 与轨迹球；顶栏上是带着字母 H 的金色档案按钮、绿色存档键（软盘图标），以及 ESC 键。'},
      {img: '/img/playground/v2/12-game-mode-action.png', caption: 'Action 档案：右边一列六个按键——USE、ENT、JUMP、E、金色的 FIRE 与 R——每一个都写着自己要送的键。档案按钮现在显示字母 A。'},
      {img: '/img/playground/v2/13-combo-builder.png', caption: '组合键的构造器：勾上要一起按住的修饰键——Ctrl、Alt 或 Shift——再选基础键。'},
      {img: '/img/playground/v2/14-combo-applied.png', caption: '那个按键现在送出 Ctrl+1，而且它自己就写着短名字：C-1。'},
      {img: '/img/playground/v2/15-dpad-custom.png', caption: '方向键设成 CUSTOM：按钮上写着 CUSTOM，每条臂都写着自己要送的键——向上现在是 I。'},
      {img: '/img/playground/v2/16-key-remap-modal.png', caption: '改键模式下的屏幕键盘：横幅写着 Remap: tap a key, then pick what it sends，普通按键被点亮，修饰键暗着。'},
      {img: '/img/playground/v2/17-key-remap-action.png', caption: '在 Action 档案里，手柄上的每一个按键都开同一张表：Reset to default、⌨ Press a key…、Ctrl / Alt / Shift + key… (combo)，后面是它能送的那些键——这里是 SPACE 和 ENT。'},
      {img: '/img/playground/v2/18-key-capture.png', caption: '「Press a key…」会把键盘调成捕获模式：横幅请你按一个键，而 Cancel 让原来的映射原封不动。'},
      {img: '/img/playground/v2/19-key-remap-mapped.png', caption: '六个按键被教成了 决战富士山（Karateka）读的字母——左边一列 Q、A、Z，右边一列 W、S、X——游戏就在它们后面。'},
      {img: '/img/playground/v2/20-states-slot.png', caption: '浮在运行中的游戏上的存档面板：五个档位，每一行都有自己的 Save 和 Load，也都标着保存时的时间——这里是档位 1「1 分钟前」，其余还是空的。'},
      {img: '/img/playground/v2/21-saves-offer.png', caption: '第一次保存之后，应用会问你要不要把存档再存一份到你自己选的文件夹里。'},
      {img: '/img/playground/v2/22-folder-permission.png', caption: 'Android 不会把整个「下载」文件夹交给一个应用，所以应用自己去建了一个，再向你要访问权。', portrait: true},
      {img: '/img/playground/v2/23-config-dialog.png', caption: 'Config 里的 Saves folder 对话框：文件夹已经选定，每个存档都被压缩一份存进去，而 Change folder 就是换另一个的按钮。'},
      {img: '/img/playground/v2/24-files-panel-resume.png', caption: '文件面板上多了一条绿色的 Resume——jue-zhan-fu-shi-shan · 档位 1 · 2 分钟前——所以存档撑得住离开应用，还写着自己有多老。'},
      {img: '/img/playground/01-files-panel-empty.png', caption: '全新安装：文件面板是空的，金色的「Install a bundle (.zip)」按钮开始导入。', heading: '同一条路线，在更早的版本里'},
      {img: '/img/playground/02-picker-download.png', caption: 'Android 文件选择器停在「下载」文件夹，选中了 tou-jin-zi.zip——正是 PC Legends 上 偷金子（Lode Runner）页面所链接的那个游戏包。', portrait: true},
      {img: '/img/playground/03-bundle-installed.png', caption: '安装完成：它的入口文件 LR.COM、大小，以及 Play / States / Launch… / Remove 几个按钮。'},
      {img: '/img/playground/04-notification-permission.png', caption: 'Android 只会问一次要不要允许通知——前台服务需要它，除此之外再没有别的询问。'},
      {img: '/img/playground/05-game-running.png', caption: '偷金子（Lode Runner）在 WhereQ-DOSBox 中运行，四周是屏幕键盘。'},
      {img: '/img/playground/06-files-panel-resume.png', caption: '文件面板叠在运行中的游戏上，列表上方有一条绿色的 Resume tou-jin-zi。'},
      {img: '/img/playground/07-dos-prompt.png', caption: 'DOSBox 的欢迎横幅与 C:\> 提示符，下方是屏幕键盘。'},
      {img: '/img/playground/08-game-mode-hybrid.png', caption: '游戏模式，Hybrid 档案：八向方向键、L/R-CLICK 与轨迹球；顶栏上是带着字母 H 的金色档案按钮、在手柄上打开存档面板的绿色存档键（软盘图标），以及 ESC 键。'},
      {img: '/img/playground/34-game-mode-no-game.png', caption: '同一个手柄，在一个普通的 DOS 提示符下：游戏还没开跑，没有什么可以存档，所以存档键是暗的，按下去也没有反应。'},
      {img: '/img/playground/09-game-mode-profile-picker.png', caption: '长按那个金色档案按钮就打开选择器——现在宽到每个名字都只占一行：H 是 Hybrid，A 是 Action，P 是 Point & click，还有 Remap buttons & D-pad…'},
      {img: '/img/playground/44-game-mode-remap-hint.png', caption: '游戏模式第一次打开时会告诉你改键在哪里：每个按键——以及方向键——都能改成这个游戏在读的键。'},
      {img: '/img/playground/10-game-mode-action.png', caption: 'Action 档案：左边是八向方向键，右边是 Y、X、STR，一列两行三排的六个按键——USE 与 ENT、JUMP 与 E、金色的 FIRE 与 R——然后是 Fn 和数字 1 到 9。档案按钮现在显示字母 A。'},
      {img: '/img/playground/11-game-mode-point.png', caption: 'Point & click 档案：没有方向键，换成大号的 LEFT 和 RIGHT 鼠标键，加上轨迹球。档案按钮现在显示字母 P。'},
      {img: '/img/playground/12-game-mode-remap.png', caption: '改键模式：横幅写着 Tap a button or the D-pad to remap，能改的按键镀着金边，方向键则戴上一圈金环，中间写着 TAP MAP。'},
      {img: '/img/playground/45-dpad-map-direction.png', caption: '点方向键，它的四个方向一个一个列出来——每一个都写着现在要送的键。'},
      {img: '/img/playground/46-dpad-press-a-key.png', caption: '某个方向自己的列表：应用认识的那些键，外加 ⌨ Press a key…，专门给列表里没有的键。'},
      {img: '/img/playground/47-key-capture.png', caption: '「Press a key…」会把键盘调成捕获模式：横幅请你按一个键，而 Cancel 让原来的映射原封不动。'},
      {img: '/img/playground/48-dpad-custom.png', caption: '方向键设成 CUSTOM：按钮上写着 CUSTOM，每条臂都写着自己要送的键——向上现在是 I。'},
      {img: '/img/playground/51-remap-combo-entry.png', caption: '某个按键自己的列表现在多了第三项：Reset to default、⌨ Press a key…，还有 Ctrl / Alt / Shift + key… (combo)。'},
      {img: '/img/playground/52-combo-builder.png', caption: '组合键的构造器：勾上要一起按住的修饰键——Ctrl、Alt 或 Shift——再选基础键。'},
      {img: '/img/playground/53-combo-applied.png', caption: 'R 键现在送出 Ctrl+1——而且它自己就写着短名字：C-1。'},
      {img: '/img/playground/54-y-remap.png', caption: 'Y 键被教了另一个键：它现在写着 Z，而回到键盘的路仍然通。'},
      {img: '/img/playground/13-game-mode-save-sheet.png', caption: '点一下手柄上那个绿色存档键，存档面板就浮在正在运行的游戏上面：五个档位，每一行都有自己的存档和读取，手柄还在它后面。'},
      {img: '/img/playground/14-game-mode-off.png', caption: '敲完退出的那段 Konami 暗号，回到普通键盘方向键——游戏依旧在下面运行。'},
      {img: '/img/playground/15-states-empty.png', caption: '存档面板：五个空档位。在游戏旁边按 States 就能打开。'},
      {img: '/img/playground/16-saves-offer.png', caption: '第一次保存之后，应用会问你要不要把存档再存一份到你自己选的文件夹里。'},
      {img: '/img/playground/17-folder-permission.png', caption: 'Android 不会把整个「下载」文件夹交给一个应用，所以应用自己去建了一个，再向你要访问权。', portrait: true},
      {img: '/img/playground/18-files-panel-resume-slot.png', caption: '文件面板上多了一条 Resume：tou-jin-zi · slot 1 · just now。'},
      {img: '/img/playground/19-states-slot.png', caption: '档位 1「2 分钟前」，另外两个昨天做的存档写着「Yesterday 10:00」和「Yesterday 20:00」——新旧一眼就分得出来。Load 会把整台机器放回它离开时的样子。'},
      {img: '/img/playground/20-settings.png', caption: '设置对话框，以及指向你所选文件夹的那一行 Saves folder。'},
      {img: '/img/playground/21-saves-folder.png', caption: '选定了文件夹之后，每个存档都会被压缩一份进去，就放在游戏旁边。'},
      {img: '/img/playground/22-saves-folder-unset.png', caption: '没有选文件夹时，存档只留在应用自己的存储里——卸载应用，它们就一起没了。'},
      {img: '/img/playground/23-durable-folder-contents.png', caption: '应用被卸载之后，手机上那个文件夹里的东西还在。游戏还在，因为它从来就不在应用里面。', portrait: true},
      {img: '/img/playground/24-restore-games-offer.png', caption: '应用翻过那个文件夹，把没装上的东西问你要不要装回来。'},
      {img: '/img/playground/25-games-restored.png', caption: 'Restored 1 game(s). Your saves are ready.'},
      {img: '/img/playground/26-states-restored-slot.png', caption: '装回来的档位仍然写着「4 分钟前」「Yesterday 10:00」和「Yesterday 20:00」。卸载之前做的存档，依然记得自己是什么时候做的。'},
      {img: '/img/playground/27-keyboard-symbols.png', caption: '屏幕键盘的符号层，#+= 键亮着。'},
      {img: '/img/playground/28-keyboard-functions.png', caption: '功能键层，Fn 键亮着——F1 到 F12。'},
      {img: '/img/playground/42-keypad-swap-normal.png', caption: '双键盘布局下的屏幕键盘：左侧键盘顶栏、RMB 旁边就是 ⇄ 键——方向键在左手拇指下面，功能键在右手下面。'},
      {img: '/img/playground/43-keypad-swap-swapped.png', caption: '点一下 ⇄ 之后：方向键挪到了右手拇指下面，功能键换到了左边，键亮着——字母还在原来的位置。'},
      {img: '/img/playground/49-keyboard-remap-mode.png', caption: '改键模式下的键盘：Remap: tap a key, then pick what it sends，普通按键被点亮，修饰键暗着。'},
      {img: '/img/playground/50-keyboard-remap-mapped.png', caption: 'j 键现在送出空格——而且它自己就写着这件事。'},
      {img: '/img/playground/29-launcher-home.png', caption: '桌面上的 WhereQ-DOSBox 图标：装好之后，你就是这样找到它的。', portrait: true},
      {img: '/img/playground/30-app-info.png', caption: 'WhereQ-DOSBox 的 Android 应用信息页。', portrait: true},
      {img: '/img/playground/31-running-in-background.png', caption: '「Playing tou-jin-zi — tap to return」通知：让机器在你切到别的应用时仍驻留的那个服务。', portrait: true},
      {img: '/img/playground/32-tap-to-return.png', caption: '点通知回到游戏。模拟器一直没有停。'},
      {img: '/img/playground/33-narrow-18x9.png', caption: '在 18:9 的屏幕上，字母键会变窄；方向键和动作键还是原来的大小。'},
    ],
  },
  whatsNew: {
    title: '最新动态',
    description:
      'PC Legends 的每一次改动，最新的排在最前——播放器、页面、政策，还有底下的那些事——从档案馆在 2026 年 11 月 24 日开张那天算起。',
    eyebrow: '变更记录',
    heading: '本站的最新动态',
    lead:
      '这个站点是一件一直在做的事，而这里是做这件事的记录：改了什么、什么时候改的、改在了哪里。从档案馆开张那天起，最新的排在最前。',
    entries: [
      {
        date: '2026-12-18',
        dateLabel: '2026年12月18日',
        title: '又添 990 款游戏：经典名作、芬兰自制游戏和 Showcase 精选',
        body:
          '游戏架从 2,603 款增加到 3,593 款。新页面来自互联网档案馆的另外三个合集。MS-DOS Games 库里下载最多、本站还没有的游戏这次都收进来了：The Secret of Monkey Island（猴岛小英雄）、Full Throttle、Sid Meier’s Civilization（文明）和 Pirates!、SimCity Classic、Transport Tycoon Deluxe、Dungeon Keeper、X-Wing 和 TIE Fighter、Zork 一至三代、Phantasmagoria，还有 Carmen Sandiego 系列。Finnish DOS games 合集带来了 123 款芬兰人自己做的游戏，其中有 Tapan Kaikki 和 Pekka Kana。其余的来自 MS-DOS Showcase。体育类增加得最多，从 37 款变成 216 款。每一款收进来之前都看过一遍：本站已有的游戏、只能在 Windows 上运行的、成人内容，以及借用别家公司角色的同人仿作，都没有收。混在游戏里的 34 个程序，比如 Norton Commander、Kid Pix 和 Mavis Beacon Teaches Typing，放到了软件架上。芬兰游戏在档案馆没有配置模拟器，所以它们的页面提供下载和 Android 上的运行方式，不提供浏览器内游玩。顺带修正了一处错误：应用程序和文本编辑器的页面原先都说自己来自共享软件库，现在每一页写的都是它真正所在的合集。',
        link: {label: '打开体育类', href: '/dos-games/#sports'},
      },
      {
        date: '2026-12-18',
        dateLabel: '2026年12月18日',
        title: '软件架翻了一倍：又添 396 个程序，以及新的「通信与网络」分类',
        body:
          'DOS 软件架现在有 784 个程序。新增的 396 个来自互联网档案馆的另外两个库——MS-DOS 应用程序和文本编辑器——大名鼎鼎的和默默无闻的都有：Microsoft Word 5.5、WordPerfect、Quicken、Turbo C、Turbo Pascal、QBasic、Procomm Plus、Lynx 和 Arachne 网页浏览器、PC Paintbrush、XTree、UCDOS（希望汉字系统），还有四十二个文本编辑器。新开的「通信与网络」分类，收的是终端程序、BBS 和分组无线电程序、浏览器，以及业余无线电爱好者的六十来个摩尔斯电码练习程序。每一项在收进来之前都看过一遍：需要 Windows 的程序、操作系统本身和电影预告片都没有收，架上只有直接在 DOS 上运行的东西。另外有一款 QBasic 写的冒险游戏 Pruebas 加入了游戏目录。',
        link: {label: '打开「通信与网络」', href: '/dos-software/#communications'},
      },
      {
        date: '2026-12-17',
        dateLabel: '2026年12月17日',
        title: '软件页面不再把程序叫作游戏',
        body:
          'DOS 软件架上的页面，有几处沿用了游戏页面的说法，中文里尤其明显：压缩包叫「游戏包」，第一节的标题问「这是一款什么游戏」，A-DOS 那一栏说「在 Android 上玩」，页面底部列的是「同类游戏」。现在程序的页面在这些地方都改成了程序和软件的说法，中英文都一样——按钮写的是「在 Android 上运行」，底部是「同类软件」。档案馆自己的介绍照原文引用，不做改动。',
        link: {label: '看看 Fractint 的页面', href: '/dos-software/fractint/'},
      },
      {
        date: '2026-12-17',
        dateLabel: '2026年12月17日',
        title: '704 款共享软件游戏，以及一个给其他 DOS 程序的新架子',
        body:
          '这个归档有了第二个来源：互联网档案馆的 MS-DOS 共享软件库——共享软件时代那些当年就允许自由复制、传给别人的软件。其中 704 款游戏加入了游戏目录——Crystal Caves、Ken’s Labyrinth、Jetpack、Scorched Earth 以及几百款别的——它们也会出现在原有游戏旁边的「同类游戏」列表里。另外新开了一个架子「DOS 软件」，收的是同一个库里不是游戏的 388 款程序：磁盘工具与诊断程序、编辑器、记账和预算软件、绘图程序、音乐编辑器和辅导软件。每个页面都根据互联网档案馆对这款程序公开的信息写成——它的条目记录，以及它对 zip 内文件的清单——引用档案馆自己的介绍，附上在那里用浏览器直接运行的链接，下载则直接来自 archive.org。没有任何东西被复制到本站。',
        link: {label: '打开软件架', href: '/dos-software/'},
      },
      {
        date: '2026-12-17',
        dateLabel: '2026年12月17日',
        title: '每个游戏页面都链接到八款同类游戏',
        body:
          '现在每个游戏页面靠近底部都有一个「同类游戏」列表：目录里挨着它的八款游戏，同一类、年代也相近。以前进入游戏页面的唯一途径是目录——一张 1,898 个链接的列表；现在每款游戏都被另外大约八款游戏链接着，喜欢某一款的读者有了下一个去处——搜索引擎也是，此前它只在站点地图里发现了将近一千个这样的页面，还没去读它们。',
        link: {label: '打开目录', href: '/dos-games/'},
      },
      {
        date: '2026-12-17',
        dateLabel: '2026年12月17日',
        title: '可以支持这个归档了',
        body:
          '现在有一个页面写明怎样支持 PC Legends，每个页面的顶栏都多了一个「☕ 支持」按钮通往那里。每个游戏页面靠近底部有一张小卡片指向同一个地方，页脚也是。支持页面列出了可以出力的地方——目前是 Buy Me a Coffee，爱发电等平台随后就到——钱用在哪里，以及不花钱也同样有帮助的方式。网站照旧免费，不需要账号，也没有任何内容被扣着；这些平台都在新标签页打开，这些页面本身不加载它们的任何东西。',
        link: {label: '打开支持页面', href: '/support/'},
      },
      {
        date: '2026-12-17',
        dateLabel: '2026年12月17日',
        title: '每个游戏页面都写明了在哪儿玩，评论区也回来了',
        body:
          '游戏页面现在会告诉你怎样在手机上玩这款游戏。下载按钮旁边多了一个「在 Android 上玩」按钮，页面底部还有一段关于 A-DOS 的简短说明——它是 Google Play 上的成品播放器：下载 zip、导入、按 Play，屏幕上铺一个手柄，按键可以改。评论区也回来了：每个游戏页面、游戏目录和已通关书架的底部都有一个评论区，存为一条公开的 GitHub Discussion。whereq@gmail.com 这个地址照旧留着，给不适合公开的事情。隐私政策用中英文写明了评论是什么、存在哪里、怎样删除。',
        link: {label: '读隐私政策', href: '/privacy/'},
      },
      {
        date: '2026-12-16',
        dateLabel: '2026年12月16日',
        title: '游乐场现在照着 1.0.0.28 的走法走',
        body:
          '游乐场那一页还写着走查基于 WhereQ-DOSBox 1.0.0.26，配的也是那一版当时的图。前面二十四张图换成了 1.0.0.28 一步步走出来的路线：从这一页顶上的卡片下载签名 APK、装上游戏包、游戏跑起来、手柄、六个被教成 决战富士山（Karateka）所读字母的按键、存档面板、存档文件夹，以及那条写着自己有多老的 Resume。版本号就印在应用印它的地方——文件面板底部写着 WhereQ-DOSBox 1.0.0.28。后面那四十五张旧图留着，排在更早的版本里，并且加了一个标题说明这一点。另外还补了一条关于 1.0.0.28 本身的说明：哔声后面那一声闷响没有了，持续的 FM 音也不再发毛。',
        link: {label: '读游乐场那一页', href: '/playground/'},
      },
      {
        date: '2026-12-16',
        dateLabel: '2026年12月16日',
        title: '游乐场的说明不再露出格式符号，决战富士山的按键也改对了',
        body:
          '游乐场页面上的说明把自己的格式符号也印了出来：该按的键显示成 **CUSTOM**、**C-1**，连星号一起；横幅上的原话夹在单个星号中间。现在它们是粗体和斜体，中英文都是。另外，讲 ⇄ 键的那一段还写着决战富士山用 a s d x 出拳——这个错误在游戏自己的页面上 12 月 12 日就已经改掉了。现在它写的是游戏真正读的键：方向键走路，Q、A、Z、W、S、X 打斗。',
        link: {label: '读游乐场那一页', href: '/playground/'},
      },
      {
        date: '2026-12-15',
        dateLabel: '2026年12月15日',
        title: '广告位关掉了',
        body:
          '三个广告位——首页、目录页和游戏页正文的末尾——不再渲染。Google 还没有批准本站投放广告，所以这三个位置本来也一直是空的；页面里的加载脚本仍然保留，审核仍然读得到广告代码。等站点通过审核，它们会再打开。',
      },
      {
        date: '2026-12-15',
        dateLabel: '2026年12月15日',
        title: '哔声后面那一声闷响没有了',
        body:
          'WhereQ-DOSBox 1.0.0.28 发布了，这一版全是声音。模拟器核心里两处修复。第一，PC 扬声器现在关掉时直接归零，而不是停在方波的低电平：关扬声器以前会留下一个 -15% FS 的直流台阶，而把它走完要大约 4.5 秒——那就是每个音效后面那一声闷响。第二，采样率与混音器不同的声道现在重新做插值了——OPL 和 PC 扬声器是 44100 Hz，混音器是 48000 Hz，而重采样以前是每三个采样点取一个，不是插值，于是载波的高次谐波又折回音频带里，每个持续的 FM 音都发毛。app 本身没有改，也不用配置什么；APK 直接盖在 1.0.0.27 上装就行。',
      },
      {
        date: '2026-12-15',
        dateLabel: '2026年12月15日',
        title: 'Play 商店上那个 app 现在读硬件键盘了',
        body:
          'A-DOS 1.0.1.5 是 Google Play 上那个终于读得懂你自带键盘的版本。在 1.0.1.5 之前，蓝牙或 USB 键盘可以接上 A-DOS，键盘会亮起来，但在它上面按下的键从来没有到达过模拟器：SDL2 的 Android 后端只喂 IME，原生那一侧从来收不到硬件按键事件。从 1.0.1.5 起，这些键被转发进了 DOSBox——Android 的键码变成 DOSBox 的键名，键名通过屏幕键盘本来就在用的那张表变成 SDL 扫描码，扫描码被推进模拟器的事件队列。Shift、Ctrl 和 Alt 跟着键一起走，按住的键不会被按两次，数字键盘则和屏幕键盘一样听 guest 的 Num Lock。在签名的构建上量过：guest 自己的命令行里，硬件键在改动之前什么也不打，改动之后打出了自己的字符，命令行读作 C:\\>a6。这就是真人快打的故事，一句话说完：标题画面要 F1，而 F1 不在屏幕键盘的键面上。真人快打那一页现在用两种语言都写明了这件事：硬件键盘在 Play 商店的成品应用里同样有效，从 1.0.1.5 起。',
        link: {label: '读真人快打那一页', href: '/dos-games/mortal-kombat/'},
      },
      {
        date: '2026-12-15',
        dateLabel: '2026年12月15日',
        title: 'Play 商店上那个 app 也会自己给 guest 打开 Num Lock',
        body:
          'A-DOS 1.0.1.4 上架 Google Play 了，它带着 WhereQ-DOSBox 1.0.0.27 已经发出去的那个修复：芯片切到 NUMPAD 的时候，往 guest 里发一个 Num Lock，小键盘直接就是数字的形式，读者什么也不用按——而 app 只在它认为标志是关的时候才发这个键，所以已经能用的键盘不会被再关掉一次。在签名的构建上量过：guest 自己的命令行里，切换之前小键盘的 6 什么也不打，切换之后打出的是 6，命令行读作 C:\\>BAa6；而在偷金子（Lode Runner）里按住 NUMPAD 右，跑步的人踩着金子走了过去，得分从 00000000 变成 00000250，关卡一动没动，小人计数还是 001。偷金子那一页现在用两种语言都写明了这件事：会自己给 guest 打开 Num Lock 的，不只是那个开源的播放器，还有 Play 商店里的成品应用，从 1.0.1.4 起。',
        link: {label: '读偷金子那一页', href: '/dos-games/tou-jin-zi/'},
      },
      {
        date: '2026-12-13',
        dateLabel: '2026年12月13日',
        title: 'app 自己给 guest 打开 Num Lock',
        body:
          'WhereQ-DOSBox 1.0.0.27 发布了，偷金子（Lode Runner）那一页的第二个开关就此关上。由 app 启动的 DOS 机器，BIOS 的 Num Lock 标志是关的，所以小键盘进来是方向键那种形式——而这个游戏在比对绑定之前会把那种形式换成自己的菜单码，方向盘看上去就像坏了。现在，芯片切到 NUMPAD 的时候，app 会往 guest 里发一个 Num Lock，小键盘立刻就是数字的形式，游戏也就读到了。在正式发布的 app 上量过：guest 自己的命令行里，切换之前小键盘键什么也不打，切换之后打出的是数字，按住 NUMPAD 右则是一串数字。app 只在它认为标志是关的时候才发这个键，所以已经能用的键盘不会被再关掉一次。页面上现在写明了这件事——留给读者的只剩游戏自己那个输入开关，Esc 菜单里的 K(eyboard / J(oystick 槽。',
        link: {label: '阅读 Lode Runner 这一页', href: '/dos-games/tou-jin-zi/'},
      },
      {
        date: '2026-12-12',
        dateLabel: '2026年12月12日',
        title: 'Lode Runner 走起来了，页面上看得见',
        body:
          '偷金子（Lode Runner）这一页说了小键盘才是控制方式，却拿不出它走动的画面。现在拿得出来了：四张新图，是在 WhereQ-DOSBox 1.0.0.26 的模拟器上拍的——第一关，角色站在最底下一行的最左边；按住手柄的 NUMPAD 右 1.8 秒；同一个角色往右 693 像素，身后的关卡一动没动，它走的时候砖块、梯子和金子都不动。同一时间按住、芯片切到 ARROWS、再切到 WASD，角色移动 0 像素。页面上还放了游戏自己的按键设置页面，那上面写着 Key to MOVE RIGHT is <6 num>；也说了方向盘给不了这个游戏的那一个方向：MOVE LEFT 是空格键，不是小键盘的 4。还点名了那个让小键盘看着像坏掉的坑：游戏不听键盘的时候，app 发过去的键一个都不管用——量了六种输入，每一种都移动 0 像素——而游戏自己的姓名栏一个字母都不收，连用 Android key event 注入的字母也不收，那正是真实键盘走的同一条路。',
        link: {label: '阅读 Lode Runner 这一页', href: '/dos-games/tou-jin-zi/'},
      },
      {
        date: '2026-12-12',
        dateLabel: '2026年12月12日',
        title: 'Lode Runner 走的是小键盘，不是方向键',
        body:
          '偷金子（Lode Runner）这一页原来让读者把手柄留在 ARROWS，这个设置是错的：这个游戏从小键盘取键。读程序就知道——LR.COM 只认扫描码 0x47–0x50，也就是小键盘那一段；不带 ASCII 的键——方向键就是不带——会先被换成菜单码。现在页面把这件事说清楚，也点出是哪个控件发这些键：方向盘的 NUMPAD 模式；还说明方向键是干什么的——它们只调游戏自己菜单里的 gamespeed 那一行，别的什么都不动。图也在 WhereQ-DOSBox 1.0.0.26 里重拍了一遍，手柄模式，方向盘下面那块芯片写着 NUMPAD；原来那张带屏幕键盘的图没有了，因为屏幕键盘根本发不出小键盘键。',
        link: {label: '阅读 Lode Runner 这一页', href: '/dos-games/tou-jin-zi/'},
      },
      {
        date: '2026-12-12',
        dateLabel: '2026年12月12日',
        title: '决战富士山有了六个打斗键',
        body:
          '决战富士山（Karateka）这一页把操作写错了：这个游戏用六个字母键打斗——Q、A、Z 和 W、S、X——不是四个。现在页面一个按键一个按键地讲清楚怎样把这六个键教给手柄的 Action 档案，并配上一张教好之后的截图，于是左拇指走路，右拇指打斗。偷金子（Lode Runner）在已通关的书架上也有了封面，那张卡片原来显示的是一张坏掉的图。',
        link: {label: '阅读决战富士山这一页', href: '/dos-games/jue-zhan-fu-shi-shan/'},
      },
      {
        date: '2026-12-12',
        dateLabel: '2026年12月12日',
        title: '本站适配了手机屏幕',
        body:
          '在手机上，搜索按钮压在「中」按钮上面，中文站只能从菜单里进去；现在 EN、中和搜索在任何宽度下都并排显示。每一个游戏页面都比手机屏幕宽——DOS 屏幕上的一行长字把它撑了出去——于是整页可以左右滑动；现在那一行会折行。页脚也不再钉在手机屏幕底部挡住内容，而是放在页面的末尾。',
      },
      {
        date: '2026-12-12',
        dateLabel: '2026年12月12日',
        title: '本站开始统计读者',
        body:
          'PC Legends 现在运行 Google Analytics，因此知道有多少人读了哪些页面、来自哪些国家——而不是他们是谁。在欧洲经济区、英国和瑞士，在你于 Google 的同意信息中同意之前不会存储任何东西，那和广告用的是同一条信息。隐私政策写明了记录什么、保留多久，以及如何退出。',
        link: {label: '阅读隐私政策', href: '/privacy/'},
      },
      {
        date: '2026-12-11',
        dateLabel: '2026年12月11日',
        title: 'Action 档案多出两个按键，一个按键还能送出 Ctrl+1',
        body:
          'WhereQ-DOSBox 1.0.0.26 发布了。手柄的 Action 档案从四个按键变成六个——USE 与 ENT、JUMP 与 E、金色的 FIRE 与 R——一个按键可以绑成「修饰键 + 键」的组合（红色警戒用 Ctrl+1 编队那样的组合），Y 与 X 也能像别的按键一样改键，档案与改键对话框也宽到每个名字都只占一行。指南同步跟上：新增四张组合键构造器与改键后的画面，另外两张界面变了的重拍自 1.0.0.26 的正式签名版 APK——就是大家下载的那一个。',
      },
      {
        date: '2026-12-10',
        dateLabel: '2026年12月10日',
        title: '手柄可以学会这个游戏在读的键',
        body:
          'WhereQ-DOSBox 的指南已按 1.0.0.25 版逐条核对：每个按键——以及方向键——都能改成游戏真正在读的键，给那些用别的键走路的游戏准备了 CUSTOM 方向键，给列表里没有的键准备了「按一个键」的捕获，屏幕键盘本身也能从 File → Config 改键。画面是新的，其中两张已经过时的也重拍了，而且九张全部出自 1.0.0.25 的正式签名版 APK——就是大家下载的那一个。',
      },
      {
        date: '2026-12-10',
        dateLabel: '2026年12月10日',
        title: '又两款游戏通关了',
        body:
          '决战富士山（Karateka）和偷金子（Lode Runner）现在都有了自己的页面：手写的，照片也是模拟器上拍的——那个能在两只拇指之间对调方向键与功能键的 ⇄ 键，还有游戏自己留着的速度，它藏在 Esc 后面，从 1 到 9。两款都上了已通关的那一架。',
      },
      {
        date: '2026-12-10',
        dateLabel: '2026年12月10日',
        title: '走查又一次跟上了应用',
        body:
          'WhereQ-DOSBox 的指南已按 1.0.0.24 版逐条核对：键盘上多了那个能在两只拇指之间对调方向键与功能键的 ⇄ 键，Save states 面板会滚动、最后一个档位够得着，画面也都出自这一版。',
      },
      {
        date: '2026-12-09',
        dateLabel: '2026年12月9日',
        title: 'A-DOS 已上架 Google Play',
        body:
          '成品播放器现在在商店上了：一键即可安装，6.99 美元一次买断，之后的更新全部包含在内，许可证随应用一同附带，完整源码也公布在旁。游乐场多了一个通往商店的按钮——两个播放器的按钮也终于排在同一条线上了。',
        link: {label: '打开游乐场', href: '/playground/'},
      },
      {
        date: '2026-12-05',
        dateLabel: '2026年12月5日',
        title: '一份说人话的隐私政策',
        body:
          '重写成说清楚这个站点是什么、又不做什么：它自己并不托管任何文件，所链接的存档都在别处，而联系人的唯一方式是一封邮件。评论组件也随之撤下——原本放着它的页面，现在放的是那个地址。',
        link: {label: '阅读隐私政策', href: '/privacy/'},
      },
      {
        date: '2026-12-01',
        dateLabel: '2026年12月1日',
        title: '有意义的日期',
        body:
          '站点地图现在会写上每个页面最后改动的那一天，爬虫因此能分清哪些页面从不动、哪些动过。隐私政策也补上了同意信息框到底会做什么——用两种语言写清楚，然后才去问。',
      },
      {
        date: '2026-12-01',
        dateLabel: '2026年12月1日',
        title: '走查跟着应用走',
        body:
          'WhereQ-DOSBox 的指南已按 1.0.0.23 版逐条核对：存档按钮确实打开它所说的那几个存档，画面也都出自这一版。',
      },
      {
        date: '2026-11-29',
        dateLabel: '2026年11月29日',
        title: '游乐场',
        body:
          '原本的资源页变成了游乐场——两个播放器并排、WhereQ-DOSBox 的完整走查，以及这些游戏包所来自的中文 DOS 合集。旧地址仍然会回应，并指向这里。',
        link: {label: '打开游乐场', href: '/playground/'},
      },
      {
        date: '2026-11-28',
        dateLabel: '2026年11月28日',
        title: 'Cloudflare、搜索，以及写信的入口',
        body:
          'GitHub Pages 退役，站点迁到 Cloudflare Workers，域名和证书一并跟着走。导航栏里多了一个搜索框，站点多了联系页，页面也开始向搜索引擎输出结构化数据。',
      },
      {
        date: '2026-11-27',
        dateLabel: '2026年11月27日',
        title: 'WhereQ-DOSBox 的走查',
        body:
          '三十四张画面取自正式签名的 APK——文件选择器、安装、权限、游戏运行、存档面板——并附上指南自己的笔记：存档按钮、五个档位，以及每个档位上记着的时间。',
        link: {label: '去看走查', href: '/playground/'},
      },
      {
        date: '2026-11-26',
        dateLabel: '2026年11月26日',
        title: '终端式的改版',
        body:
          '整站重做成一台 DOS 终端：目录、游戏页、指南、游乐场。琥珀配黑，等宽网格，每一页都按屏幕的样子来排。',
      },
      {
        date: '2026-11-25',
        dateLabel: '2026年11月25日',
        title: '每款游戏的英文原名',
        body:
          '一款游戏当初以英文名发行时，它的页面现在会写上那个名字——是照着游戏包核对出来的，不是猜的；核对不上的就不写。中文页面则在音译旁边保留原名。',
      },
      {
        date: '2026-11-24',
        dateLabel: '2026年11月24日',
        title: '档案馆开张',
        body:
          'pclegends.games 带着 DOS 游戏档案馆上线：1,898 个游戏包，每一个都是从 zip 里读出来的——标题、入口、里面的文件、大小和校验值——下载就放在同一个页面上。',
        link: {label: '打开游戏目录', href: '/dos-games/'},
      },
    ],
    footerTitle: '过时了？',
    footerText:
      '如果这里有什么已经不再成立，或者哪一次改动没有被写下来，说一声，就会改。',
  },
  moved: {
    title: '已改名',
    eyebrow: '已改名',
    heading: '这个页面现在是游乐场',
    body: '资源页面改了名。它原本装着的东西——两个播放器、WhereQ-DOSBox 的走查，以及收集游戏包的那几个中文合集——现在都在游乐场上了。',
    cta: '进入游乐场',
  },
  support: {
    title: '支持本站',
    description:
      'PC Legends 免费，不需要账号，没有付费墙。如果它对你有用，这里写着怎样为域名、托管和玩通游戏所花的时间出一份力。',
    eyebrow: '支持',
    heading: '让这个归档继续运转',
    lead: '这里每一页都免费看，每一个下载都免费拿。不需要账号，没有付费墙，目前也没有广告。如果这个归档帮你省了时间——或者让你找回了一款早已忘记的游戏——可以在这里表示一下。',
    waysTitle: '支持的方式',
    platformNotes: {
      buymeacoffee: '一次性或按月请一杯咖啡。银行卡、Apple Pay 或 Google Pay，不需要注册。',
      kofi: '一次性打赏，平台不从中抽成。银行卡或 PayPal。',
      github: '给常用 GitHub 的读者：一次性或按月赞助，用 GitHub 账号结算。',
      afdian: '给国内读者：微信支付或支付宝，一次性或按月都可以。',
    },
    open: '前往',
    whyTitle: '钱用在哪里',
    why: [
      '域名和托管，让每一个游戏页面和它的下载一直在线。',
      '把一款游戏玩通、找到能用的启动文件和按键、再把它写下来所花的时间——[已通关书架](/played/)上的页面最费工夫。',
      '播放器：[WhereQ-DOSBox](/playground/) 是开源的，它的安装包免费。',
    ],
    otherTitle: '同样有帮助的其他方式',
    other: [
      '把一款游戏跑起来了，而它的页面没写？在页面底部留条评论——下一位读者会看到。',
      '发现下载坏了或者信息写错了？写信到 [whereq@gmail.com](mailto:whereq@gmail.com)。',
      '告诉一个还记得这些游戏的人。',
    ],
  },
  notFound: {
    eyebrow: '找不到页面',
    command: 'TYPE THIS-PAGE.HTM',
    badCommand: 'Bad command or file name',
    heading: '这个地址下没有页面',
    body: '链接可能已经失效，或者地址敲错了。归档里的东西都还在——从首页开始，或者直接去目录看看。',
    ctaHome: '回到首页',
    ctaCatalogue: '打开目录',
  },
};

/** The copy for every language the site ships. */
export const SITE_COPY: Record<string, SiteCopy> = {
  en,
  'zh-CN': zhCN,
};
