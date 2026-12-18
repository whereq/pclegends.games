#!/usr/bin/env python3
"""Collect DOS programs from the Internet Archive — metadata only, nothing downloaded.

The archive's first 1,898 games are the whole of rwv/chinese-dos-games. The
next shelves come from the Internet Archive's MS-DOS software library: its
games go into the games catalogue, and everything else that runs on DOS —
utilities, editors, finance programs, graphics, music, education — into the
software section.

No bundle is downloaded or kept. A page is built from what the archive
already publishes about an item:

  * its metadata record — the title, the description, the command DOSBox
    starts it with, the zip the emulator loads, with its size, MD5 and SHA-1;
  * the archive's listing of that zip (archive.org/download/<item>/<zip>/),
    which names every file inside it with its date and size — enough for
    the file list, the year the files were built, and the entry point.

The download button on the page points at the zip on archive.org, so the
file goes from the archive to the reader and touches nothing of ours.

Two steps, each resumable, per collection:

    collect-ia-dos.py metadata [--collection softwarelibrary_msdos_shareware]
    collect-ia-dos.py facts    [--collection ...]

`metadata` reads every item's record into manifest.json and sorts it into
`game`, `software` or `unsure` (see `classify`). An item already in the
manifest is never re-read, so a hand review of the `kind` survives a re-run;
`unsure` items are not imported.

`facts` reads each kept item's zip listing and writes facts.json, the file
the generator reads.

Everything is written under ~/git/dos/ia/<collection>/. Nothing in this
repository is changed.
"""

from __future__ import annotations

import argparse
import collections
import concurrent.futures
import html
import json
import os
import re
import sys
import threading
import time
import urllib.parse
import urllib.request

SEARCH = 'https://archive.org/advancedsearch.php'
METADATA = 'https://archive.org/metadata/'
DOWNLOAD = 'https://archive.org/download/'
USER_AGENT = 'pclegends-archive-collector/1.0'

# ── games or software ──────────────────────────────────────────────────────
#
# The shareware library files many titles under a prefix that says what the
# program is. Where it does not, the description decides; where neither does,
# the item is `unsure` until a person looks at it.
SOFTWARE_PREFIXES = {
    'Personal Finance', 'Diagnostics', 'Graphics', 'Disk Utility', 'Editor',
    'Shareware Utility', 'Music',
    # the applications and text-editor libraries file their titles this way
    'Text Editor', 'MS-DOS Application', 'MS-DOS', 'Programming Language', 'Emulation',
}
GAME_PREFIXES = {'Shareware Game'}
PROGRAM_WORDS = (
    'utility', 'database', 'spreadsheet', 'word processor', 'checkbook',
    'accounting', 'mailing list', 'disk ', 'printer', 'label', 'invoice',
    'budget', 'inventory', 'loan', 'calculator', 'text editor', 'compiler',
    'directory', 'file manager', 'backup', 'virus', 'tsr', 'keyboard macro',
    'unprotect', 'menu system', 'calendar', 'address book',
)
GAME_WORDS = (
    'game', 'play', 'player', 'arcade', 'adventure', 'puzzle', 'shoot',
    'level', 'score', 'enemy', 'enemies', 'monster', 'maze', 'cards', 'chess',
    'solitaire', 'tetris', 'quest', 'dungeon', 'race', 'racing', 'pinball',
    'trivia', 'board', 'strategy', 'space', 'alien', 'hero',
)

