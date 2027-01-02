# attunr – Guitar Tab Reader, Theory & Tuner

A free Chrome extension, from [attunr](https://attunr.app), that works on Ultimate Guitar chords pages. It adds a bar at the bottom right:

- **Theory**: the key (with capo and tuning), each chord's number in the key, and the scales that fit every chord, with links to attunr.app.
- **Reader view**: the tab drawn again from the page's own data, in bigger, high-contrast text (clear ink on a plain background, in Light or Dark), much easier to read at a distance or on a music stand than UG's own page, with the chord numbers above the chords, Transpose and Text size. Two rows per line puts lyric lines side by side, two to a row, each with its chords above it, so more of the song fits on the screen. Under the title, a tab with a capo says so, where it sounds, and has Transpose to no capo (moves the chords so no capo is needed) and Reset. The controls sit in sections: Transpose, Toolbar, Tuner, Notes, Text, Metronome/drums and Record. The Toolbar section moves them to the top, left (the default) or right of the song. The Tuner listens to your microphone (the browser asks first, and the sound stays in the page) and shows the note and how many cents sharp or flat. Clicking a chord plays it. The Metronome starts at the tab's tempo when it gives one (and says so when it doesn't), with a dot for each beat of the bar. Mute silences it and leaves the dots counting. Its settings (the cog) have Tap tempo, 2 to 7 beats in a bar, a high click or a bell on the first beat, a tone for each beat, quarter notes, eighths, triplets or sixteenths, three sounds, swing, a Count-in checkbox (one bar of clicks before the first bar), and silent bars, where you keep the beat yourself. They also swap the click for attunr's drum machine, with grooves in 4/4 (Pop, Rock, Ballad, Swing, Blues shuffle, Bossa nova, Funk, Reggae) and in 3/4, and a step grid to change them. Record makes takes from your microphone or audio interface (you choose the input, and all its channels are recorded, mixed into one). With Loop on, a take repeats as soon as you press Stop, and Stop loop ends it. The Takes window plays takes and downloads them as WAV files. Over the metronome a take is whole bars, so it loops in time. With Count-in on and the metronome stopped, Record starts the metronome, and the take begins after the count. Takes stay in the page until you close or reload it. For layers there's the [attunr looper](https://looper.attunr.app). Point at a chord, or tap it, to see its chord box (UG's own shape, or attunr's when you've transposed it to a chord UG has no box for), its number in the key and what that number tells you, and its notes with theirs. A note outside the key has its number in rose (here and in the Theory panel): point at it to see which note of the key it moves and the closest numbers that are in the key. Play strums the shape at the pitch it sounds with the capo. The card stays on its chord while Autoscroll moves it. The buttons and colours follow attunr's design.
- **Chord numbers**: each chord's number in the key, over the chords in UG's own tab and in Reader view.
- **Autoscroll**, with a speed you set. In Reader view, Space starts and stops it, and + and − change its speed. Nothing in Reader view takes a Tab stop, so Space never presses a button. It never starts UG's player there: on an official or Pro tab, opening Reader view pauses the player.
- **Notes**, in Reader view: press **Add a note**, then click any word in the tab, and the note goes under that word's line. **Song note** holds one note for the whole song. A line note remembers its line's text, so it finds its line again if the tab is edited; one whose line is gone is listed under the song note. If UG updates the tab after your notes ("Last update"), Reader view says so until you press **Done**. Notes can't be added or changed while Autoscroll runs.
- **Theme**: Auto (follows your system), Light or Dark, set in the top right corner of Reader view, for the Theory panel and Reader view.
- **Toolbar button**: the tuner and the metronome, in two tabs, on any page. The metronome stops when the popover closes. Open it in a tab to keep it playing.
- **Note names**: on an official or Pro tab, the names of the notes as UG's player plays them, above the playback line. They stay on the score, so you can read back what was played.

It runs only on Ultimate Guitar tab pages (`https://tabs.ultimate-guitar.com/tab/*`), so Chrome won't load it anywhere else. It asks for one permission, `storage`, for your notes and last-opened times, and two of your own pages on UG, loaded with your UG login and only read: `https://www.ultimate-guitar.com/user/mytabs`, when you open the liked songs menu, and `https://www.ultimate-guitar.com/user/playlist*`, when you open its Playlists tab or a playlist in it. Its settings stay in the page's localStorage under `mk-overlay`. Your notes are kept by Chrome in the extension's own sync storage (`store.js`), under each tab's id, so UG's page doesn't keep them, and if Chrome sync is on, Chrome carries them to your other computers. Last-opened times stay in its local storage on this computer. **Add this song** saves the open song to your liked songs or to a new or existing playlist on UG, by using the Save menu on UG's own page, only when you ask. Apart from those requests to UG for your liked songs and playlists, the extension sends nothing anywhere. See the [privacy policy](PRIVACY.md).

## Install

1. Download `music-theory-for-ultimate-guitar.zip` from the [latest release](https://github.com/attunr/music-theory-for-ultimate-guitar/releases/latest) and unzip it into a new folder.
2. Go to `chrome://extensions` and turn on **Developer mode**, top right.
3. Press **Load unpacked** and pick that folder (the one with `manifest.json` in it).
4. Open a chords page on Ultimate Guitar. The **Theory** button is at the bottom right.

It works in Chrome and other Chromium browsers, such as Edge and Brave.

## Check the download

Each release zip is built by GitHub Actions from the tagged commit, never uploaded by hand, and carries a signed [artifact attestation](https://docs.github.com/en/actions/security-for-github-actions/using-artifact-attestations). To check that your zip is the one this repo built:

```
gh attestation verify music-theory-for-ultimate-guitar.zip --repo attunr/music-theory-for-ultimate-guitar
```

Or compare its SHA-256 with the `.sha256` file in the release: `shasum -a 256 music-theory-for-ultimate-guitar.zip`.

## Disclaimer

The extension is free, MIT licensed and provided "as is", without warranty. You install it at your own risk, and to the fullest extent the law allows, attunr isn't liable for any loss from using it. This doesn't remove your rights under the Australian Consumer Law. The code is plain, readable JavaScript in `extension/`, so you can read it first. Only download it from this repo's releases.

The key and numbers are worked out from each tab, so they can be wrong. attunr isn't connected with Ultimate Guitar, a trademark of its owner.

## Releasing (for the maintainer)

The scripts in `extension/`, except `background.js`, and `tuner.html` aren't edited here. They're built from the attunr app's code (`npm run ug-theory` in musickit), which writes them into `extension/`. Then:

1. Raise `version` in `extension/manifest.json`.
2. Commit, then tag and push: `git tag v1.0.1 && git push origin main v1.0.1`.

The Release workflow checks the tag matches the manifest, zips `extension/` with the licence (`manifest.json` at the root of the zip, as the Chrome Web Store needs), attests it and publishes the release.
