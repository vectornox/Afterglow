AFTERGLOW   |   The Dawn Chorus

Extract the whole archive, then open dist/index.html in a modern browser. Begin flight starts the story. More flights offers four standalone solo modes. No installation required. Click or tap to enable audio. On a phone, use a web server and rotate to landscape for a larger playfield.

Drag or fly with WASD / arrows. Tap Pulse or press Space to draw in lights and repel shadows. Carry up to five lights back to the lantern. Deliver within six seconds to chain bonuses. Shadows steal light and time. Blue comets freeze danger. Pause solo or local play with the button or Escape.
Local duo uses WASD + Space and arrows + Enter. Fly together uses a room for 2–4 players. The host starts the story at their current chapter. The clock waits for another player. Stay close to weave a ribbon that collects lights. Keep the host tab active. Online room scores use the host's iuiu global leaderboard token when linked. Host-reported points are for casual play. Latency can affect guest input.
The first five letters are followed by three epilogue nights. To keep a letter you must have completed the earlier nights. Timed flights run to dawn even if the target is met early. Settings, badges, device scores and story progress use browser storage when available. Unpacking to a new location or using another browser can start a separate save.

TWENTY NEW ADDITIONS
01  Three epilogue letters and a bridge that grows on the title screen.
02  Daily sky. A UTC date sets the starting seed. Beat today’s local best.
03  Star rush. Deliver 14 lights in 30 seconds.
04  Sanctuary. Bring home 15 lights without a timer or enemies. Unranked.
05  Eclipse. Pulse within reach of the giant three times, then meet the light quota.
06  Pink cub escort. Find the cub, then lead it home for 350 points.
07  Constellation route. Touch three numbered stars in order for 500 and a freeze.
08  Twin gates. Cross the valley through purple rings from night two onward.
09  Ward flower. Absorb a hit without losing a star.
10  Tailwind flower. Fly faster for six seconds.
11  Magnet flower. Attract nearby stars for seven seconds.
12  Hourglass flower. Recover four seconds or earn 200 extra in Sanctuary.
13  Duet flower. Double base delivery points for seven seconds.
14  Harmony. Two players pulsing within 0.65 seconds freeze threats and earn 220.
15  Starfall. Reach chain three to earn 150 extra per delivery for six seconds.
16  Full satchel. Deposit five lights together for an instant Pulse recharge.
17  Last chance. If held lights can meet the shortfall at zero, get four seconds once.
18  Eight collectible badges. See Badges for requirements.
19  Four comet trails. Earn another color every two badges.
20  A device top five plus a flight report with full loads, peak chain and hits.

MUSIC AND ART
Original 60-second instrumental “The Dawn Chorus” generated with ElevenLabs Music v2, generation bSoqdi3p8SsG7BOriAX9. Bundled in dist/chorus.mp3. Separate music and effect toggles. The original synthesized music provides a fallback on audio file error. Check commercial rights for your ElevenLabs plan before monetizing. Procedural aurora, foxes and scenery are in dist/game.js. Original listing cover.png and icon.png included. The browser SDK is bundled in dist/sdk.js.

PRIVATE NETWORK TEST (Node 20+)
From this folder run: node LAN.cjs
Open http://YOUR-LAN-IP:8044 on your own trusted Wi-Fi. Choose Host LAN and Copy Invite. Send the URL to another device on that network. For two tabs on this computer use http://localhost:8044. Leave the host tab active. Stop with Ctrl+C. This private test server is not a public hosting service and does not count for iuiu eligibility.

JAM RELEASE (run inside this extracted folder, Node 20+)
The included dist uses the CLI's shared demo settings. Live iuiu connectivity was not verified. Use your own project before publishing. The SDK is already bundled. No private token belongs in dist.
1. npx @iuiu-game/cli@0.3.4 login
2. npx @iuiu-game/cli@0.3.4 create "Afterglow" --genre arcade --ui-mode custom --features multiplayer,leaderboards,auth --no-auto-inject-sdk
   If you already have a project instead run: npx @iuiu-game/cli@0.3.4 init --project YOUR_PROJECT_ID
   Allow the CLI to write your own project settings. The next step restores the jam listing.
3. node prepare.cjs
4. npx @iuiu-game/cli@0.3.4 verify
5. npx @iuiu-game/cli@0.3.4 publish --distribute all
6. Open the public game directly, choose Fly together, copy the invitation and verify in a second browser on another network. Check that the count changes and both foxes move. Keep the host foregrounded. If an embedded frame blocks sharing, use the direct hosted game. Confirm the iuiu-jam tag and listing on https://11i.xyz/jam.
7. Upload the generated itch.io HTML5 package, not this source archive, to your itch project. Enable browser play, test and submit to https://itch.io/jam/iuiu-ai-multiplayer-jam-1 if still open. Confirm current rules and earn at least 3 genuine Stars from distinct GitHub accounts.
Suggested disclosure: AI-assisted code and original procedural Canvas artwork and synthesized effects, ElevenLabs Music soundtrack. Cinzel and Nunito (OFL, see included licenses), @iuiu-game/sdk 0.1.4 (MIT, usagiryu), optional local server uses ws (see ws-license.txt).