# ── the games catalogue's categories ───────────────────────────────────────
#
# The first that matches is the game's primary. A game that matches none is
# filed under action, which is what most of the undescribed shareware of the
# period is. Card, board, word, casino and trivia games are puzzle games here,
# the way the Chinese collection files them (its PUZ is 益智).
GAME_CATEGORY_WORDS = [
    ('text-adventure', ('text adventure', 'interactive fiction', 'colossal cave', 'zork',
                        'text-based', 'text based')),
    ('role-playing', ('role-playing', 'role playing', 'rpg', 'roguelike', 'rogue-like',
                      'nethack', 'moria', 'larn', 'd&d', 'dnd', 'dungeon')),
    ('sports', ('football', 'basketball', 'baseball', 'golf', 'bowling', 'tennis', 'soccer',
                'hockey', 'volleyball', 'darts', 'pool', 'billiard', 'boxing', 'racing',
                'rally', 'race ', 'supercross', 'softball', 'olympic')),
    ('simulation', ('simulat', 'flight', 'pilot', 'lander', 'trucker', 'tycoon',
                    'stock market', 'real estate')),
    ('strategy', ('strategy', 'conquest', 'conquer', 'empire', 'war game', 'wargame',
                  'battleship', 'artillery', 'risk', 'diplomacy', 'stratego')),
    ('adventure', ('adventure', 'quest', 'detective', 'mystery', 'whodunit', 'explore')),
    ('puzzle', ('puzzle', 'tetris', 'sliding', 'logic', 'maze', 'crossword', 'word game',
                'cryptogram', 'mastermind', 'solitaire', 'card game', 'cards', 'poker',
                'blackjack', 'rummy', 'cribbage', 'pinochle', 'chess', 'checkers', 'reversi',
                'othello', 'backgammon', 'gammon', 'domino', 'dice', 'yahtzee', 'slot',
                'casino', 'keno', 'trivia', 'quiz', 'tic-tac-toe', 'tic tac toe', 'scrabble',
                'boggle', 'monopoly', 'mahjong', 'educational', 'math', 'spelling')),
]

# ── the software section's categories ──────────────────────────────────────
#
# The shareware library's own prefixes first, then words in the title and
# description. A program that matches none is a utility.
SOFTWARE_PREFIX_CATEGORY = {
    'Personal Finance': 'finance',
    'Diagnostics': 'system',
    'Disk Utility': 'system',
    'Graphics': 'graphics',
    'Editor': 'editors',
    'Music': 'music',
    'Educational': 'education',
    'Demo': 'demoscene',
    'Shareware Utility': 'utilities',
    'Text Editor': 'editors',
}
SOFTWARE_CATEGORY_WORDS = [
    # before education: a "Morse tutor" is a radio program first. Only words a
    # radio or modem program would use; "e-mail me", "fax" and "internet" turn
    # up in the notes of any program. COMMUNICATIONS_TITLE_WORDS adds the
    # words that only count in the title.
    ('communications', ('morse', ' cw ', 'ham radio', 'amateur radio', 'call sign', 'modem',
                        'packet radio', 'packet terminal', ' tnc', 'telnet', 'procomm',
                        'laplink', 'web browser', 'terminal emulator', 'terminal program')),
    ('demoscene', ('demoscene', 'demo group', 'intro', 'soundblaster demo', 'vga demo',
                   'demo party')),
    ('finance', ('finance', 'checkbook', 'budget', 'loan', 'mortgage', 'accounting', 'invoice',
                 'stock', 'investment', 'tax', 'bank', 'payroll', 'amortization')),
    ('editors', ('editor', 'word processor', 'text ', 'outline', 'spell')),
    ('graphics', ('graphic', 'paint', 'draw', 'image', 'gif', 'pcx', 'fractal', 'cad',
                  'screen saver', 'slideshow', 'animation')),
    ('music', ('music', 'midi', 'sound', 'tracker', 'mod player', 'audio', 'song')),
    ('education', ('educational', 'tutor', 'learn', 'teach', 'flash card', 'flashcard',
                   'typing', 'vocabulary', 'math', 'spelling', 'language')),
    ('system', ('disk', 'diagnostic', 'benchmark', 'memory', 'backup', 'virus', 'format',
                'hard drive', 'system', 'cpu', 'bios', 'tsr', 'file manager', 'archiver',
                'compress', 'shell', 'menu')),
    ('productivity', ('database', 'spreadsheet', 'calendar', 'address', 'mailing', 'label',
                      'inventory', 'organizer', 'planner', 'recipe', 'catalog', 'collection',
                      'record', 'tracker')),
    ('programming', ('compiler', 'basic', 'pascal', 'assembler', 'programming', 'debugger',
                     'disassembler', 'language')),
]

