# Ponor’s Arcade | Who Drained My Battery?!

## Version 1.0

At stop 8, walk to the pink lotus and release the direction buttons. Let Ponor sit for two seconds. If interrupted, stop on the mat again. Then jump over the bell and return the chick to its nest.

Ponor travels through ten animated stops with Monkey. Bint speaks at the market, during the outfit change, in the temple garden and at the fanmeet. Automatic retries skip lines you have already heard. The original soundtrack plays throughout the journey.

After the duet, tap Reunion photo to see Ponor and Bint with Monkey and Thongs. The 1080 × 1350 PNG includes the current face, nickname or guest label, Karma, gold hearts and battery level. Guests and practice players can save a photo too. The photo is created on the device. Tap Save photo, press and hold the image on a phone or choose Share on supported devices. Check your nickname and photo before sharing.

## Languages and upgrades

The game starts in English. Tap the language button beside sound to choose English, ไทย or 简体中文. The game pauses while the menu is open and remembers the selection in this browser.

This package includes the repaired Top 20 API. For an existing Ponor project, unzip the archive and update the files in the same folders on GitHub. Keep public/ and api/ side by side at the top of the repository. Keep your existing Vercel project and Ponor Upstash settings. You do not need to reset the database. Scores stay in Upstash and credentials stay in Vercel.

If the repaired leaderboard is already live, you only need to replace public/index.html, public/journey.js and public/road.js together. The updated page asks browsers to fetch both revised scripts.

## Family setup on Vercel

1. Unzip this package. Create a separate repository for Ponor or update your existing Ponor repository. Leave the Maruay repository alone.
2. Put public/, api/ and vercel.json directly at the repository root. Upload the contents together. Keep the supplied folder names.
3. Import the repository into Vercel as a separate project. Use the repository root, the Other framework preset and the supplied vercel.json. No build or package installation is required.
4. Open your Upstash Redis database and copy its REST URL and writable REST token. In the Ponor project on Vercel, under Settings > Environment Variables, add UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN for Production. If an integration already supplies KV_REST_API_URL and KV_REST_API_TOKEN instead, those names are supported too. Never put either token into GitHub, public/ or a screenshot.
5. Deploy or redeploy after saving the environment variables. Share the Vercel game URL privately with family members. Use your hosting access settings if the game must be restricted to family. Anyone who can reach the game and its API can see nicknames and submit scores.
6. On one phone, tap Answer Bint, enter a nickname and play through the market into the karaoke club. On another phone, open the same deployed URL and tap Top 20, then Refresh. Check for the nickname, level 1 and Karma. If the board says Connect Upstash, check both variable names and redeploy. For a pending score, reconnect and refresh Top 20 on the original device.

## How the game works

- The original soundtrack (duet.mp3) loops as you play. Tap the sound button to mute or resume.
- Bint calls from the fanmeet with Thongs. Monkey carries Ponor’s power bank. Give him a bag of banana chips to restore her phone to 100%. At zero the call drops and automatically reconnects at the checkpoint. The first nine stops save at the crossing to the next stop. Finish the duet for level 10.
- Earn 1,000 Karma per cleared stop, 50 per collected gold heart and 25 per remaining shield. The final battery percentage is added once after the duet. The maximum is 10,850 Karma. Each gold heart immediately adds 75 Karma including its shield. A shield blocks one hit and uses its 25 Karma bonus.
- Use a different nickname for each person. The family Top 20 keeps one best score per nickname, case sensitive. For tied scores, Redis sorts the nicknames in reverse binary order. Guest runs and map shortcuts do not post scores. An old checkpoint without a nickname is unranked. Choose New run or start at the market from Map for a ranked run.
- The player’s chosen meme photo stays on that page. The browser keeps the checkpoint, last nickname and any pending scores. The server receives just the nickname and scoring details. Failed submissions retry on reopening the page, reconnecting or refreshing Top 20.
- The API validates scoring ranges and calculates points from game results reported by the device. This is a casual leaderboard without account verification or anti-cheat. It writes only to ponor:banana-karma:top20:v1 and never changes Maruay’s scores.
- The separate private ChatGPT preview and files opened directly from disk keep a device-only board. These local preview results are separate from the shared Vercel scores.
