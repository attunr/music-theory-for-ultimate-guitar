# Chrome Web Store listing

Text to paste into the developer console. Keep it in step with the extension.

## Name

attunr – Guitar Tab Reader, Theory & Tuner

## Category

Education

## Short description (manifest `description`, max 132 characters)

Key, chord numbers and scales on Ultimate Guitar chords pages, plus a high-contrast reader with autoscroll, tuner and drums.

## Full description

See the theory behind the songs you play, and read them clearly. On any Ultimate Guitar chords page, attunr shows the song's key and each chord's number in it, and gives you a clean, high-contrast Reader view to play from.

**Theory**
• The song's key, with the capo and the tuning taken into account
• Each chord's number in the key (I, IV, V, vi…), right above the chord
• A note outside the key shows in red, with what it changes and the nearest notes in the key
• The scales that fit the chords, so you know what to solo with
• Count from another key or mode, such as Dorian or harmonic minor. The chords stay as they are
• A warning when the chords fit another key better than the one the tab gives

**Reader view**
• The song on a plain, high-contrast page, with no ads or clutter. Press R to open it
• Light, dark or automatic theme, plus four more: Sandstorm, Metal, Funk and Jazz
• Eight text sizes, and two rows per line if you like
• The toolbar on the left, the right or the top, and folded away when you don't need it
• Readable from a music stand or a laptop across the room

**Play along**
• Autoscroll at the speed you set. Space starts and stops it, and + and − change the speed
• Transpose, and Transpose to no capo
• Point at a chord to see its shape, its notes and its place in the key. Click it to hear it, and flick through its other shapes
• A metronome with tap tempo, 2 to 7 beats in a bar, a tone for each beat, eighths, triplets and sixteenths, swing, a count-in, and silent bars to test your timing
• Drum grooves in 4/4 and 3/4 (Pop, Rock, Ballad, Swing, Blues shuffle, Bossa nova, Funk, Reggae, Waltz and more). Change the swing, the volume and the steps to make your own
• Record yourself from any microphone or audio interface. Press Stop and the take loops straight away. With the metronome on it is whole bars, so it stays in time. Download the takes you like
• Change the tempo with + and −, or double-click it to type one
• A tuner and a metronome from the toolbar button too, on any page
• The song's tuning, string by string, and a tuner that opens set to it

**Your songs**
• Notes on any line or on the whole song, synced to your other computers through Chrome
• Search your liked songs from Ultimate Guitar: press L, type a few letters, press Enter
• Sort them by last liked, last opened or A–Z
• Open your Ultimate Guitar playlists, and add the open song to them, to a new one or to your liked songs, from the Liked songs box
• Search songs: type a song or an artist and Ultimate Guitar's search opens in a new tab

**Note names**
On official and Pro tabs, the names of the notes show as the player plays them.

**Privacy**
No account, no tracking, no analytics. Your notes and settings stay in your browser. The tuner listens only while it's open and its tab is showing. The recorder listens only while you record. The sound never leaves your computer. The source code is open on GitHub.

The key and the chord numbers are worked out from each tab, so they can sometimes be wrong.
Not affiliated with Ultimate Guitar. "Ultimate Guitar" is a trademark of its owner.

## Privacy tab

**Single purpose**
Helps guitarists play songs from Ultimate Guitar chords pages: it shows the music theory of the song (key, chord numbers, fitting scales) and gives a high-contrast reader view of the tab with autoscroll, a metronome, a tuner, a recorder for practice takes and personal notes.

**Why `storage` is needed**
Saves the user's notes for each song in Chrome sync storage, so they persist and follow the user to their other computers. Saves the time each song was last opened and the tuner's Autostart choice in Chrome local storage, on this computer only. Nothing is sent to any server.

**Why the host permission `https://www.ultimate-guitar.com/user/mytabs` is needed**
When the user opens Liked songs in Reader view, the extension loads the user's own saved tabs page on Ultimate Guitar, with their existing login, so it can list their liked songs. The list is read in the browser and only shown to the user. It is never stored remotely or sent anywhere.

**Why the host permission `https://www.ultimate-guitar.com/user/playlist*` is needed**
When the user opens the Playlists tab in that menu, the extension loads the user's own playlists page on Ultimate Guitar, with their existing login, to list their playlists, and loads a playlist's page when the user opens it, to list its songs. It only reads these pages. When the user presses Add this song and picks a playlist, the extension uses the Save menu on the open Ultimate Guitar page for them, which adds the song to that playlist, takes it out, or makes a new playlist with it. The lists are only shown to the user and are never sent anywhere.

**Why content scripts run on `https://tabs.ultimate-guitar.com/tab/*`**
The extension adds the theory panel and reader view to Ultimate Guitar tab pages, and runs only there.

**Microphone (no form field: it isn't a manifest permission, so paste this into "Notes for reviewers" if the form has one)**
For the tuner and the recorder, after Chrome asks for permission. The tuner uses it only while the user has it open, and turns it off when it closes or its tab is hidden. Its sound is analysed in the browser to show the note being played, and is never recorded. The recorder uses it only from the user's press on Record to the end of the take. Takes stay in the page's memory until the page closes, and are saved only when the user presses Download. No sound is sent anywhere.

**Remote code:** No, I am not using remote code.

**Data usage:** tick *Website content*. Certify all three: data is not sold or transferred to third parties, is not used for purposes unrelated to the single purpose, and is not used for creditworthiness or lending.

**Privacy policy URL:** https://github.com/attunr/music-theory-for-ultimate-guitar/blob/main/PRIVACY.md

## Screenshots

1280×800, in `store/screenshots/`. Upload them in this order. They show *Amazing Grace* (public domain), all in Reader view, dark except the themes picture.

1. `1-theory.png`: See the key, and why each chord works (Theory panel)
2. `2-reader.png`: Just the song, big and clear (chord card, notes, autoscroll, liked songs)
3. `3-tuner.png`: Tune up without leaving the song
4. `4-drums.png`: Play along to a drummer, not a click
5. `5-themes.png`: Make it look like your music (Metal, Funk, Jazz, Sandstorm)

To make them again: `store/screenshots/src/README.md`.

Small promo tile: 440×280.