# A category the title alone decides. A compiler's or a modem program's notes
# mention sound, text, graphics and money; the title says what it is.
TITLE_CATEGORIES = [
    ('programming', ('turbo c ', 'turbo c+', 'turbo pascal', 'turbo assembler', 'qbasic', 'quickbasic',
                     'gwbasic', 'visual basic', 'lua ', 'python', 'compiler', 'assembler',
                     ' asm', 'ypsilax')),
    ('communications', ('terminal', 'bbs', 'browser', 'lynx', ' cw', 'morse', 'procomm',
                        'laplink')),
]

_lock = threading.Lock()


def log(message: str) -> None:
    with _lock:
        print(message, flush=True)


def fetch(url: str, retries: int = 4) -> bytes:
    last = None
    for attempt in range(retries):
        try:
            request = urllib.request.Request(url, headers={'User-Agent': USER_AGENT})
            with urllib.request.urlopen(request, timeout=120) as response:
                return response.read()
        except Exception as error:  # noqa: BLE001 — every failure is retried
            last = error
            time.sleep(2 ** attempt)
    raise RuntimeError(f'{url}: {last}')


def text(value) -> str:
    if isinstance(value, list):
        value = ' '.join(str(v) for v in value)
    return str(value or '').strip()


def prefix_of(title: str) -> str:
    return title.split(':', 1)[0].strip() if ':' in title else ''


def classify(title: str, description: str) -> tuple[str, str]:
    """('game' | 'software' | 'unsure', why)."""
    prefix = prefix_of(title)
    if prefix in SOFTWARE_PREFIXES:
        return 'software', f'title prefix "{prefix}"'
    if prefix in GAME_PREFIXES:
        return 'game', f'title prefix "{prefix}"'
    words = f'{title} {description}'.lower()
    programs = [w for w in PROGRAM_WORDS if w in words]
    games = [w for w in GAME_WORDS if w in words]
    if prefix == 'Educational':
        if games and not programs:
            return 'game', f'educational, and says {games[:3]}'
        return 'software', 'educational, not described as a game'
    if games and not programs:
        return 'game', f'says {games[:3]}'
    if programs and not games:
        return 'software', f'says {programs[:3]}'
    return 'unsure', f'game words {games[:3]}, program words {programs[:3]}'


def categorise(kind: str, title: str, description: str) -> list[str]:
    words = f' {title} {description} '.lower()
    if kind == 'game':
        found = [c for c, keys in GAME_CATEGORY_WORDS if any(k in words for k in keys)]
        return found[:2] or ['action']
    found = []
    prefix_category = SOFTWARE_PREFIX_CATEGORY.get(prefix_of(title))
    if prefix_category:
        found.append(prefix_category)
    for category, keys in SOFTWARE_CATEGORY_WORDS:
        if category not in found and any(k in words for k in keys):
            found.append(category)
    named = f' {title.lower()} '
    for category, keys in TITLE_CATEGORIES:
        if any(k in named for k in keys) or (category == 'communications' and category in found):
            # The program does one thing: "sound", "text" and "introduction"
            # in its notes do not make it a music program, an editor or a
            # demo. A tutor or a trainer is education as well.
            return [category] + (['education'] if 'education' in found else [])
    return found[:2] or ['utilities']


def clean_title(title: str) -> str:
    """The program's name: no filing prefix, no version, no "from Some Software".

    The archive's titles are often the uploader's one-line blurb — "KEN'S
    LABYRINTH from EPIC MEGAGAMES!", "Billy The Kid 1.0 from Alive Software",
    "Ant Run  v2.0". The page wants the name, so the version and the credit
    come off (the credit is kept on the page from the archive's own field),
    and a title in capitals is set in ordinary case.
    """
    import string
    prefix = prefix_of(title)
    name = title
    if prefix in SOFTWARE_PREFIXES | GAME_PREFIXES | {'Shareware', 'Educational', 'Demo'}:
        name = title.split(':', 1)[1]
    name = re.sub(r'\s+', ' ', name).strip()
    original = name
    # "… from Epic MegaGames!", "… by RAD Software", "… - Shareware"
    name = re.sub(r'\s+(?:from|by)\s+[A-Z0-9&].*$', '', name)
    name = re.sub(r'\s*[-–]\s*(?:shareware|freeware|demo version)\b.*$', '', name, flags=re.I)
    # "v2.0", "Ver.5.30", "Version 1.0", "V4.0", a bare "1.1" at the end, and what follows it
    name = re.sub(r'\s*\b(?:v|ver\.?|version)\s*\d[\w.]*.*$', '', name, flags=re.I)
    name = re.sub(r'\s+\d+(?:\.\d+)+[a-z]?$', '', name)
    name = re.sub(r'\.(?:exe|com|bat)$', '', name, flags=re.I)   # "TETRIS.EXE"
    name = re.sub(r'\s*\.{2,}.*$', '', name)                      # "BipBop II ...NEW"
    name = name.strip(' -–:,!.')
    if len(name) < 2:
        name = original
    letters = [c for c in name if c.isalpha()]
    if letters and all(c.isupper() for c in letters) and len(letters) > 3:
        name = string.capwords(name.lower())
    return name


