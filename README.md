# Workshop Inventory (phone app)

A small app for collecting workshop items (with photos) on your phone and sending them to OneDrive. It works without internet once installed.

## 1. Upload

1. Unzip `workshop-inventory.zip`.
2. Create a new **public** repository on GitHub.
3. Upload the files themselves (not the ZIP, and not a folder containing them).
4. In the repository, go to **Settings → Pages**. Choose **Deploy from a branch → main → /(root)** and save.
5. Wait about a minute. The page will show your link, e.g. `https://yourname.github.io/inventory/`.

## 2. Install

- **Android:** open the link in Chrome, tap **⋮**, then **Install app** / **Add to Home screen**.
- **iPhone:** open the link in Safari, tap **Share**, then **Add to Home Screen**.

Always open the app from the home-screen icon.

## 3. Sending to OneDrive

1. Install the OneDrive app and sign in.
2. In the inventory app, tap **Push to OneDrive**.
3. Choose **OneDrive** (on iPhone: **OneDrive**, or **Save to Files → OneDrive**) and pick the folder.
4. Check the files arrived **before** tapping **Clear items** to remove them from the phone.

You get one CSV file (opens in Excel) plus one JPG per item photo. The CSV's "Photo File" column tells you which photo belongs to which item.

If there are a lot of photos, the button may change to **Send part 1 of 3** (or similar). Tap it once for each part.

## 4. Limits

- The app holds about 100 items with photos before its storage fills, so push and clear regularly.
- After you upload a changed file to GitHub, the update shows the **second** time the app is opened.
