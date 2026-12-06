# Wordle Starter Kit: Guide

This is a copy of the game made for customizing. **Everything personal lives in the `custom` folder.** The files outside it (`index.html`, `app.js`, `sw.js`, `manifest.json`, the icons) are the game itself; you only touch them for the name and icon.

## What to change for a new person

| What | Where |
|---|---|
| Game name, hint wording, timings, how many pictures | `custom/settings.js` |
| Nicknames (greeting + congratulations) | `custom/nicknames1.txt`, `custom/nicknames2.txt` |
| Greetings | `custom/greetings.txt` |
| Win, quick-win and loss messages | `custom/win.txt`, `custom/quick.txt`, `custom/wrong.txt` |
| Pictures on win / loss bubbles | `custom/img/win/1.jpg, 2.jpg ...` and `custom/img/loss/1.jpg ...` |
| Picture that "speaks" definitions / sits on the hint button | `custom/img/speaker.jpg`, `custom/img/hint.jpg` |
| Puzzle answers | `custom/words.txt` (one 5-letter lowercase word per line) |
| Extra accepted guesses | `custom/guesses.txt` |
| Word definitions | `custom/definitions.txt` (`word: short definition`) |
| Name on the phone's home screen | `manifest.json` (`name`, `short_name`) and the app name in `custom/settings.js` |
| App icon | replace `icon-180.png`, `icon-192.png`, `icon-512.png` (square PNGs) |

Text files: one entry per line. Lines starting with `#` are ignored (except in `words.txt`, `guesses.txt` and `definitions.txt`, where there should be no header lines). Greeting-style lines are joined with a space, so add your own commas or exclamation marks.

## IMPORTANT: make every copy unique
In `custom/settings.js`, change `storageKey` and `cacheName` to something different for each person (for example `wordle-sam` and `wordle-sam-files`). Two copies served from the same web address (for example two repositories under one GitHub username) would otherwise share saved stats and offline files and overwrite each other.

## Pictures
- Name them `1.jpg`, `2.jpg`, `3.jpg` with no gaps, in lowercase.
- Set `winImages` and `lossImages` in `custom/settings.js` to how many you have in each folder.
- Use square JPEGs about 300 x 300 pixels (roughly 10-30 KB each). Large photos make the app slow to load and risk the offline copy.
- Cutout PNGs with transparent backgrounds: convert them to JPEG on an off-white background. Ask Claude to batch-convert them if you like.

## Publishing
- **Public GitHub repository + GitHub Pages:** upload everything (keeping the `custom` folder) to the top level of a new repository, then Settings > Pages > Deploy from a branch > `main` / root. Free, but anyone can read the files.
- **Private content:** use a private repository with Cloudflare Pages, or drag the folder onto Netlify Drop. The address is hard to guess but not locked.
- A different web address from your other copies is ideal, because browsers keep saved data per address.

## Installing on an iPhone
1. Open the site in Safari with internet on and let it finish loading.
2. Share > Add to Home Screen.
3. Always launch from the icon. Open it once or twice with internet on, then it works offline.

## Updating later
Replace changed files on GitHub, wait for the deploy, then open the app with internet on and close and reopen it once. The menu (the three-bar button) ends with a line starting "Kit v1" showing how many answers, guesses and definitions loaded. If it shows the wrong numbers, a word file did not load.