def clean_description(value: str) -> str:
    value = re.sub(r'<[^>]+>', ' ', value)
    value = html.unescape(value)
    # Box-drawing banners and runs of punctuation are decoration, not words.
    value = re.sub(r'[▀-▟─-╿]+', ' ', value)
    value = re.sub(r'([*=_\-~!#.|])\1{2,}', ' ', value)
    value = re.sub(r'\s+', ' ', value).strip()
    if len(value) > 600:
        cut = value[:600]
        value = cut[:cut.rfind(' ')] + ' …'
    return value


# ── step 1: metadata ───────────────────────────────────────────────────────

def item_ids(collection: str, top: int = 0) -> list[str]:
    """Every item in the collection — or, with `top`, the `top` most downloaded.

    A library too big for the site (MS-DOS Games holds 8,940) is taken from
    the top: the archive's download count is the plainest measure of what
    people come looking for.
    """
    params = {
        'q': f'collection:{collection} AND mediatype:software', 'fl[]': 'identifier',
        'rows': top or 30000, 'output': 'json',
    }
    if top:
        params['sort[]'] = 'downloads desc'
    docs = json.loads(fetch(f'{SEARCH}?{urllib.parse.urlencode(params)}'))['response']['docs']
    return sorted(doc['identifier'] for doc in docs)


def read_item(identifier: str) -> dict:
    record = json.loads(fetch(METADATA + identifier))
    meta = record.get('metadata', {})
    files = record.get('files', [])
    zips = [f for f in files if f.get('format') == 'ZIP' or f['name'].lower().endswith('.zip')]
    # The emulator loads the item's own zip; where there are several, the
    # largest is the program and the rest are extras.
    bundle = max(zips, key=lambda f: int(f.get('size') or 0)) if zips else None
    title = text(meta.get('title'))
    description = text(meta.get('description'))
    kind, why = classify(title, description)
    screenshot = next((f['name'] for f in files if f.get('format') == 'Emulator Screenshot'), None)
    return {
        'identifier': identifier,
        'title': title,
        'description': description,
        'year': text(meta.get('year') or meta.get('date'))[:4],
        'creator': text(meta.get('creator')),
        'start': text(meta.get('emulator_start')),
        'emulator': text(meta.get('emulator')),
        'bundle': bundle and {
            'name': bundle['name'],
            'size': int(bundle.get('size') or 0),
            'md5': bundle.get('md5'),
            'sha1': bundle.get('sha1'),
            'url': DOWNLOAD + identifier + '/' + urllib.parse.quote(bundle['name']),
        },
        'screenshot': screenshot and DOWNLOAD + identifier + '/' + urllib.parse.quote(screenshot),
        'page': 'https://archive.org/details/' + identifier,
        'kind': kind,
        'why': why,
    }


def save(path: str, items) -> None:
    tmp = path + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as handle:
        json.dump(items, handle, ensure_ascii=False, indent=1)
    os.replace(tmp, path)


