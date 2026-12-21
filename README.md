# SCOUTVENTURE – The Ultimate Scouting Challenge

A scouting adventure game for Scouts and Guides aged 11–16. It has quizzes, Morse code, semaphore, knots, compass navigation, first aid, story missions, badges, patrols and live competitions run by the Scout Leader.

It's a plain static website: HTML, CSS and JavaScript with no build step. **Firebase** (free tier) provides sign-in and the shared, real-time database. **Vercel** hosts the site.

---

## Accounts: works right away, better with Firebase

Everyone signs in from the start screen:
- **Scouts** create a username and password on the **New scout** tab. No email is needed.
- **Leaders** sign up with their email on the **Scout leader** tab.

Each scout's points, badges and progress are saved to their own account. In **Profile → Account**, anyone can **Log out** or **Delete my account**. Deleting asks for their password and permanently removes their login and progress. The troop owner's account can't be deleted.

There are two ways the accounts can be stored:

| | Without Firebase (works immediately) | With Firebase (recommended) |
|---|---|---|
| Sign in, log out, delete account | ✅ | ✅ |
| Progress saved to the account | ✅ in that browser on that device | ✅ on any phone, iPad or PC |
| One shared troop, live rankings across devices, live competitions | Only on that one device | ✅ |
| Password reset by email (leaders) | ❌ | ✅ |

To share one troop across all devices, connect Firebase:

## 1. Set up Firebase (about 10 minutes)

1. Go to <https://console.firebase.google.com> and click **Create a project**. Google Analytics isn't needed.
2. **Turn on sign-in:** go to **Build → Authentication → Get started → Sign-in method → Email/Password**. Click **Enable**, then **Save**.
3. **Create the database:** go to **Build → Firestore Database → Create database**. Choose a location near you and start in **production mode**.
4. **Add the security rules:** in Firestore, open the **Rules** tab. Delete what's there, paste the whole contents of [`firestore.rules`](firestore.rules), then click **Publish**.
5. **Connect the website:**
   1. Go to **Project settings** (the gear icon) → **Your apps** and click the web icon `</>`.
   2. Give it a name and click **Register app**. You don't need Firebase Hosting.
   3. Copy the `firebaseConfig` values into [`firebase-config.js`](firebase-config.js), replacing the `YOUR_...` placeholders.

> If you set up Firebase before this update, paste the new `firestore.rules` into Firebase again. It now lets scouts delete their own account.

> The Firebase config is not a secret. Anyone can see it in the browser. Your data is protected by the rules from step 4.

## 2. Put it on GitHub

**Option A: in the browser.** Create a new repository on <https://github.com/new>. Click **uploading an existing file** and drag in every file from this folder. Then click **Commit changes**.

**Option B: with git.**
```bash
cd scoutventure-web
git remote add origin https://github.com/YOUR-NAME/scoutventure.git
git push -u origin main
```

## 3. Launch it on Vercel

1. Go to <https://vercel.com/new> and sign in with GitHub.
2. **Import** your `scoutventure` repository.
3. Leave the settings as they are:
   - Framework Preset: **Other**
   - No build command
   - Root directory `./`
4. Click **Deploy**. You get a link like `https://scoutventure.vercel.app`.
5. **Important:** in Firebase, go to **Authentication → Settings → Authorized domains → Add domain**. Add your Vercel domain, e.g. `scoutventure.vercel.app`, and any custom domain you use. Sign-in won't work on that domain until you do this.

Every time you push to GitHub, Vercel redeploys automatically.

## 4. First time you open the site

1. Open the **Scout leader** tab and create an account with your email. **The first leader to sign up becomes the troop owner**, with full control of Leader HQ.
2. Create your profile, then go to **Leader HQ → Scouts & patrols** to create patrols. You can also try **Tools → Load sample troop** to practise first.
3. Share the site link or the QR code from **Leader HQ → Tools**.
   - **Scouts** open the **New scout** tab and pick a username and password. No email is needed.
   - They join a patrol with the 4-digit PIN or QR code from **Patrols → Invite**.
