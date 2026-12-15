/**
 * The games that have been played through on an emulator.
 *
 * Every page here is a game that runs on WhereQ-DOSBox, the DOS emulator in
 * the WhereQ Universe. Each page carries four things:
 *
 *   · the bundle to download, with its checksum
 *   · the setup the game needs — some launch straight, some do not
 *   · how to actually play it, keys and screens included
 *   · the licence notice, on every page, without exception
 *
 * The setup and the controls were worked out on an Android emulator running
 * WhereQ-DOSBox, not written from memory. Where a step is a guess, it is not
 * on the page; where a step was tested, it is.
 *
 * The other 1 891 games in the archive are generated from their bundles
 * instead — see `scripts/generate-dos-games.py`. This file holds the seven
 * that were written by hand.
 *
 * This file holds content, not layout. The layout lives in
 * `src/components/DosGames/`.
 */

import {AtlasEntry, AtlasGroup, AtlasSection} from './atlas-types';

/** The introduction to the shelf of played games. */
export const PLAYED_INTRO: AtlasSection[] = [
  {
    title: 'What this shelf is',
    blocks: [
      {
        kind: 'paragraph',
        text: 'A shelf of DOS games, each one documented the way a person who has just installed it would want it read: here is the bundle, here is exactly what you have to do to start it, and here is what every key does.',
      },
      {
        kind: 'paragraph',
        text: 'Most of these games just start: import the bundle into WhereQ-DOSBox — the DOS emulator built natively for Android, one page away in the Universe — or into A-DOS, and press Play. When a bundle holds more than one program, the Launch button lets you pick any command inside it and run that one instead; you can usually tell which it is from the names in the bundle.',
      },
      {
        kind: 'paragraph',
        text: 'The pages on this shelf are the ones where the whole route in is written out — the file to start, the key that opens the menu, the screen behind it. You rarely need that much; but when a game will not start, its page is where to ask — write to whereq@gmail.com — and WhereQ Universe is always here to help.',
      },
    ],
  },
  {
    title: 'How to read a game page',
    blocks: [
      {
        kind: 'paragraph',
        text: 'Each page runs in the same order: what the game is, the download with its checksum, the setup in WhereQ-DOSBox, how to play it, what is inside the bundle, and where every fact came from. The download comes first on purpose — the page is worth little if the reader has to hunt for the file.',
      },
      {
        kind: 'paragraph',
        text: 'Every page also carries a notice about the download. If a step does not work on your device, or you know a shorter way in, say so — write to whereq@gmail.com.',
      },
    ],
  },
  {
    title: 'The whole archive',
    blocks: [
      {
        kind: 'paragraph',
        text: 'The shelf above is where the way in is written out in full. The catalogue behind it holds every game in the archive — one page each, with the facts read out of the bundle itself, the download, and the setup the bundle\'s own shape implies. Press Play on any of them; if anything needs saying about a game, write to whereq@gmail.com and say it.',
      },
      {
        kind: 'paragraph',
        text: 'The catalogue sorts the games into categories — action, role-playing, simulation, strategy and the rest — read off the manifest of the project the bundles were mirrored from and the descriptions that project publishes. A game can be in more than one category, and where it is, it is listed under both.',
      },
      {
        kind: 'links',
        items: [
          {
            label: 'Open the catalogue — every DOS game in the archive',
            href: '/dos-games/',
            external: false,
          },
        ],
      },
    ],
  },
  {
    title: 'About the downloads',
    blocks: [
      {
        kind: 'paragraph',
        text: 'The archives on these pages are published for study, communication and preservation only. They are the work of their authors and publishers, who hold the rights in them; publishing one here claims none of those rights and waives none of them.',
      },
      {
        kind: 'paragraph',
        text: 'If you believe a download here breaks a licence, a copyright or any other right, tell us and we will take it down. The same goes for a bundle that is missing something — write to us and it will be replaced.',
      },
    ],
  },
];

/**
 * The groups of the shelf — the first letter of each game's name.
 *
 * The shelf holds the games that have been played through on an emulator.
 * The other 1 891 games in the archive have their own pages in the catalogue
 * at /dos-games/, which sits outside the Atlas so that its rail does not
 * carry a thousand entries on every page of the site.
 */
export const PLAYED_GROUPS: AtlasGroup[] = [
  {
    id: 'j',
    title: 'J — names that start with “J”',
    blurb: 'The games on this shelf whose name begins with J.',
  },
  {
    id: 'm',
    title: 'M — names that start with “M”',
    blurb: 'The games on this shelf whose name begins with M.',
  },
  {
    id: 's',
    title: 'S — names that start with “S”',
    blurb: 'The games on this shelf whose name begins with S.',
  },
  {
    id: 't',
    title: 'T — names that start with “T”',
    blurb: 'The games on this shelf whose name begins with T.',
  },
  {
    id: 'y',
    title: 'Y — names that start with “Y”',
    blurb: 'The games on this shelf whose name begins with Y.',
  },
];