def collect_metadata(collection: str, out: str, workers: int, top: int = 0) -> None:
    path = os.path.join(out, 'manifest.json')
    manifest = {}
    if os.path.exists(path):
        manifest = {item['identifier']: item for item in json.load(open(path, encoding='utf-8'))}
    ids = item_ids(collection, top)
    todo = [i for i in ids if i not in manifest]
    log(f'metadata: {len(ids)} items in {collection}, {len(todo)} still to read')

    def one(identifier):
        try:
            return read_item(identifier)
        except Exception as error:  # noqa: BLE001
            log(f'  failed {identifier}: {error}')
            return None

    with concurrent.futures.ThreadPoolExecutor(workers) as pool:
        for count, item in enumerate(pool.map(one, todo), 1):
            if item:
                manifest[item['identifier']] = item
            if count % 100 == 0:
                log(f'  {count}/{len(todo)}')
                save(path, sorted(manifest.values(), key=lambda i: i['identifier']))
    save(path, sorted(manifest.values(), key=lambda i: i['identifier']))
    kinds = collections.Counter(item['kind'] for item in manifest.values())
    log(f'metadata: {len(manifest)} items — {dict(kinds)} → {path}')


# ── step 2: facts, from the archive's listing of the zip ───────────────────

ROW = re.compile(r'<tr>(.*?)</tr>', re.S)


def zip_listing(url: str) -> list[dict]:
    """Every file in a zip on archive.org: path, date and size — read, not downloaded."""
    page = fetch(url.rstrip('/') + '/').decode('utf-8', 'replace')
    files = []
    for row in ROW.findall(page):
        # The archive's listing never closes its cells, so a row is split
        # on the opening tags rather than matched cell by cell.
        cells = [html.unescape(re.sub(r'<[^>]+>', '', c)).strip()
                 for c in re.split(r'<td[^>]*>', row)[1:]]
        if len(cells) < 4 or not cells[0] or cells[0].endswith('/'):
            continue
        name, _, stamp, size = cells[:4]
        files.append({'path': name, 'date': stamp, 'size': int(size) if size.isdigit() else 0})
    return files


def modal_year(files: list[dict]):
    years = collections.Counter()
    for f in files:
        match = re.match(r'(19[89]\d|20[0-2]\d)-', f['date'])
        if match:
            years[int(match.group(1))] += 1
    if not years:
        return None, {}
    return years.most_common(1)[0][0], {str(y): n for y, n in sorted(years.items())}


def entry_point(start: str, files: list[dict]):
    """The file the archive's emulator starts, as it is named inside the zip."""
    names = {f['path'].replace('\\', '/').lower(): f['path'] for f in files}
    command = start.replace('\\', '/').split()[0] if start.strip() else ''
    if command:
        if command.lower() in names:
            return os.path.basename(names[command.lower()])
        for suffix in ('', '.exe', '.com', '.bat'):
            for low, real in names.items():
                if low.endswith('/' + command.lower() + suffix) or low == command.lower() + suffix:
                    return os.path.basename(real)
        return os.path.basename(command)
    for suffix in ('.exe', '.com', '.bat'):
        for f in files:
            if f['path'].lower().endswith(suffix):
                return os.path.basename(f['path'])
    return None


# Collections whose titles are "Name - what it does": the name is the part
# before the dash. Only where it was true from the start — a collection
# already published keeps its names, because a name is a page's URL.
NAME_DASH_COLLECTIONS = {'softwarelibrary_msdos_apps'}


# Collections that file a title as "Hobbit, The": the page says "The Hobbit".
# Not the libraries published before this rule, for the same reason as above.
ARTICLE_LAST_COLLECTIONS = {'softwarelibrary_msdos_games', 'fin-dos-games',
                            'softwarelibrary_msdos_showcase'}


def item_name(collection: str, item: dict) -> str:
    """The page's name: a hand-set `name` in the manifest, else the cleaned title."""
    if item.get('name'):
        return item['name']
    name = clean_title(item['title'])
    if collection in NAME_DASH_COLLECTIONS and ' - ' in name:
        head, tail = name.split(' - ', 1)
        if len(tail.split()) >= 4 and len(head) >= 2:
            name = head
    if collection in ARTICLE_LAST_COLLECTIONS:
        # "Hobbit, The" and "Ultimate DOOM, The - Thy Flesh" alike
        name = re.sub(r'^(.+?), (The|A|An)\b(.*)$', r'\2 \1\3', name)
        # "Tapper DOS version", "Pocahontas MS-DOS", "Altered Beast (MS-DOS)": every page here is DOS
        name = re.sub(r'\s*[\(\[](?:ms-?dos|dos)\s*(?:version|edition)?[\)\]]', '', name, flags=re.I)
        name = re.sub(r'\s*[\(\[](?:ms-?dos|dos)[^\)\]]*[\)\]]?\s*$', '', name, flags=re.I)
        name = re.sub(r'\s+(?:-\s+|for\s+)?(?:ms-?)?dos(?: version| game| en)?$', '', name, flags=re.I).strip() or name
        name = re.sub(r'\s*\((?:19|20)\d\d\)$', '', name)
    return name


