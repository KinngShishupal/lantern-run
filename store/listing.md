# Google Play listing: Lantern Run

Ready-to-paste text and answers for Play Console. Graphics are in this folder:

| Play Console field | File | Spec |
|---|---|---|
| App icon | `play-icon-512.png` | 512 × 512 PNG, no transparency |
| Feature graphic | `feature-graphic-1024x500.png` | 1024 × 500 PNG, no transparency |
| Phone screenshots | *take these on a device* | 2–8 images, landscape is fine |

Screenshot ideas: the landing page, a World 1 level, a story page, the Moth Queen
fight, and the Ember King's inferno.

## App name (max 30)

Lantern Run

## Short description (max 80)

Carry your lantern through 20 night-time stages and bring the light home.

## Full description (max 4000)

The Great Lantern on Hollow Hill has gone dark, and its light has scattered
across the land as glowing seeds. You are the Lantern Keeper. Take your little
lantern, gather the seeds, and bring the light home.

Run, jump and swim through five hand-painted worlds:

• Night Garden: moss, mushrooms and a very grumpy Beetle Baron
• Misty Marsh: crumbling ledges, hopping crickets and the ground-shaking Bog Toad
• Moonlit Ridge: diving bats, swarms of moths and the Moth Queen
• Ember Hollow: flame vents, thorn wheels and the blazing Ember King
• Moonwater Lake: swim past jellyfish, coral and currents to the Abyss Angler

Features
• 20 stages: 15 levels and 5 boss fights, each boss with its own attacks,
  a rage phase, and an arena that fights back
• A story that unfolds between worlds
• Bounce mushrooms, crumbling platforms, flame vents and spinning thorn wheels
• Find hidden lanterns in every stage: each one gives you 3 throws at your enemies
• Stomp beetles, crickets, bats and spitting plants
• Checkpoints, a first-play tutorial, and simple touch controls
• Unlock each stage by clearing the one before it, and replay any stage you've opened
• Out of lives? Watch a short video to carry on from your last checkpoint
• No in-app purchases, and you can play offline (only ads and updates need internet)

## Category and tags

- App or game: Game
- Category: Action (or Adventure)
- Contains ads: **Yes** (Google AdMob: an optional rewarded video and a banner)
- In-app purchases: No

## Content rating questionnaire (IARC)

Cartoon fantasy violence only: you stomp cartoon bugs and bosses, with no blood
or gore. No sexual content, drugs, gambling, profanity, user-generated content,
chat, or location sharing. Expect an "Everyone" / PEGI 3–7 style rating.

## Target audience

Suggested: 13 and over. If you include under-13s, Play applies the Families
policy, which needs extra declarations. With AdMob in the app
that also means child-directed ad settings, which the game does not set up, so
don't include under-13s without changing that first.

## Data safety form

The game itself collects nothing, but the Google Mobile Ads SDK does, and you must
declare it. Check these against Google's current disclosure page before submitting:
https://developers.google.com/admob/android/privacy/play-data-disclosure

- Does your app collect or share any required user data types? **Yes**, through AdMob:
  approximate location (from the IP address), app interactions, diagnostics, and
  device or other IDs (including the advertising ID)
- Purposes: advertising or marketing, analytics, fraud prevention
- Is all user data encrypted in transit? **Yes**
- Advertising ID declaration: **Yes**, used for advertising

## AdMob setup before release

- The Android app id (`app.json`) and ad unit ids (`src/ads/config.js`) are in
- Only `production` builds show real ads; debug and `preview` builds use test ads
- In AdMob, under Privacy & messaging, create a European regulations message. The
  game shows it at start-up where the law requires it

What the app stores, only on the device: stages unlocked, which story scenes were
shown, and whether the tutorial and throwing hint were seen. This never leaves the device.

## Privacy policy

Play requires a public URL. Host the text below (for example as a GitHub Pages
page or a GitHub Gist) and paste its link into Play Console.

> **Lantern Run: Privacy Policy**
>
> Lantern Run does not ask for your name, email or any account, and we do not run
> any servers that store information about you.
>
> The game saves a small amount of progress data on your device only: which
> stages you've unlocked, which story scenes you've seen, and whether you've
> seen the tutorial and the throwing hint. This progress never leaves your device, and you can delete
> it at any time by clearing the app's storage or uninstalling the app.
>
> The game shows ads from Google AdMob. To provide and measure ads and prevent
> fraud, Google may collect and share information such as your IP address (which
> can indicate your approximate location), your device's advertising ID, how you
> interact with ads, and diagnostic information. Where the law requires it, the
> game asks for your consent first. You can reset or delete your advertising ID in
> your device settings. See how Google uses this information:
> https://policies.google.com/technologies/partner-sites
>
> The game has no in-app purchases and can be played without an internet connection.
>
> If this policy changes, the updated version will be posted at this address.
>
> Contact: *your-support-email@example.com*
