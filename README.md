# Ponor’s Arcade | Who Drained My Battery?!

## Version 1.0

## Starting a new run

Opening or refreshing the page brings back Bint’s call at 8 am. Tap Answer Bint to start Level 1 at the Banana Chip Market with 20% battery. Map keeps unlocked levels available for practice. Refresh inside the Top 20 only updates the leaderboard. Choose any nickname of up to 16 characters. A named game enters the single leaderboard at 0 Karma as soon as you start. Guest and practice games are unranked. Switching to a different unlocked level ends the ranked run after confirmation.

## Gold hearts, shields and Karma

Jump or double jump to touch the gold heart in the purple circle. There is one per level. The heart gives you 50 Karma and a shield worth another 25. The shield blocks one hit automatically. You keep the 50 Karma when the shield is used. Unused shields carry over to the next level.

## One Top 20

Each named game has its own entry. The same nickname can appear more than once, including with identical scores. Level crossings and the final duet update that game’s row. A battery retry or network retry does not create another game. Only the top 20 scores appear. A game outside the top 20 can still qualify at a later checkpoint. Previous shared scores remain eligible. Old private history is no longer displayed and is never uploaded.

## The extended journey

The game still uses version 1.0. Five bags at the Banana Chip Market confirm you have the extended edition. Hold an arrow to walk. Tap Jump once to jump and again in mid-air to jump higher from Level 1 onwards. A pink ring turns green when Monkey is in range. The first bag recharges Ponor’s phone. After that the call uses 1% every two seconds of active play until the duet. Help and Map pause the game. Each hit costs 20% unless you have a shield. Each green power bank restores up to 25%. The first four stops have two chargers each. Later stops have one each.

1. Collect five bags of chips on the moving stalls. Use a lower stall to reach a higher one.
2. Collect the notes and ask Monkey to fetch the tape. At the mic, tap Sing on four beats.
3. Let Monkey open the shutters. Steer the paddle beneath the ball. The tables need one, two and three returns respectively. A miss repeats that ball.
4. Collect the jeans, bow, bag and lipstick. Ride the green walkways and jump over the pink ones to finish the outfit.
5. Collect the gold characters, then arrange the three word cards to say 你好，我来了！
6. Visit three bow stands. Hold to draw and release when the dot turns green. Adjust the power for each distance to lower the bridge.
7. Cross on green. After the second light, the clock beside the battery counts down from 35 seconds. Reach the clapperboard before time runs out. Tap Retry chase to start again at the second light. At 0% battery, restart Level 7 with a full charge.
8. Release the arrows on the pink lotus for two seconds. Follow the glowing stones and return the chick to its nest.
9. Follow four photo cues. Face left, face right, jump and pose with Monkey.
10. Light three switches and get the pass. Jump onto the stage to meet Bint. Tap the name shown as each note reaches the circle. Sing all ten notes for the reunion photo.

Use ← and → to walk or move the paddle. Space jumps or sings. M sends Monkey. Use 1, 2 and 3 for words. Hold Space to aim and release to shoot. In the duet, use Space for Ponor and M for Bint.

Bint greets Ponor once at each stop. Each stop rotates through three lines on this device. Battery retries stay quiet. The original soundtrack plays throughout the journey.

After the duet, tap Reunion photo to see Ponor and Bint with Monkey and Thongs. The 1080 × 1350 PNG includes the current face, nickname or guest label, Karma, gold hearts and battery level. Guests and practice players can save a photo too. The photo is created on the device. Tap Save photo, press and hold the image on a phone or choose Share on supported devices. Check your nickname and photo before sharing.

## Languages and upgrades

The game starts in English. Tap the language button beside sound to choose English, ไทย or 简体中文. The game pauses while the menu is open and remembers the selection in this browser.

This package includes the repaired Top 20 API. For an existing Ponor project, unzip the archive and update the files in the same folders on GitHub. Keep public/ and api/ side by side at the top of the repository. Keep your existing Vercel project and Ponor Upstash settings. You do not need to reset the database. Scores stay in Upstash and credentials stay in Vercel.

Update public/ and api/ together. The new public/index.html, public/language.js and public/scores.js require the new api/leaderboard.js. The Redis key and score calculation are unchanged.

## Top 20 setup on Vercel

1. Unzip this package. Create a separate repository for Ponor or update your existing Ponor repository. Leave the Maruay repository alone.
2. Put public/, api/ and vercel.json directly at the repository root. Upload the contents together. Keep the supplied folder names.
3. Import the repository into Vercel as a separate project. Use the repository root, the Other framework preset and the supplied vercel.json. No build or package installation is required.
4. Open your Upstash Redis database and copy its REST URL and writable REST token. In the Ponor project on Vercel, under Settings > Environment Variables, add UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN for Production. If an integration already supplies KV_REST_API_URL and KV_REST_API_TOKEN instead, those names are supported too. Never put either token into GitHub, public/ or a screenshot.
5. Deploy or redeploy after saving the environment variables. Anyone who can reach the game and its API can see nicknames and submit scores.
6. Enter a nickname and start a game. Open Top 20 and tap Refresh. The new game should show Level 1 and 0 Karma if there is room. Clear the market and check that the same row updates. Start another game with the same nickname to create a second entry. On a full board, only qualifying scores appear.

## How the game works

- The original soundtrack (duet.mp3) loops as you play. Tap the sound button to mute or resume.
- Bint calls from the fanmeet with Thongs. Monkey carries Ponor’s power bank. Give him a bag of banana chips to restore her phone to 100%. At zero the call drops and automatically reconnects at the checkpoint. The first nine stops save at the crossing to the next stop. Finish the duet for level 10.
- Earn 1,000 Karma per cleared stop, 50 per collected gold heart and 25 per remaining shield. The final battery percentage is added once after the duet. The maximum is 10,850 Karma. Each gold heart immediately adds 75 Karma including its shield. A shield blocks one hit and uses its 25 Karma bonus.
- Each named start gets a unique game ID. The game ID keeps separate runs distinct when someone reuses a nickname.
- The player’s chosen meme photo stays on that page. The browser keeps the dialogue rotation, unlocked practice checkpoints, the last nickname and any pending scores. The server receives the game ID, nickname and scoring details. Failed submissions retry on reopening the page, reconnecting or refreshing Top 20.
- The API validates scoring ranges and calculates points from game results reported by the device. This is a casual leaderboard without account verification or anti-cheat. It writes only to ponor:banana-karma:top20:v1 and never changes Maruay’s scores.
- The separate private ChatGPT preview and files opened directly from disk keep a device-only board. These local preview results are separate from the shared Vercel scores.