def collect_facts(collection: str, out: str, workers: int) -> None:
    manifest = json.load(open(os.path.join(out, 'manifest.json'), encoding='utf-8'))
    path = os.path.join(out, 'facts.json')
    done = {}
    if os.path.exists(path):
        done = {f['identifier']: f for f in json.load(open(path, encoding='utf-8'))}
    keep = [i for i in manifest if i['kind'] in ('game', 'software') and i['bundle']]
    # What is derived from the record alone is derived again on every run, so
    # a better cleaning rule or a hand-changed kind reaches the facts without
    # reading the listings again.
    by_id = {i['identifier']: i for i in keep}
    for identifier in list(done):
        item = by_id.get(identifier)
        if not item:
            del done[identifier]
            continue
        done[identifier].update({
            'kind': item['kind'],
            'name': item_name(collection, item),
            'description': clean_description(item['description']),
            'types': item.get('types') or categorise(item['kind'], item['title'], item['description']),
            'creator': item['creator'],
            'browserPlay': bool(item.get('emulator')),
        })
    todo = [i for i in keep if i['identifier'] not in done]
    log(f'facts: {len(keep)} items to describe, {len(todo)} still to read')

    def one(item):
        try:
            files = zip_listing(item['bundle']['url'])
        except Exception as error:  # noqa: BLE001
            log(f'  no listing for {item["identifier"]}: {error}')
            return None
        if not files:
            log(f'  empty listing for {item["identifier"]}')
            return None
        year, histogram = modal_year(files)
        return {
            'identifier': item['identifier'],
            'collection': collection,
            'kind': item['kind'],
            'name': item_name(collection, item),
            'description': clean_description(item['description']),
            'types': item.get('types') or categorise(item['kind'], item['title'], item['description']),
            'creator': item['creator'],
            'start': item['start'],
            'entry': entry_point(item['start'], files),
            'files': [os.path.basename(f['path']) for f in files],
            'yearFiles': year,
            'yearFileHistogram': histogram,
            'bytes': item['bundle']['size'],
            'md5': item['bundle']['md5'],
            'sha1': item['bundle']['sha1'],
            'file': item['bundle']['name'],
            'url': item['bundle']['url'],
            'page': item['page'],
            # the archive runs it in the browser only when it has an emulator set up
            'browserPlay': bool(item.get('emulator')),
            'screenshot': item['screenshot'],
        }

    with concurrent.futures.ThreadPoolExecutor(workers) as pool:
        for count, fact in enumerate(pool.map(one, todo), 1):
            if fact:
                done[fact['identifier']] = fact
            if count % 100 == 0:
                log(f'  {count}/{len(todo)}')
                save(path, sorted(done.values(), key=lambda f: f['identifier']))
    save(path, sorted(done.values(), key=lambda f: f['identifier']))
    tally = collections.Counter((f['kind'], f['types'][0]) for f in done.values())
    log(f'facts: {len(done)} items → {path}')
    for (kind, category), count in sorted(tally.items()):
        log(f'  {kind:8} {category:16} {count}')


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('step', choices=['metadata', 'facts'])
    parser.add_argument('--collection', default='softwarelibrary_msdos_shareware')
    parser.add_argument('--root', default=os.path.expanduser('~/git/dos/ia'))
    parser.add_argument('--workers', type=int, default=4)
    parser.add_argument('--top', type=int, default=0,
                        help='metadata: only the N most downloaded items of the collection')
    args = parser.parse_args()
    out = os.path.join(args.root, args.collection)
    os.makedirs(out, exist_ok=True)
    if args.step == 'metadata':
        collect_metadata(args.collection, out, args.workers, args.top)
    else:
        collect_facts(args.collection, out, args.workers)
    return 0


if __name__ == '__main__':
    sys.exit(main())