4. **Co-leaders** sign up on the **Scout leader** tab. The owner then sets their role to "Scout Leader (co-leader)" in **Leader HQ → Scouts & patrols**.

### Scouts without their own device or account
Use **shared tablet mode**:
1. In **Leader HQ → Scouts & patrols → Add a scout to the roster**, add the scout with a 4-digit PIN.
2. On a tablet signed in with your leader account, go to **Profile → Shared tablet mode**. The scout picks their name and enters their PIN.

Several tablets can do this at once, and live competitions work on all of them.

### Forgotten passwords
- **Leaders** can use "Forgot password?" on the sign-in screen, which sends a reset email.
- **Scouts' usernames have no real email**, so a reset email can't be sent. The leader can delete the scout's login in **Firebase → Authentication → Users**, and the scout signs up again with a new username. Or move the scout to shared tablet mode.

---

## What's included

| Area | Features |
|---|---|
| Scout Knowledge | History, Baden-Powell, laws and promise, signs and signals, traditions, general knowledge |
| Scout Skills | Morse (decode, send, listen), semaphore figures, knot matching, first aid, compass and bearings, camping, fire safety, radio and phonetic alphabet |
| Intelligence | Riddles, logic, Kim's Game, memory cards, secret codes, patterns, treasure hunt |
| Physical | Reaction test, firefly catch, sequence memory, obstacle course, patrol tug-of-war, team timed challenge |
| Missions | Lost in the Forest, Operation Phoenix, The Missing Scout, The Secret of the Compass, Mission Impossible, plus leader-made missions |
| Scoring | +10 correct, +20 hard, +50 mission, +15 teamwork bonus, +10 daily mission. Each challenge pays out only once per scout |
| Rankings | Individual, patrol, monthly, all-time, season champions — all updating live |
| Badges | 12 built-in badges plus custom badges made by leaders |
| Leader HQ | Live competitions, quiz and mission builder, assign challenges to patrols, timers, bonus points, badge awards, auto-divide into patrols, edit leaderboard, statistics, seasons, sample troop |
| Demo mode | Try everything with a sample troop on one device, without signing in |

## Changing the content
- Questions are in [`content.js`](content.js). Each one looks like this:
  ```js
  ['question', ['correct answer', 'wrong', 'wrong', 'wrong'], hard (0 or 1), 'explanation']
  ```
  The correct answer always goes first; answers are shuffled during play. Scout laws differ by association, so edit the `laws` section to match yours.
- Leaders can also add their own quizzes and missions in **Leader HQ** without touching the code.

## Run it on your computer
```bash
npx serve .
```
Then open the address it prints. Add `localhost` to Firebase's authorized domains if it isn't there already. Without a Firebase config, sign-in uses device accounts, and demo mode is still available.

## Files
```
index.html            page shell, loads everything
style.css             design
firebase-config.js    YOUR Firebase settings (edit this)
backend.js            sign-in and data: Firebase, or device accounts when Firebase isn't set up
content.js            question banks, Morse/semaphore/phonetic tables
app.js                sign-in, data sync, scoring, badges, main screens
games.js              challenge engine, games, missions, daily mission, wheel
leader.js             live competitions and Leader HQ
firestore.rules       database security rules (paste into Firebase)
vercel.json           hosting settings
manifest.webmanifest  "Add to Home Screen" support
```

## Security notes
- Scouts can only change their own profile. Only leaders can create quizzes, run competitions, award points to others or edit the leaderboard.
- The live competition answer key can only be read by leaders.
- A scout can't make themselves a leader. Only the troop owner can add co-leaders.
- Points for solo challenges are saved from the scout's own device. Each challenge pays out only once, but a determined, tech-savvy scout could still edit their own score. Leaders can correct any score in Leader HQ.

## Costs
Firebase's free Spark plan includes 50,000 database reads and 20,000 writes per day, which is plenty for a troop. Vercel's free Hobby plan is fine for hosting.