export const PLAYED_GAMES: AtlasEntry[] = [
  {
    id: 'sanguo-yingjie-zhuan',
    collection: 'dos-games',
    name: '三国志英杰传',
    nameEn: 'Romance of the Three Kingdoms: Heroic Legend',
    nameEnSource: 'published',
    role: 'The Strategy RPG',
    tagline: "KOEI's 1995 war-and-campaign classic — and the one that will not start unless you tell it how.",
    logo: '/img/dos-games/sanguo-yingjie-zhuan.svg',
    wiki: {title: 'Romance of the Three Kingdoms (video game series)', url: 'https://en.wikipedia.org/wiki/Romance_of_the_Three_Kingdoms_(video_game_series)'},
    wikiZh: {title: '三國志英傑傳', url: 'https://zh.wikipedia.org/wiki/%E4%B8%89%E5%9C%8B%E5%BF%97%E8%8B%B1%E5%82%91%E5%82%B3'},
    accent: '#A31621',
    group: 's',
    related: ['whereq-dosbox'],
    summary:
      'The 1995 KOEI strategy RPG in its Traditional Chinese DOS release. You play Liu Bei, gathering officers and holding the line against Dong Zhuo and the Cao Wei campaign that follows. It is the one game on this shelf that refuses to start when you press Play — it needs a different launcher, and the page says which one.',
    status: '1995',
    url: 'https://dos-bin.zczc.cz/%E4%B8%89%E5%9B%BD%E5%BF%97%E8%8B%B1%E6%9D%B0%E4%BC%A0.zip',
    facts: [
      {label: 'Developer', value: 'KOEI CO., LTD'},
      {label: 'Publisher', value: 'KOEI CO., LTD — Taiwan release by 第三波 (Soft-World)'},
      {label: 'Published', value: '1995'},
      {label: 'Platform', value: 'MS-DOS'},
      {label: 'Genre', value: 'Strategy RPG (S-RPG)'},
      {label: 'Language', value: 'Traditional Chinese (Big5)'},
      {label: 'Entry point', value: 'REKO3.COM — not MAIN.EXE'},
      {label: 'Bundle', value: '60 files · 3,461,749 bytes'},
    ],
    capabilities: [
      'A campaign map: you move Liu Bei and the officers who have joined you between cities, and each move leads to a battle.',
      'Officers who join you, level up, and carry the treasure and horses you give them — the treasure in particular changes how a battle ends.',
      'A story that follows the Romance of the Three Kingdoms from the coalition against Dong Zhuo through to the campaign against Wei.',
      'A story prologue that plays before the first battle, and an ending sequence of its own after the last.',
    ],
    notice: {
      title: 'About this download',
      text: 'The archive on this page is published for study, communication and preservation only. 三国志英杰传 is the work of KOEI CO., LTD (© 1995 KOEI CO.,LTD) and of the people who made it; publishing it here claims none of their rights and waives none of them. If you believe this download breaks a licence, a copyright or any other right, tell us and we will take it down.',
    },
    sections: [
      {
        title: 'What it is',
        blocks: [
          {
            kind: 'paragraph',
            text: '三国志英杰传 — Romance of the Three Kingdoms: Heroic Legend — is KOEI\'s 1995 strategy role-playing game. You take the role of Liu Bei, and the campaign runs from the coalition that marches on Dong Zhuo through the long fight against Cao Wei. Officers join you as the story goes on, they level up, and what you equip them with decides how a battle ends.',
          },
          {
            kind: 'paragraph',
            text: 'This bundle is the Traditional Chinese DOS release, not the Japanese original: the text inside it is Big5, and the publisher of the Chinese release was 第三波 (Soft-World). The screen is VGA text mode with an animated status bar, and the game speaks in the voice of the 1990s Chinese translation — 開始新遊戲 for a new game, 讀取存檔 to load one, 功能設定 for the options, 觀看劇情簡介 to watch the story prologue.',
          },
          {
            kind: 'paragraph',
            text: 'The copyright line on the title screen reads © 1995 KOEI CO.,LTD, and the graphics credit inside the executable reads "TF-SSC … Programmed by T.FUJINUMA (TF-928) 1994,1995". The archive\'s installer string dates the release to 17 February 1995.',
          },
        ],
      },
      {
        title: 'Download the bundle',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The archive is the upstream file, byte for byte. The checksum below is what you should get.',
          },
          {
            kind: 'table',
            head: ['Field', 'Value'],
            rows: [
              ['File', 'sanguo-yingjie-zhuan.zip'],
              ['Size', '3,461,749 bytes'],
              ['SHA-256', '07bad92d786dbcd90bf27eed6e8473e09374608e21767c68d11cf293b3982999'],
              ['Contents', '60 files — the game, its drivers and its data'],
              ['Source', 'dos-bin.zczc.cz — the archive this page was generated from'],
            ],
          },
          {
            kind: 'links',
            items: [
              {
                label: 'Download 三国志英杰传.zip (3.4 MB)',
                href: 'https://dos-bin.zczc.cz/%E4%B8%89%E5%9B%BD%E5%BF%97%E8%8B%B1%E6%9D%B0%E4%BC%A0.zip',
                external: false,
              },
            ],
          },
        ],
      },
      {
        title: 'Set it up in WhereQ-DOSBox',
        blocks: [
          {
            kind: 'paragraph',
            text: 'This is the part that catches people out. Pressing Play on this bundle does not start the game — it drops you at a DOS prompt and nothing else happens. The game is not broken; it is waiting for the right launcher.',
          },
          {
            kind: 'list',
            items: [
              'Import the zip into WhereQ-DOSBox — open it from the Files app on your phone and choose WhereQ-DOSBox, or use the app\'s own import.',
              'Open the game\'s row and tap Launch… to open the launch script.',
              'Tap Clear to empty the script field.',
              'Tap the REKO3.COM chip to put REKO3 in the script field.',
              'Tap Play.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'REKO3.COM is the game\'s own launcher, and it is the only thing that starts the game correctly. It loads the sound driver (SBOPL2.COM), the graphics driver (GRPDRV.EXE) and the font driver (TFDED.COM), and then runs OPEN.EXE for the intro, MAIN.EXE for the game itself and END.EXE for the ending.',
          },
          {
            kind: 'paragraph',
            text: 'It also needs the game on two drives. WhereQ-DOSBox already mounts A: and B: to the game folder, which is what REKO3 expects — the game reads A:BAKDATA.R3 and B:IPPAN0.R3 — so there is nothing to mount by hand.',
          },
          {
            kind: 'paragraph',
            text: 'Why Play on its own fails: the app picks the biggest executable that is not an installer or a driver, and in this bundle that is MAIN.EXE. MAIN.EXE is the game without its drivers and without the launcher, so it starts, cannot draw, and falls back to the DOS prompt. Run INSTALL.EXE and you make it worse — the archive is already the installed layout.',
          },
        ],
      },
      {
        title: 'How to play',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The first thing you see is a password prompt: 密碼, with the line 請輸入正確密碼 [木土日] underneath. Type anything at all and press Enter — the gate takes whatever you type and lets you through into the menu. It is a copy-protection gate, not a secret; the 木土日 hint belongs to something else inside the game.',
          },
          {
            kind: 'paragraph',
            text: 'The menu has four items: 開始新遊戲 (new game), 讀取存檔 (load a save), 功能設定 (options) and 觀看劇情簡介 (watch the story prologue). They are mouse-driven — the keyboard will not move that cursor.',
          },
          {
            kind: 'list',
            items: [
              'Give DOSBox the mouse: press RMB on the on-screen keyboard (or the right mouse button on a Bluetooth keyboard) to switch mouse capture on, then tap the screen to click.',
              'Tap 開始新遊戲 to start a new campaign.',
              'Press Enter on the KOEI logo screen to move into the story prologue, then keep pressing Enter to step through it.',
              'From there the campaign proper begins: the map, the officers, the battles.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'Two things worth knowing before you start. The campaign is decided in the planning stages — which officers you bring, which treasure and which horse each of them carries, and how you spend your turns — so the map matters more than the fighting does. And if you want to see how far Liu Bei can go, the strategy guides for this game describe a way to raise him straight to level 99: in a non-battle state, move the arrow onto Liu Bei\'s portrait and hold the left mouse button, then answer 是 when the question comes up, and do the same with the bead at the top left.',
          },
        ],
      },
      {
        title: 'What is in the bundle',
        blocks: [
          {
            kind: 'table',
            head: ['File', 'What it is'],
            rows: [
              ['REKO3.COM', 'The launcher. Run this one — it chains the drivers, the intro, the game and the ending together.'],
              ['MAIN.EXE', 'The game itself, and the file the app picks on its own. Runs without its drivers.'],
              ['OPEN.EXE / END.EXE', 'The story prologue and the ending sequence.'],
              ['GRPDRV.EXE', 'The graphics driver.'],
              ['SBOPL2.COM', 'The sound driver.'],
              ['TFDED.COM', 'The font driver — this is what puts the Chinese text on the screen.'],
              ['BAKDATA.R3, IPPAN0.R3', 'Save and campaign data. BAKDATA.R3 is read from A:, IPPAN0.R3 from B:.'],
              ['INSTALL.EXE', 'The 1995 installer. You do not need it — the archive is already installed.'],
            ],
          },
        ],
      },
      {
        title: 'Where the facts come from',
        blocks: [
          {
            kind: 'list',
            items: [
              'The game itself — the title screen, the menu, the prompt and the in-game credits, read on the emulator.',
              'The executable\'s own strings: "© 1995 KOEI CO.,LTD", "TF-SSC … Programmed by T.FUJINUMA(TF-928) 1994,1995", and the installer string "KOEI Install Program Ver 2.4 / 1995/ 2/17".',
              'The archive listing and checksum of the upstream file.',
              'Wikipedia, for the release date and the Taiwanese publisher.',
              'The Chinese strategy guides (par.com.tw and the 巴哈姆特 board), for the campaign structure and the level-99 trick.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mortal-kombat',
    collection: 'dos-games',
    name: '真人快打',
    nameEn: 'Mortal Kombat',
    nameEnSource: 'bundle',
    role: 'The Fighting Game',
    tagline: "Mortal Kombat for DOS — launches straight, then hides the key that starts it.",
    logo: '/img/dos-games/mortal-kombat.jpg',
    wiki: {title: 'Mortal Kombat', url: 'https://en.wikipedia.org/wiki/Mortal_Kombat'},
    wikiZh: {title: '真人快打系列', url: 'https://zh.wikipedia.org/wiki/%E7%9C%9F%E4%BA%BA%E5%BF%AB%E6%89%93%E7%B3%BB%E5%88%97'},
    accent: '#A67C00',
    group: 'm',
    related: ['whereq-dosbox'],
    summary:
      'The 1993 DOS conversion of Midway\'s arcade fighter, published by Acclaim and converted by Probe. It imports, Play starts it, and then it sits there looking dead — because the copy-protection screen wants a word and the title screen wants F1. Both are written down.',
    status: '1993',
    url: 'https://dos-bin.zczc.cz/%E7%9C%9F%E4%BA%BA%E5%BF%AB%E6%89%93.zip',
    facts: [
      {label: 'Developer', value: 'Probe Software — the DOS conversion team'},
      {label: 'Published', value: 'Acclaim Entertainment, 1993'},
      {label: 'Platform', value: 'MS-DOS (DOS/4GW, 386)'},
      {label: 'Genre', value: 'Fighting game'},
      {label: 'Fighters', value: 'Kano, Johnny Cage, Rayden, Liu Kang, Scorpion, Sub-Zero, Sonya, Goro, Shang Tsung'},
      {label: 'Entry point', value: 'MK.EXE — picked automatically'},
      {label: 'Bundle', value: '67 files · 3,128,439 bytes'},
    ],
    capabilities: [
      'Nine fighters — Kano, Johnny Cage, Rayden, Liu Kang, Scorpion, Sub-Zero, Sonya, Goro and Shang Tsung — each with its own strengths and finishing move.',
      'Story mode with a biography screen for every fighter, from the Black Dragon clan\'s own recruitment pitch to Shang Tsung\'s island fortress.',
      'MIRROR MATCH, and three levels of ENDURANCE for the tournament.',
      'Sound through the AdLib, Roland and Sound Blaster drivers, all of which are in the bundle and all of which can be chosen in the game\'s own setup.',
      'The game\'s own setup screen, on F10, where every control can be re-assigned to the key of your choosing.',
    ],
    notice: {
      title: 'About this download',
      text: 'The archive on this page is published for study, communication and preservation only. 真人快打 (Mortal Kombat) is the work of Midway Games and Acclaim Entertainment and of the people who made the DOS conversion, and those rights are theirs; publishing it here claims none of them and waives none of them. If you believe this download breaks a licence, a copyright or any other right, tell us and we will take it down.',
    },
    sections: [
      {
        title: 'What it is',
        blocks: [
          {
            kind: 'paragraph',
            text: '真人快打 is the DOS version of Mortal Kombat — the Midway arcade fighter that arrived on the PC in 1993 as a DOS/4GW program. The credit inside MK.EXE reads "THE PROBE CONVERSION TEAM:", so Probe Software did the conversion, and Acclaim published it. The strings and the graphics files inside the archive name both: ACCLAIM.GRA and PROBE.GRA.',
          },
          {
            kind: 'paragraph',
            text: 'The dates in the archive agree with that. The data files run from May 1993 to December 1993, and the game itself carries the line "ALLOW 4-6 WEEKS FOR DELIVERY — OFFER EXPIRES NOVEMBER 1, 1993".',
          },
          {
            kind: 'paragraph',
            text: 'The roster is the arcade one, with two extra: Kano, Johnny Cage, Rayden, Liu Kang, Scorpion, Sub-Zero and Sonya, plus Goro and Shang Tsung. The fight modes are MIRROR MATCH and three levels of ENDURANCE.',
          },
        ],
      },
      {
        title: 'Download the bundle',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The archive is the upstream file, byte for byte. The checksum below is what you should get.',
          },
          {
            kind: 'table',
            head: ['Field', 'Value'],
            rows: [
              ['File', 'mortal-kombat.zip'],
              ['Size', '3,128,439 bytes'],
              ['SHA-256', '79d860d2acf89533be69bfe93f298b58309dedae14c721f2b24b12d4ab50aa75'],
              ['Contents', '67 files — the game, its graphics and its sound drivers'],
              ['Source', 'dos-bin.zczc.cz — the archive this page was generated from'],
            ],
          },
          {
            kind: 'links',
            items: [
              {
                label: 'Download 真人快打.zip (3.0 MB)',
                href: 'https://dos-bin.zczc.cz/%E7%9C%9F%E4%BA%BA%E5%BF%AB%E6%89%93.zip',
                external: false,
              },
            ],
          },
        ],
      },
      {
        title: 'Set it up in WhereQ-DOSBox',
        blocks: [
          {
            kind: 'paragraph',
            text: 'This one is the easy case: import the zip, and the app finds MK.EXE on its own and Play starts the game. There is no launcher to set, no driver to load first.',
          },
          {
            kind: 'list',
            items: [
              'Import the zip into WhereQ-DOSBox — open it from the Files app on your phone and choose WhereQ-DOSBox, or use the app\'s own import.',
              'Tap Play. The game starts.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'One thing to leave alone: the bundle contains CRACK.COM, and you should not run it. It prints "File Was NOT Successfully Patched!" and changes nothing — the MK.EXE in this archive is already the finished WOLVERINE crack, so there is nothing left to patch. Running it only wastes a DOS prompt.',
          },
          {
            kind: 'paragraph',
            text: 'The bundle also ships the four sound drivers of the period — ADLIB.DRV, ROLAND.DRV, SBLASTER.DRV and BEEP.DRV. Which one the game picks is up to the sound card DOSBox presents, so if the music is thin, that is the setting to change rather than anything in the archive.',
          },
        ],
      },
      {
        title: 'How to play',
        blocks: [
          {
            kind: 'paragraph',
            text: 'Here is the part that is not written down anywhere. The game starts, and it looks stuck.',
          },
          {
            kind: 'list',
            items: [
              'First screen: a copy-protection prompt that asks for a word. Type any word and press Enter — it takes anything.',
              'Then the title screen and the attract cycle. Press F1 to start the game.',
              'F1 only works while the start screen is up. If a demonstration match is playing, keep pressing F1 — pressing it during a match starts story mode instead.',
              'On the on-screen keyboard, F1 lives in the Fn layer. On a Bluetooth or USB keyboard, press F1 directly: WhereQ-DOSBox forwards hardware keys into DOSBox - and since A-DOS 1.0.1.5, the app on Google Play, does too.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'From F1 you get CHOOSE YOUR FIGHTER. The arrows move the cursor and a punch key — S by default — confirms the fighter you are pointing at. In the match itself the arrows move, the same keys punch and kick, and F10 opens the game\'s own setup.',
          },
          {
            kind: 'paragraph',
            text: 'That setup screen is worth knowing. CONTROL 1: KEYBOARD is where every action is bound: the game asks you to press the key for UP, for DOWN, for LEFT, for RIGHT, then HIGH PUNCH, LOW PUNCH, BLOCK, HIGH KICK and LOW KICK, and whatever you press is what it uses. Because WhereQ-DOSBox forwards a hardware keyboard into DOSBox - and since A-DOS 1.0.1.5, the app on Google Play, does too - you can bind any key you like. The same screen sets the difficulty (VERY EASY to VERY HARD), the speed (LOW (386) or HIGH (486)), the sound card (NO SOUND, SPEAKER, ADLIB, ROLAND, SOUND BLASTER, or ROLAND & SBLASTER) and the control device.',
          },
          {
            kind: 'paragraph',
            text: 'Verified on the emulator: Sonya against Raiden and Sub-Zero against Kano both start, the fighter moves when the arrow is pressed, and the opponent\'s health bar goes down.',
          },
        ],
      },
      {
        title: 'What is in the bundle',
        blocks: [
          {
            kind: 'table',
            head: ['File', 'What it is'],
            rows: [
              ['MK.EXE', 'The game. This is what Play starts.'],
              ['DOS4GW.EXE', 'The 32-bit DOS extender the game runs under.'],
              ['CRACK.COM', 'A patcher for the shareware release. Nothing to patch here — leave it alone.'],
              ['ACCLAIM.GRA, PROBE.GRA', 'The publisher\'s and the developer\'s title graphics.'],
              ['KANO.GRA, NINJA.GRA, RAIDEN.GRA, EMP.GRA, …', 'The graphics of the fighters, one file each.'],
              ['KATT.GRA, SCATT.GRA, SZATT.GRA, …', 'The fighters\' stance and attacking poses.'],
              ['S1HDRS.GRA, FU1HDRS.GRA, MPHDRS.GRA, …', 'The header files the game reads each fighter with.'],
              ['SAMPLES.DAT', 'The sound samples.'],
              ['ADLIB.DRV, ROLAND.DRV, SBLASTER.DRV, BEEP.DRV', 'The sound drivers.'],
            ],
          },
        ],
      },
      {
        title: 'Where the facts come from',
        blocks: [
          {
            kind: 'list',
            items: [
              'The game itself — the copy-protection screen, the title cycle, the fighter select and a live match, all read on the emulator.',
              'MK.EXE\'s own strings: "THE PROBE CONVERSION TEAM:", "OFFER EXPIRES NOVEMBER 1, 1993", and the filenames it opens.',
              'The dates on the files inside the archive, May to December 1993.',
              'The archive listing and checksum of the upstream file.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'sha-qiu-mo-bao',
    collection: 'dos-games',
    name: '沙丘魔堡',
    nameEn: 'Dune',
    nameEnSource: 'bundle',
    role: 'The Real-Time Strategy',
    tagline:
      'Dune in its Chinese release — it starts on its own, and then asks you to click a house.',
    logo: '/img/dos-games/sha-qiu-mo-bao.jpg',
    wiki: {title: 'Dune (video game)', url: 'https://en.wikipedia.org/wiki/Dune_(video_game)'},
    wikiZh: {title: '沙丘 (游戏)', url: 'https://zh.wikipedia.org/wiki/%E6%B2%99%E4%B8%98_(%E6%B8%B8%E6%88%8F)'},
    accent: '#B87B3C',
    group: 's',
    related: ['whereq-dosbox'],
    summary:
      'The 1992 Cryo and Virgin Games real-time strategy game, in the Chinese release published by 第三波. Import the zip, press Play, and the batch file runs the intro and the game for you. The one thing the page has to explain is the house-selection screen: it is mouse-driven, and a quick tap moves the cursor without clicking.',
    status: '1992',
    url: 'https://dos-bin.zczc.cz/%E6%B2%99%E4%B8%98%E9%AD%94%E5%A0%A1.zip',
    facts: [
      {label: 'Developer', value: 'Cryo Interactive — with Virgin Games'},
      {label: 'Publisher', value: 'Virgin Games; the Chinese release by 第三波 (Soft-World)'},
      {label: 'Published', value: '1992'},
      {label: 'Platform', value: 'MS-DOS'},
      {label: 'Genre', value: 'Real-time strategy'},
      {label: 'Language', value: 'Traditional Chinese (Big5)'},
      {label: 'Entry point', value: 'DUNE.BAT — picked automatically'},
      {label: 'Bundle', value: '136 files · 1,743,136 bytes'},
    ],
    capabilities: [
      'A real-time strategy game on Arrakis: you build on the map, the enemy house builds back, and the spice is what you are both fighting over.',
      'Two houses — Atreides and Harkonnen — with their own units, buildings and commanders.',
      'A mission map you can open at any time, with the troop positions of every house on it.',
      'Hot-seat for two players on one screen: the panel at the bottom of the screen carries the number of each house.',
    ],
    notice: {
      title: 'About this download',
      text: 'The archive on this page is published for study, communication and preservation only. 沙丘魔堡 is the work of Cryo Interactive and Virgin Games and of the people who made the Chinese release; publishing it here claims none of their rights and waives none of them. If you believe this download breaks a licence, a copyright or any other right, tell us and we will take it down.',
    },
    sections: [
      {
        title: 'What it is',
        blocks: [
          {
            kind: 'paragraph',
            text: '沙丘魔堡 is the Chinese release of Dune — the 1992 game from Cryo Interactive and Virgin Games. The Chinese title is 第三波\'s own: the intro screen reads VIRGIN GAMES under a Chinese line that says 第三波文化事業 1992 強強滾推出, and the whole game is in Traditional Chinese.',
          },
          {
            kind: 'paragraph',
            text: 'The archive carries the original installer, and it names the authors: INSTALL.EXE holds the line "(c) 1992 Cryo & Virgin Games". That is the game as it shipped — on floppies, with the first disk called out in the installer\'s own text, "INSERT DUNE DISK 1 IN DRIVE A:".',
          },
          {
            kind: 'paragraph',
            text: 'The Chinese release is a translation of the whole thing, not just the interface: the introduction is narrated in Chinese ("在未來的世界裡 人類已發現了無數的星系…"), the map is called 沙丘地圖, and the build panel speaks in the language of the 1990s Chinese localisation.',
          },
        ],
      },
      {
        title: 'Download the bundle',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The archive is the upstream file, byte for byte. The checksum below is what you should get.',
          },
          {
            kind: 'table',
            head: ['Field', 'Value'],
            rows: [
              ['File', 'sha-qiu-mo-bao.zip'],
              ['Size', '1,743,136 bytes'],
              ['SHA-256', '982268c362a646be6454e8fce29c036a8ce1a1a38710f09c260806c621d5d641'],
              ['Contents', '136 files — the game, its data and its original installer'],
              ['Source', 'dos-bin.zczc.cz — the archive this page was generated from'],
            ],
          },
          {
            kind: 'links',
            items: [
              {
                label: 'Download 沙丘魔堡.zip (1.7 MB)',
                href: 'https://dos-bin.zczc.cz/%E6%B2%99%E4%B8%98%E9%AD%94%E5%A0%A1.zip',
                external: false,
              },
            ],
          },
        ],
      },
      {
        title: 'Set it up in WhereQ-DOSBox',
        blocks: [
          {
            kind: 'paragraph',
            text: 'This one needs no setup at all. The bundle has exactly one batch file, DUNE.BAT, and the app picks it on its own — so import the zip and press Play.',
          },
          {
            kind: 'list',
            items: [
              'Import the zip into WhereQ-DOSBox — open it from the Files app on your phone and choose WhereQ-DOSBox, or use the app\'s own import.',
              'Open the game\'s row and tap Play. The app starts DUNE.BAT.',
              'DUNE.BAT turns the sound off, plays the intro logo and starts the game with the switches the release was made for.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'The whole of DUNE.BAT is three lines: @echo off, logo, and then duneprg CHIVGA SDB22227 EMS 386. The first runs LOGO.EXE, which is the Virgin and 第三波 title card. The second starts DUNEPRG.EXE with the language and display switches for the Chinese text on VGA, a Sound Blaster setting, and expanded memory on a 386.',
          },
          {
            kind: 'paragraph',
            text: 'Do not run INSTALL.EXE. It is the 1992 floppy installer: it wants DUNE DISK 1 in drive A:, asks for 2 500 KB of free space, and copies the game to C:\\DUNE. The archive is already the installed layout — the installer would only put the game in the wrong place.',
          },
        ],
      },
      {
        title: 'How to play',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The intro plays first: the Virgin Games logo, then the Chinese line naming 第三波, and then a narrated introduction over a desert scene. Press Space on the on-screen keyboard to step through the narration — one press, one line.',
          },
          {
            kind: 'paragraph',
            text: 'Then the house-selection screen comes up: a throne room, the name of a house on the panel at the bottom, and the mouse cursor. This is the one screen where the mouse matters, and the app needs a little care with it.',
          },
          {
            kind: 'list',
            items: [
              'Give DOSBox the mouse first: press RMB on the on-screen keyboard (or the right mouse button on a Bluetooth keyboard) to switch mouse capture on.',
              'Move the cursor with the arrow keys on the on-screen keyboard. The cursor is the arrow on the picture; the arrow keys move it.',
              'A quick tap only moves the cursor — it does not click. Hold the press for about half a second before letting go, and the click lands.',
              'Click the house crest at the top-left or the top-right of the screen to take that house.',
              'Click the player number in the panel at the bottom — 1 or 2 — to confirm, and the world map comes up.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'The world map is 沙丘地圖, and the panel below it reads 結束地圖模式 — that is the hint for the control pad on the right, and pressing it takes you back out of the map. The panel carries the numbers of the houses in play, so a second player can take the other house on the same screen.',
          },
          {
            kind: 'paragraph',
            text: 'Verified on the emulator: the intro plays, the house is taken, and the world map opens with the base on it and the map panel showing the troop count. The build phase was not played through — that is the next thing to work out, and whereq@gmail.com is where that should go.',
          },
        ],
      },
      {
        title: 'What is in the bundle',
        blocks: [
          {
            kind: 'table',
            head: ['File', 'What it is'],
            rows: [
              ['DUNE.BAT', 'The launcher the app starts. Plays the logo, then the game.'],
              ['DUNEPRG.EXE', 'The game itself.'],
              ['LOGO.EXE', 'The Virgin Games and 第三波 title card, played by the batch file.'],
              ['INSTALL.EXE', 'The 1992 floppy installer. Do not run it — the archive is already installed.'],
              ['*.HSQ', 'The game\'s data: the map, the units, the buildings, the dialogue, the manual.'],
              ['*.AGD, *.M32', 'The same data in other formats — the game\'s own compression and its 32-bit build.'],
              ['FONT16.16P', 'The bitmap font the game draws its text with.'],
              ['TABLAT.BIN, VERBIN.BIN', 'The building table and the version block.'],
              ['DUNE23S0.SAV, DUNE23S3.SAV, DUNE23S4.SAV', 'Saved games that came with the release.'],
              ['WOR16.FON, WOR16.ASC', 'The word font — this is what puts the Chinese text on the screen.'],
            ],
          },
        ],
      },
      {
        title: 'Where the facts come from',
        blocks: [
          {
            kind: 'list',
            items: [
              'The game itself — the intro card, the narrated introduction, the house-selection screen and the world map, all read on the emulator.',
              'DUNE.BAT, read out of the archive: @echo off, logo, duneprg CHIVGA SDB22227 EMS 386.',
              'INSTALL.EXE\'s own strings: "(c) 1992 Cryo & Virgin Games", "INSERT DUNE DISK 1 IN DRIVE A:", "Free disk space= 2500 Kb", and the files it writes.',
              'The archive listing and checksum of the upstream file.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'yan-long-qi-shi-tuan-ii-huang-jin-cheng-zhi-mi',
    collection: 'dos-games',
    name: '炎龙骑士团II‧黄金城之谜',
    nameEn: 'Flame Dragon II: Legend of Golden Castle',
    nameEnSource: 'published',
    role: 'The Fantasy Strategy',
    tagline:
      "Dynasty's fantasy strategy game — it starts on its own, and the first chapter plays as a film.",
    logo: '/img/dos-games/yan-long-qi-shi-tuan-ii-huang-jin-cheng-zhi-mi.jpg',
    wiki: {title: '炎龍騎士團II 黃金城之謎', url: 'https://zh.wikipedia.org/wiki/%E7%82%8E%E9%BE%8D%E9%A8%8E%E5%A3%AB%E5%9C%98II_%E9%BB%83%E9%87%91%E5%9F%8E%E4%B9%8B%E8%AC%8E'},
    wikiZh: {title: '炎龍騎士團II 黃金城之謎', url: 'https://zh.wikipedia.org/wiki/%E7%82%8E%E9%BE%8D%E9%A8%8E%E5%A3%AB%E5%9C%98II_%E9%BB%83%E9%87%91%E5%9F%8E%E4%B9%8B%E8%AC%8E'},
    accent: '#9B1B30',
    group: 'y',
    related: ['whereq-dosbox'],
    summary:
      'The 1995 sequel to 炎龙骑士团, in its Traditional Chinese DOS release. Import the zip and press Play: the app picks FD2.EXE and the game runs, intro animation and all. The page writes down the route in — which key skips the film, how the story dialogue advances, how you move on the field map, and how a battle is fought down to the damage and the experience points.',
    status: '1995',
    url: 'https://dos-bin.zczc.cz/%E7%82%8E%E9%BE%99%E9%AA%91%E5%A3%AB%E5%9B%A22%E9%BB%84%E9%87%91%E5%9F%8E%E4%B9%8B%E8%B0%9C.zip',
    facts: [
      {label: 'Developer', value: '漢堂國際資訊 — Dynasty International Information Co., Ltd'},
      {label: 'Published', value: '1995 — the newest date inside the bundle is 18 January 1995'},
      {label: 'Platform', value: 'MS-DOS — 32-bit protected mode (DOS/4GW)'},
      {label: 'Genre', value: 'Strategy RPG (戰棋) with tactical battles'},
      {label: 'Language', value: 'Traditional Chinese (Big5)'},
      {label: 'Entry point', value: 'FD2.EXE — picked automatically'},
      {label: 'Sound', value: 'Miles Design Audio Interface Library V3.02, of 18 January 1995'},
      {label: 'Bundle', value: '47 files · 8,155,666 bytes'},
    ],
    capabilities: [
      'An opening chapter that plays as a film: a castle under the moon, the two kings on their thrones, and Saul before his father.',
      'A field map you walk around a tile at a time, with characters who talk when you walk into them.',
      'A tactical layer under the story: a command ring of four icons around the selected character — physical attack, spell attack, items, rest — that ends in a real battle. Move a character next to an enemy, take the attack from the ring, and the screen darkens into a night scene with a sword coming down: the pirate loses HP and the game hands out 31 experience points.',
      'A full sound system in the bundle — the Miles Design library, with drivers for the Ad Lib, the Roland, the Sound Blaster, the Tandy and the Yamaha, and SETSOUND.EXE to pick one.',
      'The game data in plain files: the animations in ANI.DAT, the character shapes in FDSHAP.DAT, the fields in FDFIELD.DAT, the text in FDTXT.DAT and the icons in FDICON.B24.',
    ],
    notice: {
      title: 'About this download',
      text: 'The archive on this page is published for study, communication and preservation only. 炎龙骑士团II‧黄金城之谜 is the work of 漢堂國際資訊股份有限公司 (Dynasty International Information Co., Ltd) and of the people who made it; publishing it here claims none of their rights and waives none of them. If you believe this download breaks a licence, a copyright or any other right, tell us and we will take it down.',
    },
    sections: [
      {
        title: 'What it is',
        blocks: [
          {
            kind: 'paragraph',
            text: '炎龙骑士团II‧黄金城之谜 — Fantasy War 2, in its Traditional Chinese DOS release. The title screen names the company that made it: 漢堂, under the English line DYNASTY INTERNATIONAL INFORMATION CO., LTD.',
          },
          {
            kind: 'paragraph',
            text: 'It is a 32-bit program. FD2.EXE is a DOS/4GW executable — Rational Systems\' protected-mode run-time, copyright 1987 to 1993 — carrying a WATCOM C/C++ 32-bit run-time of its own. The bundle\'s own newest date is the audio library, Miles Design Audio Interface Library V3.02 of 18 January 1995, which is where the 1995 comes from.',
          },
          {
            kind: 'paragraph',
            text: 'The sound is set up already. DIG.INI and MDI.INI both point at a Creative Labs Sound Blaster 16 on port 220h — SB16.DIG and SBPRO2.MDI — so the game has sound without any setup of your own.',
          },
        ],
      },
      {
        title: 'Download the bundle',
        blocks: [
          {
            kind: 'paragraph',
            text: 'This is the original copy from the archive the page was generated from. The checksum below is what you should get.',
          },
          {
            kind: 'table',
            head: ['Field', 'Value'],
            rows: [
              ['File', '炎龙骑士团II‧黄金城之谜.zip'],
              ['Size', '8,155,666 bytes'],
              ['SHA-256', 'bd241b639ad5e122faf6996e4dd000fdd3b2a5d7bd55709df17db517e9962ed1'],
              ['Contents', '47 files — the game, its data and its sound drivers'],
              ['Source', 'dos-bin.zczc.cz — the archive this page was generated from'],
            ],
          },
          {
            kind: 'links',
            items: [
              {
                label: 'Download 炎龙骑士团II‧黄金城之谜.zip (7.8 MB)',
                href: 'https://dos-bin.zczc.cz/%E7%82%8E%E9%BE%99%E9%AA%91%E5%A3%AB%E5%9B%A22%E9%BB%84%E9%87%91%E5%9F%8E%E4%B9%8B%E8%B0%9C.zip',
                external: false,
              },
            ],
          },
        ],
      },
      {
        title: 'Set it up in WhereQ-DOSBox',
        blocks: [
          {
            kind: 'paragraph',
            text: 'There is nothing to set up. The bundle has one executable that matters, FD2.EXE, and the app finds it on its own — so import the zip and press Play.',
          },
          {
            kind: 'list',
            items: [
              'Import the zip into WhereQ-DOSBox — open it from the Files app on your phone and choose WhereQ-DOSBox, or use the app\'s own import.',
              'Open the game\'s row and tap Play. The app writes a RUN.BAT in the game folder and runs FD2 from it.',
              'Wait. The first thing on the screen is the DOSBox banner, and then the game\'s own title animation.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'Do not run SETSOUND.EXE unless the sound is wrong. It is the Miles configuration tool, and it writes DIG.INI and MDI.INI — which are already in the archive, already pointing at a Sound Blaster 16 on port 220h. The game reads them as they are.',
          },
        ],
      },
      {
        title: 'How to play',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The opening is a film, and it is a long one: a castle under the moon, a face made of red brush strokes, the 漢堂 card, and the silver 2 over the red wordmark. Press Space on the on-screen keyboard to skip through it.',
          },
          {
            kind: 'paragraph',
            text: 'After the film comes the title menu: START, LOAD and CONTINUE, in English, on a blue screen with a red banner. Space starts a new game — the mouse does not work on this screen, so use the keyboard.',
          },
          {
            kind: 'paragraph',
            text: 'Then the story plays as a dialogue, with a portrait on the right and the text on the left. The first line is 『兒臣索爾，晉見父王陛下』 — Saul before his father the king — and in the throne room a little later: 『到這裡來，讓义王好好看看你。這一陣子國務繁忙，我們父子兩個也很久沒聚聚了』. Space, Enter and Escape all move the dialogue along.',
          },
          {
            kind: 'paragraph',
            text: 'After the story you are on the field: a map of grass and paths, with your character standing on it and other people around. The arrow keys move. Walk into someone and the game starts talking to them — the first character you meet says 『……唉！』 and the game goes on from there.',
          },
          {
            kind: 'paragraph',
            text: 'Verified on the emulator: the game starts from Play with nothing else to do, the title menu comes up, the intro and the story play, the Chinese text is all there, the character walks on the map and the conversations start. The field map and the battle interface were then taken apart as well — the next section writes down what is on the screen, what each key does, and how a battle is fought from the first move to the experience points.',
          },
        ],
      },
      {
        title: 'The field map, the command ring and a landed attack',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The field map is a tile grid that the camera follows. The arrow keys move the cursor one tile at a time, and the little panel in the bottom-right corner always describes the tile the cursor is standing on: a picture of the ground plus the attack and defence modifiers that the terrain gives. Plain ground reads A+05 D+00, and a forest reads A-05 D+10 — the forest\'s pair is exactly what the game\'s own rules give for 森林 (−5% AP, +10% DP).',
          },
          {
            kind: 'paragraph',
            text: 'Stand the cursor on one of your own people and press Space or Enter, and the game opens that character\'s window: name, class, level, HP, MP, DX, MV, HIT, AP, EV, DP, and the equipment with the AP and DP it adds. 悠妮 is a 人類 法師 at LV.01 with EX·00, HP 028/028, MP 008/008, DX·001, MV·04, HIT·086, AP·011, EV·001 and DP·007; 亞雷斯 is a 人類 騎士 at LV.01 with EX·00, HP 048/048, MP 000/000, DX·002, MV·07, HIT·092, AP·026, EV·002 and DP·006, carrying a 刺矛 (+AP 020) and 布衣 (+DP 002); 蓋亞 is a 機械 機兵 at LV.01 with HP 050/050, MP 000/000, DX·002, MV·04, HIT·092, AP·022, EV·002 and DP·014, carrying a 威力手臂 (+AP 015) and a 戰鬥裝甲 (+DP 008).',
          },
          {
            kind: 'paragraph',
            text: 'Around the selected character the game draws a ring of four command icons, and the layout is the one the game\'s own player notes describe: 上 physical attack, 左 spell attack, 右 items, 下 rest. The attack icons are drawn on a red plate and the other two on a blue one — the red plate is the command that is usable at that moment, and Space, Enter and Ins confirm it. The spell icon animates with sparks around it. Press Space on the character and the ring opens; press it again on a mage and the spell list comes up — 悠妮 knows one spell, 火炎術, priced at MP 02. Stand on empty ground, press Space, and a different ring opens instead: the field menu with 系統選單, 行軍, 設定 and 結束本回合, and Enter on it opens the system menu, which reads MAP·01 TURN·001, lists the victory condition 敵全滅 and the failure condition 索爾死亡, and counts the field as ENEMY·07 FRIEND·04 NPC·00 with ¥00000000 in the treasury.',
          },
          {
            kind: 'paragraph',
            text: 'F1 opens the global map — the whole field at a glance, with our side in blue and the enemy in red. The enemy on this map is a group of masked pirates, red headband over a dark visor, and their numbers are readable: put the cursor on one and the panel shows its HP (028) as it shows a character\'s.',
          },
          {
            kind: 'paragraph',
            text: 'Moving a character is two steps. Put the cursor on one of your own people and press Space: the game enters 進行移動, the character\'s stats appear in the panel at the top left, and the arrow keys now walk the cursor around while the tile panel follows it. Press Space again and the character walks to the tile the cursor was standing on. We moved 亞雷斯 three tiles west and two tiles south, from the path in the north to the grass next to a pirate.',
          },
          {
            kind: 'paragraph',
            text: 'Standing next to the enemy brings the command ring up around 亞雷斯, and now 物理攻擊 is the one on the red plate — the others turn blue. Space picks the target: the cursor jumps onto the pirate and its HP shows in the panel. One more Space lands the hit. The screen darkens into a night scene with a crescent moon and a sword comes slashing down, with 亞雷斯 LV·01 HP 048 MP 000 on one side and 盜賊 LV·02 on the other. The pirate went from 028 HP to 007 HP, and the game paid for the hit: 得到經驗31點！ — 31 experience points, shown on a panel with the character\'s portrait. Press Space on the enemy itself and the game opens its whole sheet: 盜賊, 人類 盜賊, LV·02, HP 007/028, EX 007/028, DX·002, MV·04, HIT·097, AP·024, EV·002, DP·004, carrying a 短劍 (+AP 010) and a 布衣 (+DP 002).',
          },
          {
            kind: 'paragraph',
            text: 'What is still open: the enemy turn. The 結束本回合 entry of the field menu is reachable — Ins on it pops 要結束本回合的行動嗎？ with YES and NO and 悠妮\'s portrait — but the answer could not be given from the app, so the enemies have not been seen to move or to strike back. The ring also only ever confirms its red entry: the direction keys moved the map cursor but never changed which icon the ring had picked, and neither did long key holds, Android key events, the numeric keypad scancodes, or taps and drags on the icons themselves. That is what whereq@gmail.com is for.',
          },
          {
            kind: 'paragraph',
            text: 'The control scheme above is the game\'s own, not ours: the four commands around a character and the four entries of the field menu are laid out exactly as the game\'s player notes and the Chinese walkthroughs describe them — 人物處按確定：上面：物理攻擊，左面：法術攻擊，下面：休息，右面：物品裝備, and 空白處按確定：上=系統選單，左=行軍，右=設定，下=結束本回合.',
          },
          {
            kind: 'links',
            items: [
              {
                label: '炎龍騎士團2 新手提示 — the game\'s own player notes (chiuinan.github.io)',
                href: 'http://chiuinan.github.io/game/game/intro/ch/c31/fd2/fd2/notes.htm',
                external: true,
              },
              {
                label: '《炎龙骑士团2黄金城之谜》最全游戏攻略 — the command layout (bilibili)',
                href: 'https://www.bilibili.com/read/cv21183751/',
                external: true,
              },
            ],
          },
        ],
      },
      {
        title: 'What is in the bundle',
        blocks: [
          {
            kind: 'table',
            head: ['File', 'What it is'],
            rows: [
              ['FD2.EXE', 'The game. This is what Play starts.'],
              ['ANI.DAT', 'The animations — the intro, the portraits, the map figures.'],
              ['FDSHAP.DAT, FDFIELD.DAT, FDOTHER.DAT', 'The character shapes, the fields and everything else the game draws with.'],
              ['FDTXT.DAT, TITLE.DAT', 'The text, and the title-screen data.'],
              ['FDICON.B24', 'The icons.'],
              ['FDMUS.DAT, TAI.DAT', 'The music.'],
              ['FD2.SAV, FD2.TMP', 'The save file and its working copy.'],
              ['DIG.INI, MDI.INI', 'The Miles sound configuration, already set for a Sound Blaster 16 on 220h.'],
              ['SETSOUND.EXE', 'The Miles configuration tool. You do not need it.'],
              ['SB16.DIG, SBPRO2.MDI, ADLIB.MDI, ROLAND.MDI, TANDY.MDI, YAMAHA.MDI, …', 'The sound drivers — one for each kind of card the library knows.'],
              ['SAMPLE.AD, SAMPLE.OPL, SAMPLE.BNK', 'The instruments and the sound banks.'],
            ],
          },
        ],
      },
      {
        title: 'Where the facts come from',
        blocks: [
          {
            kind: 'list',
            items: [
              'The game itself — the DOSBox banner, the title animation, the 漢堂 card, the opening dialogue, the field map, the command ring, the character windows, the global map, the system menu and a whole battle: the move, the target, the night attack scene, the damage and the experience award, all read on the emulator.',
              'The game\'s own player notes for the control scheme — 新手提示 (操作): 方向鍵 = 移動游標, Space/Enter/Ins+己方人員：進行移動，移動後 上=攻擊，左=施法，右=物品，下=休息, Space/Enter/Ins+空地：上=系統選單，左=行軍，右=設定，下=結束本回合, and the terrain table that gives 一般 +5% AP / −5% DP and 森林 −5% AP / +10% DP.',
              'The Chinese walkthrough for the ring layout — 人物處按確定：上面：物理攻擊，左面：法術攻擊，下面：休息，右面：物品裝備 — and 空白處按確定：上=系統選單，左=行軍，右=設定，下=結束本回合.',
              'The title screen\'s own line: DYNASTY INTERNATIONAL INFORMATION CO., LTD.',
              'FD2.EXE\'s own strings: "DOS/4G Copyright (C) Rational Systems, Inc. 1987 - 1993" and the WATCOM C/C++ 32-bit run-time.',
              'DIG.INI and MDI.INI out of the archive: "Miles Design Audio Interface Library V3.02 of 18-Jan-95", SB16.DIG and SBPRO2.MDI at 220h.',
              'The archive listing and checksum of the upstream file.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'san-guo-zhi-iii',
    collection: 'dos-games',
    name: '三国志III',
    nameEn: 'Romance of the Three Kingdoms III',
    nameEnSource: 'published',
    role: 'The Grand Strategy',
    tagline:
      "KOEI's 1993 war of the Three Kingdoms — and it will not start unless you change the command the app runs.",
    logo: '/img/dos-games/san-guo-zhi-iii.jpg',
    wiki: {title: 'Romance of the Three Kingdoms III: Dragon of Destiny', url: 'https://en.wikipedia.org/wiki/Romance_of_the_Three_Kingdoms_III:_Dragon_of_Destiny'},
    wikiZh: {title: '三國志III', url: 'https://zh.wikipedia.org/wiki/%E4%B8%89%E5%9C%8B%E5%BF%97III'},
    accent: '#B32A17',
    group: 's',
    related: ['whereq-dosbox'],
    summary:
      'The third of KOEI\'s Three Kingdoms games, in its Simplified Chinese DOS release. Import the zip, then change one line: the app starts MAIN.EXE on its own and the game exits at once — the launcher is KOEI.COM. Once that is set, the whole game opens: the opening cards with their poems, the dragon and the tiger, six scenarios from 189 to 235, and a map of China you run a war from.',
    status: '1993',
    url: 'https://dos-bin.zczc.cz/%E4%B8%89%E5%9B%BD%E5%BF%973.zip',
    facts: [
      {label: 'Developer', value: 'KOEI CO., LTD. (光荣) — named in the bundle\'s own FM sound driver'},
      {label: 'Published', value: '1993 — 23 of the bundle\'s 35 files carry that year'},
      {label: 'Platform', value: 'MS-DOS — 16-bit real mode'},
      {label: 'Genre', value: 'Grand strategy — territories, cities, officers and battles'},
      {label: 'Language', value: 'Simplified Chinese'},
      {label: 'Entry point', value: 'KOEI.COM — you have to set this by hand'},
      {label: 'Bundle', value: '35 files · 2,260,444 bytes'},
    ],
    capabilities: [
      'Six scenarios, from 靈帝沒落 董卓進京 in 189 to 臥龍歸天 姜維繼志 in 235 — each one starts on a different date, in a different situation.',
      'A map of the whole of China, with cities in the colour of their lord, roads, rivers and mountains, and the armies drawn as flags on it.',
      'A full command set at the top of the screen — 休養, 軍事, 人事, 外交, 情報, 開發, 謀略, 商人, 特別 and 功能 — and a market panel quoting the price of rice, bows and horses.',
      'A roster of every officer with his 武力, and a conscription that takes men away from the city and puts them under a general.',
      'An opening of cards: a dithered picture — a warrior\'s head, a city gate — with a poem written down it in vertical columns.',
    ],
    notice: {
      title: 'About this download',
      text: 'The archive on this page is published for study, communication and preservation only. 三国志III is the work of KOEI CO., LTD. and of the people who made it; publishing it here claims none of their rights and waives none of them. If you believe this download breaks a licence, a copyright or any other right, tell us and we will take it down.',
    },
    sections: [
      {
        title: 'What it is',
        blocks: [
          {
            kind: 'paragraph',
            text: '三国志III — Romance of the Three Kingdoms III, in its Simplified Chinese DOS release. It is a grand strategy game: a map of the whole of China, the cities on it, the officers who hold them, and the markets they trade in. The archive calls it 三国志III, and this copy is the Chinese one — every word on the screen is 简体.',
          },
          {
            kind: 'paragraph',
            text: 'The bundle names its own maker. FMDRV.COM — the FM sound driver the launcher loads — carries the line "Copyright (C) 1991 KOEI CO.,LTD. JAPAN", and the game\'s own DOS shell is KOEI.COM. That shell is written into the bundle\'s SHELL.SYS, the file DOS reads at boot to decide what the command prompt is.',
          },
          {
            kind: 'paragraph',
            text: 'The copy is dated 1993: 23 of its 35 files carry that year, and the game\'s own program, MAIN.EXE, is dated 3 January 1994. The Chinese text is all there — the menus, the scenario list, the officers\' names and the orders you give them are in 简体, not in a Japanese or English release.',
          },
          {
            kind: 'paragraph',
            text: 'The whole game is one directory of plain files: three executables, two COM loaders, the Chinese 16-dot fonts, six scenario files and a stack of .DAT data files. Nothing is compressed and nothing needs installing.',
          },
        ],
      },
      {
        title: 'Download the bundle',
        blocks: [
          {
            kind: 'paragraph',
            text: 'This is the original copy from the archive the page was generated from. The checksum below is what you should get.',
          },
          {
            kind: 'table',
            head: ['Field', 'Value'],
            rows: [
              ['File', '三国志3.zip'],
              ['Size', '2,260,444 bytes'],
              ['SHA-256', '515ec3ed07caf4948a92923388350ade12df279807c2510b0fdb51bf39f95216'],
              ['Contents', '35 files — the game, its data and its DOS shell'],
              ['Source', 'dos-bin.zczc.cz — the archive this page was generated from'],
            ],
          },
          {
            kind: 'links',
            items: [
              {
                label: 'Download 三国志3.zip (2.2 MB)',
                href: 'https://dos-bin.zczc.cz/%E4%B8%89%E5%9B%BD%E5%BF%973.zip',
                external: false,
              },
            ],
          },
        ],
      },
      {
        title: 'Set it up in WhereQ-DOSBox',
        blocks: [
          {
            kind: 'paragraph',
            text: 'There is one thing to change, and the app will not do it for you. Import the zip, open the game\'s row and tap Launch… — the command the app would run by itself is MAIN.EXE, and MAIN.EXE on its own exits immediately and drops you back at the DOS prompt. The launcher is KOEI.COM.',
          },
          {
            kind: 'list',
            items: [
              'Import the zip into WhereQ-DOSBox — open it from the Files app on your phone and choose WhereQ-DOSBox, or use the app\'s own import.',
              'Open the game\'s row and tap Launch….',
              'Tap Clear, then tap the KOEI.COM chip. The script line reads KOEI, and that is right — DOS adds the .COM itself.',
              'Tap Play. The app writes a RUN.BAT in the game folder and runs KOEI from it.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'What KOEI.COM does, in order: it loads FMDRV.COM as the resident sound driver, then runs OPEN.EXE, then MAIN.EXE, and END.EXE when the game ends. The names are all in the launcher\'s own strings, in that order.',
          },
          {
            kind: 'paragraph',
            text: 'There is no installer to run and nothing to configure. Do not run OPEN.EXE or END.EXE yourself — KOEI.COM runs them for you, in the right order.',
          },
        ],
      },
      {
        title: 'How to play',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The opening is a run of cards. Each one is a dithered picture — a warrior\'s head in blue, a city gate — with a poem written down it in vertical columns. The first is 滾滾長江東逝水，浪花淘盡英雄, the poem that opens the Romance; the later ones tell the Yellow Turban rising — 十常侍弄權柄，陷害忠良亂朝廷。中平元年關癘氣，大賢良師他自稱。張角舉事造黃旗. Space moves the cards along.',
          },
          {
            kind: 'paragraph',
            text: 'The cards are followed by the password screen, and then the dragon and the tiger, and a card that says 「使用滑鼠時，請按滑鼠鍵. 使用鍵盤時，請接著鍵入.」 — use the mouse, or press a key to type. Press Enter and the title menu comes up: 1. 開始新遊戲, 2. 從進度檔案載入進度, 3. 登錄新武將.',
          },
          {
            kind: 'paragraph',
            text: 'Every menu in this game is a numbered one. Type the number and press Enter. A new game asks, in order: how many people are playing (0 to 8), which of the six scenarios, which lord you are, how hard (初級 or 高級), whether you want to watch the other countries\' wars first, and whether it is 史實型 (history happens) or 假想型 (history does not). It then shows the whole setup back to you and asks 全部都可以了嗎(Y/N)?.',
          },
          {
            kind: 'paragraph',
            text: 'The main screen is a map of China. Across the top is the command row — 0.休養 1.軍事 2.人事 3.外交 4.情報 5.開發 6.謀略 7.商人 8.特別 9.功能 — and the bottom line asks you what you want to do: 『劉備，請向23.新野下命令(0-9)?』. The panel on the right is the city you are standing in: its population, its gold, its grain, its soldiers, its officers and its mood, with the market prices beside it and your ruler\'s portrait below.',
          },
          {
            kind: 'paragraph',
            text: 'Under 軍事 there are nine more: 移動, 輸送, 戰爭準備, 戰爭, 徵兵, 募兵, 訓練, 再編成 and 造船. Taking 徵兵 asks 派誰徵兵(0-13)? and opens a roster of your officers with their 武力; type the number of the officer you want, press Enter, and the game asks 徵兵幾百人(1-38)?. The men are taken, the city\'s soldiers go up, and the leftover is offered to another general.',
          },
          {
            kind: 'paragraph',
            text: 'One wrinkle worth knowing: when a roster of names is on screen, typing the number does not select the officer straight away — it moves the marker to that entry and marks it with a star. Press Enter as well, and the game takes it.',
          },
          {
            kind: 'paragraph',
            text: 'Verified on the emulator: the game starts from the KOEI.COM launcher, the opening cards and the dragon and tiger play, the title menu opens, a new game is set up from scratch, the map of China comes up, the 軍事 menu opens, and 徵兵 was carried through to the end — 100 soldiers recruited and the city\'s numbers changed. A battle was not fought, and the password screen was passed with the word "abc" rather than the one the game shows.',
          },
        ],
      },
      {
        title: 'The password screen',
        blocks: [
          {
            kind: 'paragraph',
            text: 'After the opening cards, before the dragon and the tiger, the game asks 密碼: and, under it, 請輸入正確密碼 with the answer in red brackets — [孫李李]. That is the copy-protection screen, and in this release it does not check: the word "abc" was typed, Enter pressed, and the game carried on as if it had been right.',
          },
          {
            kind: 'paragraph',
            text: 'So you do not have to type 孫李李 — and you cannot easily, since the on-screen keyboard has no Chinese characters on it. Type anything and press Enter.',
          },
        ],
      },
      {
        title: 'What is in the bundle',
        blocks: [
          {
            kind: 'table',
            head: ['File', 'What it is'],
            rows: [
              ['KOEI.COM', 'The launcher — 694 bytes, and the file named in SHELL.SYS. It chains FMDRV.COM → OPEN.EXE → MAIN.EXE → END.EXE.'],
              ['FMDRV.COM', 'The resident FM sound driver. Carries "Copyright (C) 1991 KOEI CO.,LTD. JAPAN".'],
              ['OPEN.EXE, MAIN.EXE, END.EXE', 'The three programs the launcher runs, in that order. MAIN.EXE is dated 3 January 1994, and on its own it exits at once — the chain is not optional.'],
              ['SHELL.SYS', 'Ten bytes: KOEI.COM. It is what DOS boots into.'],
              ['SANGOKU3.SAV', 'The save file.'],
              ['HAN.16P, NAME.16P', 'The fonts the game draws its Chinese text with — .16P is a 16-pixel dot font.'],
              ['SNDATA1–6.CIM, SNDATA1–6B.CIM', 'The six scenarios, and a second set beside each of them.'],
              ['MAPDATA.DAT, GRPDATA.DAT, KAODATA.DAT, PACKDATA.DAT, …', 'The map, the graphics, the officer data and the rest of the game\'s data.'],
            ],
          },
        ],
      },
      {
        title: 'Where the facts come from',
        blocks: [
          {
            kind: 'list',
            items: [
              'The game itself — the opening cards, the password screen, the dragon and the tiger, the title menu, the scenario list, the map of China, the 軍事 menu and the 徵兵 that was carried through, all read on the emulator.',
              'FMDRV.COM\'s own string: "Copyright (C) 1991 KOEI CO.,LTD. JAPAN".',
              'KOEI.COM\'s own strings: the four programs it chains, and its error messages — "DISK ERROR  HIT ENTER to RETRY", "Not enough memory.", "$ : cannot execute.", "$ : file access failure.", "$ : password error occurred."',
              'SHELL.SYS out of the archive: KOEI.COM.',
              'The archive listing and checksum of the upstream file.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'jue-zhan-fu-shi-shan',
    collection: 'dos-games',
    name: '决战富士山',
    nameEn: 'Karateka',
    nameEnSource: 'bundle',
    role: 'The Sword Fighter',
    tagline:
      'MS-DOS · 1986 — the arrows walk and six letters fight, so the Action profile is taught q a z w s x.',
    logo: '/img/dos-games/jue-zhan-fu-shi-shan.jpg',
    wikiZh: {
      title: '決戰富士山',
      url: 'https://zh.wikipedia.org/wiki/%E6%B1%BA%E6%88%B0%E5%AF%8C%E5%A3%AB%E5%B1%B1',
    },
    accent: '#229954',
    group: 'j',
    related: ['whereq-dosbox'],
    summary:
      "Jordan Mechner's Karateka, in the 1986 Broderbund release for MS-DOS that the archive carries. The title card names the author and asks for nothing — no password, no serial number, no menu to answer — and the duel on the terrace plays itself. The one thing this page has to explain is the controls: the game walks with the arrows and fights with six letters — q, a, z and w, s, x — and none of them is on the gamepad until you teach it.",
    status: '1986',
    url: 'https://dos-bin.zczc.cz/%E5%86%B3%E6%88%98%E5%AF%8C%E5%A3%AB%E5%B1%B1.zip',
    facts: [
      {label: 'Developer', value: 'Jordan Mechner — the title card says a GAME BY JORDAN MECHNER'},
      {label: 'Publisher', value: 'Broderbund Software — the bundle carries COPYRIGHT 1986 BRODERBUND SOFTWARE'},
      {label: 'Published', value: '1986'},
      {label: 'Platform', value: 'MS-DOS'},
      {label: 'Type', value: 'Action'},
      {label: 'Language', value: 'English'},
      {label: 'Entry point', value: 'KARATEKA.EXE — picked automatically'},
      {label: 'Bundle', value: '92 files · 81,432 bytes'},
    ],
    capabilities: [
      'A sword-fight on a terrace with Mount Fuji behind it: the fighter in pink and the fighter in white, facing each other.',
      'The arrows walk, and six letter keys fight — q, a, z and w, s, x, two columns of three.',
      'The duel plays itself: the title card comes up and the demo starts whether you touch the screen or not.',
      'The Action profile taught the six keys: the D-pad walks under the left thumb, and the six fighting keys sit under the right.',
      'A ⇄ key on the keyboard that trades the arrow pad and the action keys between the two thumbs, for those who play on the keyboard instead.',
    ],
    notice: {
      title: 'About this download',
      text: 'The archive on this page is published for study, communication and preservation only. 决战富士山 is the work of Jordan Mechner and of Broderbund Software; publishing it here claims none of their rights and waives none of them. If you believe this download breaks a licence, a copyright or any other right, tell us and we will take it down.',
    },
    sections: [
      {
        title: 'What it is',
        blocks: [
          {
            kind: 'paragraph',
            text: '决战富士山 is Karateka — the sword-fight Jordan Mechner made, in the 1986 Broderbund release for MS-DOS that the archive carries. The executable holds the line COPYRIGHT 1986 BRODERBUND SOFTWARE, and the title card the game puts up reads a GAME BY JORDAN MECHNER.',
          },
          {
            kind: 'paragraph',
            text: 'The start screen asks for nothing. There is no password, no serial number and no menu to answer: the title card comes up, and the game starts.',
          },
          {
            kind: 'image',
            src: '/img/playground/37-karateka-game.png',
            alt: 'Karateka on a stone terrace with Mount Fuji behind it: the fighter in pink and the fighter in white, facing each other.',
            caption: 'The duel on the terrace, with Mount Fuji behind it — Karateka as it runs inside the app.',
          },
        ],
      },
      {
        title: 'Download the bundle',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The archive is the upstream file, byte for byte. The checksum below is what you should get.',
          },
          {
            kind: 'table',
            head: ['Field', 'Value'],
            rows: [
              ['File', 'jue-zhan-fu-shi-shan.zip'],
              ['Size', '81,432 bytes (80 KB)'],
              ['SHA-256', '920f8479f0ff6407a35980e029a4337ee51f2e6b03448287e1bc8bee52f0055a'],
              ['Contents', '92 files — the game, its levels, its artwork and its palettes'],
              ['Source', 'dos-bin.zczc.cz — the archive this page was generated from'],
            ],
          },
          {
            kind: 'links',
            items: [
              {
                label: 'Download 决战富士山 (80 KB)',
                href: 'https://dos-bin.zczc.cz/%E5%86%B3%E6%88%98%E5%AF%8C%E5%A3%AB%E5%B1%B1.zip',
                external: false,
              },
            ],
          },
        ],
      },
      {
        title: 'Set it up in WhereQ-DOSBox',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The entry point is KARATEKA.EXE, and the app picks it on its own — so import the zip and press Play.',
          },
          {
            kind: 'list',
            items: [
              'Import the zip into the app — the gold File key, then Install a bundle (.zip), and pick the file from your Downloads.',
              "Open the game's row and tap Play. The app starts KARATEKA.EXE.",
              'The title card comes up and the demo fight starts. Nothing is asked of you.',
            ],
          },
          {
            kind: 'paragraph',
            text: "The app writes a RUN.BAT of its own into the folder it unpacks, and that is what it runs. Six lines: it mounts the folder on A: and B:, switches to C:, changes into the game's own directory and starts the entry point.",
          },
        ],
      },
      {
        title: 'How to play',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The controls are the trouble on a phone. The game walks with the arrow keys and fights with six letters — Q, A and Z in one column, W, S and X in the next — and none of the six is on the gamepad as it comes.',
          },
          {
            kind: 'paragraph',
            text: 'The answer is to teach the gamepad the six keys. The Action profile has six buttons on the right that a fight can use — Y and X on top, STR ◂ and STR ▸ under them, then USE and ENT — and each one can be given the key this game reads. Taught, they sit in the same two columns of three as the keys on a keyboard, and the D-pad stays on the arrows, so the left thumb walks and the right thumb fights.',
          },
          {
            kind: 'list',
            items: [
              'In Game Mode, tap the gold profile button until it reads A, for Action.',
              'Long-press the same button and choose Remap buttons & D-pad… — the buttons you can change are outlined in gold.',
              'Tap each of the six buttons and pick its key. If the list does not show the letter, choose ⌨ Press a key… and tap it on the keyboard.',
              'Leave the D-pad on ARROWS — the game walks on the arrow keys.',
            ],
          },
          {
            kind: 'list',
            items: [
              'Button → Teach it',
              'Y → Q',
              'X → W',
              'STR ◂ → A',
              'STR ▸ → S',
              'USE → Z',
              'ENT → X',
            ],
          },
          {
            kind: 'image',
            src: '/img/playground/55-karateka-action-remap.jpg',
            alt: 'Karateka in Game Mode with the Action profile: the 8-way D-pad on the left, and on the right six buttons taught the game\'s keys — Q and W on top, A and S under them, Z and X under those — with JUMP, FIRE, E and R below.',
            caption: 'The Action profile taught the six fighting keys: Q W, A S, Z X. A taught button wears its new key large and keeps the key it used to send underneath — A over “, key”, S over “. key”, Z over Space.',
          },
          {
            kind: 'paragraph',
            text: 'The mapping is remembered for this game, so it is there the next time you press Play, and every other game keeps its own.',
          },
          {
            kind: 'paragraph',
            text: 'If you would rather play on the keyboard, the ⇄ key is the way. It sits on the top row of the left pad, next to RMB, and one tap trades the two thumb pads: the arrow D-pad moves to the right pad, and the action keys — Alt, Ctrl, Shift, Space and Enter — come over to the left.',
          },
          {
            kind: 'image',
            src: '/img/playground/35-swap-key-normal.png',
            alt: 'The on-screen keyboard in its normal state: the arrow pad at the bottom of the left pad, the action keys on the right pad, and the ⇄ key on the top row of the left pad, next to RMB.',
            caption: 'The keyboard as it comes up: the arrow pad under the left thumb, the action keys under the right, and the ⇄ key on the top row of the left pad, next to RMB.',
          },
          {
            kind: 'image',
            src: '/img/playground/36-swap-key-swapped.png',
            alt: 'The same keyboard after one tap on ⇄: the key is lit, the arrow pad is now on the right pad and the action keys are on the left, while the letters stay where they were.',
            caption: 'One tap on ⇄ and the pads trade: the arrow pad is under the right thumb now, the action keys are under the left, the key is lit — and the letters have not moved.',
          },
          {
            kind: 'paragraph',
            text: 'The letters do not move when you swap. The alphabet stays split down the middle — q w e r t, a s d f g and z x c v b on the left, y u i o p, h j k l and n m on the right — which is the whole point of the gesture: all six fighting keys — q w, a s, z x — are on the left half, so your left thumb fights and your right thumb walks.',
          },
          {
            kind: 'paragraph',
            text: 'The app remembers the swap per game, so a two-handed game stays swapped and a mouse game stays normal. The key only shows on a screen wide enough for the two pads.',
          },
          {
            kind: 'paragraph',
            text: 'The keyboard pictures on this page were taken in WhereQ-DOSBox 1.0.0.24 — the release that carries the ⇄ key; A-DOS 1.0.1.1, the app on Google Play, carries it too. The taught Action profile was photographed in WhereQ-DOSBox 1.0.0.26, the release whose Action profile has six buttons and lets Y and X be taught a key.',
          },
          {
            kind: 'paragraph',
            text: 'Verified on the device: the title card, the demo fight, the swap of the two pads, and the six fighting keys taught to the Action profile and played with.',
          },
        ],
      },
      {
        title: 'What is in the bundle',
        blocks: [
          {
            kind: 'table',
            head: ['File', 'What it is'],
            rows: [
              ['KARATEKA.EXE', 'The game itself, and the entry point the app starts.'],
              ['KM*.DAT', '28 files — the levels, and the data each one needs.'],
              ['KM*.IND', '29 files — the index that goes with each level.'],
              ['CASTLE.BCG, FUJI.BCG, TITLE.BCG', 'The artwork behind the game: the castle, Mount Fuji and the title card.'],
              ['ALLPAL, PRNGAL, ALLCAL, ALLBAL, ALLGAL, ALLVAL', 'The palettes and the castle and balance tables, with the numbered BAL and CAL files that go with them.'],
              ['ALLPAL.BAK', 'The palette, kept a second time in case the first is written over.'],
            ],
          },
        ],
      },
      {
        title: 'Where the facts come from',
        blocks: [
          {
            kind: 'list',
            items: [
              'The game itself — the title card, the demo fight and the swap of the two pads, all read on the emulator.',
              "KARATEKA.EXE's own strings: COPYRIGHT 1986 BRODERBUND SOFTWARE.",
              'The archive listing and checksum of the upstream file.',
              "The app's own user guide, for what the ⇄ key does and where it sits, and for how a button is taught a key.",
              'The six fighting keys — Q, A, Z, W, S and X — found by playing the game, and the Action profile taught them on a phone.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'tou-jin-zi',
    collection: 'dos-games',
    name: '偷金子',
    nameEn: 'Lode Runner',
    nameEnSource: 'bundle',
    role: 'The Gold Collector',
    tagline:
      'MS-DOS · 1998 — the game plays itself if you wait, and its own speed lives behind Esc.',
    logo: '/img/dos-games/tou-jin-zi.jpg',
    accent: '#CD6155',
    group: 't',
    related: ['whereq-dosbox'],
    summary:
      "Lode Runner — the 1983 game Doug Smith made at Broderbund, in the DOS build by Doug Greene that the archive carries. The title card says who made it and asks for nothing: any key starts the game, and if you press nothing at all the game plays itself. The speed is the game's own, and it is not where a newcomer expects it — it sits in the in-game menu, behind Esc.",
    status: '1998',
    url: 'https://dos-bin.zczc.cz/%E5%81%B7%E9%87%91%E5%AD%90.zip',
    facts: [
      {label: 'Developer', value: 'Doug Smith — the title card says created by Doug Smith'},
      {label: 'Publisher', value: 'Broderbund Software — the title card says BRODERBUND SOFTWARE Presents'},
      {label: 'DOS build', value: 'Doug Greene — the title card says Version for IBM by Doug Greene'},
      {label: 'Published', value: '1983 — the game\'s own copyright; this copy was built in 1998'},
      {label: 'Platform', value: 'MS-DOS'},
      {label: 'Type', value: 'Action'},
      {label: 'Language', value: 'English'},
      {label: 'Entry point', value: 'LR.COM — picked automatically'},
      {label: 'Bundle', value: '2 files · 49,883 bytes'},
    ],
    capabilities: [
      'Climb the level, take the gold and leave the guards behind — the ladders, the bricks and the gold are all on the screen at once.',
      'The game walks on the numeric keypad, not on the arrows: its own key code reads only the keypad block, and the arrows are the menu keys — they set the speed, a number from 1 to 9.',
      'The duel with yourself: press nothing and the game plays a demo, and the score climbs while you watch.',
      'A gamepad in the app, with a D-pad that can send the arrows, the numpad or WASD.',
    ],
    notice: {
      title: 'About this download',
      text: 'The archive on this page is published for study, communication and preservation only. 偷金子 is the work of Doug Smith, of Doug Greene and of Broderbund Software; publishing it here claims none of their rights and waives none of them. If you believe this download breaks a licence, a copyright or any other right, tell us and we will take it down.',
    },
    sections: [
      {
        title: 'What it is',
        blocks: [
          {
            kind: 'paragraph',
            text: '偷金子 is Lode Runner — the 1983 game Doug Smith made at Broderbund, in the DOS build by Doug Greene that the archive carries. The title card says all of it, line by line: BRODERBUND SOFTWARE, Presents, Lode Runner, created by Doug Smith, Version for IBM by Doug Greene, © 1983 Doug Smith.',
          },
          {
            kind: 'paragraph',
            text: 'The archive\'s own copy is dated 1998, and the program carries the name ORIGIN inside it — the publisher this copy was made for. The catalogue page for this bundle read the 1983 copyright line as belonging to the runtime library the program links; the title card shows it is the game\'s own.',
          },
          {
            kind: 'image',
            src: '/img/playground/38-lode-runner-game.png',
            alt: 'Lode Runner running inside WhereQ-DOSBox in Game Mode: the eight-way D-pad on the left with the chip under it reading NUMPAD, and the level behind it — the cyan bricks, the ladders, the gold and the guards in pink — with the score, the men left and the level along the bottom.',
            caption: 'Game Mode with the D-pad chip reading NUMPAD, and the game behind it: the bricks, the ladders, the gold, and the guards in pink.',
          },
        ],
      },
      {
        title: 'Download the bundle',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The archive is the upstream file, byte for byte. The checksum below is what you should get.',
          },
          {
            kind: 'table',
            head: ['Field', 'Value'],
            rows: [
              ['File', 'tou-jin-zi.zip'],
              ['Size', '49,883 bytes (49 KB)'],
              ['SHA-256', '15d9001b3c0dc95102d594bd4ce8ed4b08494626dd081b53e8b4c390525848aa'],
              ['Contents', '2 files — the program and its levels'],
              ['Source', 'dos-bin.zczc.cz — the archive this page was generated from'],
            ],
          },
          {
            kind: 'links',
            items: [
              {
                label: 'Download 偷金子 (49 KB)',
                href: 'https://dos-bin.zczc.cz/%E5%81%B7%E9%87%91%E5%AD%90.zip',
                external: false,
              },
            ],
          },
        ],
      },
      {
        title: 'Set it up in WhereQ-DOSBox',
        blocks: [
          {
            kind: 'paragraph',
            text: 'The entry point is LR.COM, and the app picks it on its own — so import the zip and press Play.',
          },
          {
            kind: 'list',
            items: [
              'Import the zip into the app — the gold File key, then Install a bundle (.zip), and pick the file from your Downloads.',
              "Open the game's row and tap Play. The app starts LR.COM.",
              'The title card comes up: Press <keys> or buttons to play game, or <Esc> to other options.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'The app writes a RUN.BAT of its own into the folder it unpacks, and that is what it runs. Six lines, in full: @ECHO OFF, MOUNT A GAMES/G2 >NUL, MOUNT B GAMES/G2 >NUL, C:, CD \\GAMES\\G2, LR.COM. The two MOUNT lines put the game on A: and B: as well, so the program finds itself whichever drive it looks in.',
          },
        ],
      },
      {
        title: 'How to play',
        blocks: [
          {
            kind: 'paragraph',
            text: 'Press any key and the game starts at level 1. Press nothing at all and it starts anyway — the game plays a demo of itself: the score climbs from 250 through 9 025 and the level number goes up while you watch.',
          },
          {
            kind: 'paragraph',
            text: 'The menu is the other half of the answer. Press Esc and the status line is replaced by two lines of shortcuts: K(eyboard  S(ound  M(en=004  L(evel=001 on the first, and ←→(gamespeed=5  X,Y(flip  A(bort  Q(uit on the second.',
          },
          {
            kind: 'image',
            src: '/img/playground/41-lode-runner-speed.png',
            alt: 'Lode Runner with its in-game menu open: the top line reads K(eyboard S(ound M(en=004 L(evel=001, and the line below reads ←→(gamespeed=5 X,Y(flip A(bort Q(uit.',
            caption: "The game's own menu, opened with Esc — and the speed on the second line: ←→(gamespeed=5. Those arrows move this number, and nothing else.",
          },
          {
            kind: 'paragraph',
            text: 'That is the speed the game means: its own. The ← and → arrow keys lower and raise the number after gamespeed=, and it runs from 1 to 9. It starts at 5.',
          },
          {
            kind: 'list',
            items: [
              'Press Esc to open the menu. The speed is on the second line.',
              'Tap ← to slow the game down and → to speed it up. The number changes as you press.',
              'Press Esc again to close the menu and carry on playing.',
            ],
          },
          {
            kind: 'paragraph',
            text: 'Verified on the emulator: ← took the number from 5 down to 4, and the arrow ran on down to 1 and up to 9. At 9 the game moved on every frame it was watched over; at 1 it sometimes did not move at all between two frames — 9 is the fast end.',
          },
          {
            kind: 'paragraph',
            text: 'The app has a gamepad too. The Konami code on the on-screen keyboard — ↑ ↑ ↓ ↓ ← → ← →, then B and A, with Caps Lock on first — flips the pads into Game Mode, and the D-pad there can send the arrows, the numpad, WASD or keys of your own choosing. The chip at the bottom left carries the name of the mode it is in, so one tap changes it: ARROWS, NUMPAD, WASD, CUSTOM, and round again.',
          },
          {
            kind: 'image',
            src: '/img/playground/39-game-mode-arrows.png',
            alt: 'The app in Game Mode with Lode Runner running behind the gamepad: an eight-way D-pad on the left, and at the bottom left a chip reading ARROWS over the sub-label ⇄ d-pad.',
            caption: 'Game Mode: the D-pad chip at the bottom left reads ARROWS. Those are the keys the menu of this game listens to — the gamespeed line — and not the ones its runner walks on.',
          },
          {
            kind: 'image',
            src: '/img/playground/40-game-mode-numpad.png',
            alt: 'The same gamepad after one tap on the D-pad chip: the chip now reads NUMPAD over the sub-label ⇄ d-pad.',
            caption: 'One tap on that chip and it reads NUMPAD. The D-pad then sends the numeric keypad — 8, 2, 4 and 6, and a diagonal a single 7, 9, 1 or 3 — and that is the keyboard this game reads.',
          },
          {
            kind: 'paragraph',
            text: 'This game walks on the numeric keypad, so the chip belongs on NUMPAD and not on ARROWS. Read the program and it says so: LR.COM takes its keys through INT 16h and recognises only the scan codes 0x47–0x50, the numeric keypad block; a key that arrives with no ASCII behind it — which is what an arrow key is — is turned into one of the menu codes of the game first, so the arrows can move the gamespeed line in the menu and nothing else. The D-pad of the app in NUMPAD mode is the only control here that emits those keypad keys: kp_8, kp_4, kp_6 and kp_2 for the four directions, and kp_7, kp_9, kp_1 and kp_3 for the diagonals. The on-screen keyboard cannot: it sends the number row and the letters, and this game reads neither. The chip takes care of the rest: from WhereQ-DOSBox 1.0.0.27 — and from A-DOS 1.0.1.4, the app on Google Play — it sends the guest a Num Lock with the switch, so the keypad arrives in its digit form — the form this game reads.',
          },
          {
            kind: 'paragraph',
            text: 'And here is the proof, measured on the emulator on level 1: the runner stood at the far left of the bottom row, the NUMPAD right of the D-pad was held for 1.8 seconds, and the runner stood 693 pixels further right — with the level itself in exactly the same place, the bricks, the ladders and the gold, so the distance is the runner’s own and not the scroll that follows it. The same 1.8-second hold with the chip on ARROWS, and then on WASD, moved the runner 0 pixels.',
          },
          {
            kind: 'image',
            src: '/img/playground/56-lode-runner-numpad-before.png',
            alt: 'Lode Runner on level 1 at the start of the measurement: the runner is the white figure on the bottom row at the far left, and the D-pad chip at the bottom left of the gamepad reads NUMPAD.',
            caption: 'Before: the runner at the start of level 1, at the far left of the bottom row.',
          },
          {
            kind: 'image',
            src: '/img/playground/57-lode-runner-numpad-after.png',
            alt: 'The same level 1.8 seconds later, after the NUMPAD right of the D-pad was held: the white runner stands 693 pixels further right, and the bricks, the ladders and the gold are in the same places.',
            caption: 'After: the same runner, 693 pixels to the right, the level unmoved behind it.',
          },
          {
            kind: 'image',
            src: '/img/playground/58-lode-runner-numpad-press.png',
            alt: 'The gamepad with the right arm of the D-pad lit gold under a finger, and the white runner of Lode Runner mid-stride behind it.',
            caption: 'The key being held: the right arm of the D-pad lit, the runner mid-stride behind the gamepad. What that key sends is the keypad 6.',
          },
          {
            kind: 'image',
            src: '/img/playground/59-lode-runner-key-bindings.png',
            alt: 'The key setup screen of Lode Runner itself, reached from its Esc menu: the line reads Key to MOVE RIGHT is <6 num>: enter new key, <Enter> for next key, <Esc> exits.',
            caption: "The game's own key setup screen: Key to MOVE RIGHT is <6 num>. That is the binding the NUMPAD D-pad has to hit, in the game's own words.",
          },
          {
            kind: 'paragraph',
            text: 'The same screen is where the one direction the D-pad cannot give this game shows up: MOVE LEFT is the space bar, not the keypad 4. Measured, the keypad 4 of the NUMPAD D-pad moved the runner 0 pixels, while the space bar of the gamepad — its USE button — walked it 1 170 pixels to the left in one and a half seconds. If the runner will not go left, that is the binding talking, and the fix is the space bar.',
          },
          {
            kind: 'paragraph',
            text: 'One thing to know about the keypad: the BIOS of the guest decides what a keypad key looks like on the way in. With NumLock on, the BIOS hands the game the digit together with the keypad scan code; with NumLock off it hands over the arrow form instead, and this game stops walking. Verified on the emulator with NumLock on: a keypad key arrives as a digit — tapped into the initials field of the high-score table of the game it typed a 4, and three of them made the entry 444. Since WhereQ-DOSBox 1.0.0.27 — and since A-DOS 1.0.1.4, the build on Google Play — the app takes that flag on itself: switch the D-pad to NUMPAD and it sends one Num Lock to the guest, so the keypad arrives in its digit form without the reader touching anything. Measured on the release-signed A-DOS build: a keypad 6 typed nothing before the switch and a 6 after it, the command line reading C:\\>BAa6, and a held NUMPAD right in 偷金子 walked the runner over the gold, the score going from 00000000 to 00000250 with the level unmoved and the man counter still at 001.',
          },
          {
            kind: 'paragraph',
            text: 'The trap is worth naming, because on the screen it looks exactly like a broken D-pad. This game decides for itself whether it reads the keyboard, and it says so: open the in-game menu with Esc and the first slot of the top line reads K(eyboard or J(oystick — the game’s own input switch, and the key that names the slot is the key that flips it. When the game is not reading the keyboard, nothing the app sends moves anything: six different inputs were measured on such a guest and the runner moved 0 pixels for every one of them, the NUMPAD right among them, while the guards walked in towards him and the men counter dropped. That the game was not reading it, and that the D-pad was not broken, is plain from the game’s own initials field: it would not take a letter at all, not even one injected as an Android key event — the very path a hardware keyboard takes. One level down there is a second switch: the BIOS of a booted DOS hands a keypad key over as a digit when Num Lock is on and in its cursor form when it is off, and this game turns the cursor form into one of its menu codes before it looks at it; since WhereQ-DOSBox 1.0.0.27 — and since A-DOS 1.0.1.4, the build on Google Play — the app turns the guest’s Num Lock on by itself the moment the chip reads NUMPAD, so the keypad arrives as digits and this game reads it — measured on the published app, where at the guest’s own command line a keypad key typed nothing before the switch and a digit after it. So the one thing left to check is the game’s own: its menu slot has to be on the keyboard. With that right the NUMPAD right of the D-pad walks the runner 693 pixels across level 1 — the pair of pictures above — while ARROWS and WASD move it 0.',
          },
          {
            kind: 'paragraph',
            text: 'Whether the runner moved is not something to read off the screen alone. The level scrolls to follow it once it gets near the edge, so its place on the screen can stay the same while it walks, and a game left alone plays a demo of itself: the score climbs, the men counter drops, and the demo’s runner plays the level instead of you. The honest witness is the runner measured against the level itself — the bricks, the ladders and the gold do not move while it does, and over the 693 pixels above the level did not scroll at all. A hold of a key this game does not read — the ARROWS right, the WASD right, the keypad 4 — moved it 0 pixels on the very same level.',
          },
          {
            kind: 'paragraph',
            text: 'The pictures on this page were taken in WhereQ-DOSBox 1.0.0.26.',
          },
        ],
      },
      {
        title: 'What is in the bundle',
        blocks: [
          {
            kind: 'table',
            head: ['File', 'What it is'],
            rows: [
              ['LR.COM', 'The game itself, and the entry point the app starts — 43,068 bytes.'],
              ['LODERUN.DAT', 'The levels — 81,920 bytes.'],
              ['RUN.BAT', 'Written by the app, not by the release: it mounts the folder and starts LR.COM.'],
            ],
          },
        ],
      },
      {
        title: 'Where the facts come from',
        blocks: [
          {
            kind: 'list',
            items: [
              'The game itself — the title card, the demo, the menu and the speed, all read on the emulator.',
              'The program LR.COM itself, read for the scan codes its key handler accepts — the numeric keypad block, and the branch that turns a key with no ASCII into a menu code.',
              'The RUN.BAT the app wrote, read out of the folder it unpacked the bundle into.',
              'The archive listing and checksum of the upstream file.',
              "The app's own user guide, for the Game Mode code and the D-pad chip.",
            ],
          },
        ],
      },
    ],
  },
];

/**
 * The played games by id.
 *
 * A route needs one game, and this is how it asks for it — the whole
 * module is small, and seven pages share it.
 */
export const PLAYED_BY_ID: Record<string, AtlasEntry> = Object.fromEntries(
  PLAYED_GAMES.map((game) => [game.id, game]),
);
