# TechHub — Hardware Sale & Rent App (Expo + React Native + Firebase)

A complete Expo React Native app for a computer hardware company to **sell** or
**rent** (week / month / year) products like RAM, Mouse, Keyboard, Monitor,
SSD/HDD, Laptop, GPU.

## ✨ Features
- Firebase Email/Password Login & Signup
- Product list — search + category filter
- Product detail — Buy or Rent (week/month/year duration selector, auto price calculation)
- Cart (buy + rent items together, adjustable quantity)
- Checkout → creates an order in Firestore
- My Orders — user's own order history
- Demo data fallback — the app works with 7 demo products even without Firestore set up

## 📂 Project Structure
```
HardwareRentalApp/
  App.js
  firebaseConfig.js          <- 🔑 put your Firebase config here
  firestore.rules            <- Firestore security rules (reference)
  eas.json                   <- EAS Build config (for building the APK)
  src/
    navigation/AppNavigator.js
    screens/                 <- Login, Signup, Home, ProductDetail, Cart, Orders, Profile
    components/               <- ProductCard, RentDurationSelector
    context/                  <- AuthContext, CartContext
    services/firebaseService.js   <- Firestore CRUD (products/orders) + demo fallback
    data/demoProducts.js      <- Demo/mock API data
    utils/pricing.js          <- Price calculation helpers
```

## 🚀 Run locally (development)

### 1) Install dependencies
```bash
cd HardwareRentalApp
npm install
npx expo install --fix
```
The second command auto-corrects any package version that doesn't exactly
match your installed Expo SDK (this project targets **SDK 54**, matching the
latest Expo Go app). Always run this if you ever see an "incompatible with
this version of Expo Go" error.

### 2) Create a Firebase project
1. Go to https://console.firebase.google.com → **Add project**
2. **Authentication** → Sign-in method → enable **Email/Password**
3. **Firestore Database** → Create database (you can start in test mode)
4. Project Settings → Your apps → add a **Web app (</>)** → copy the config
5. Paste those values into `firebaseConfig.js`

### 3) (Optional) Upload demo products to Firestore
Create a `products` collection in Firestore and add documents shaped like
`src/data/demoProducts.js` — the app will then load directly from Firestore.
If you skip this, the app still works using the built-in demo data.

### 4) Start the app
```bash
npx expo start
```
Scan the QR code with the **Expo Go** app (Android/iOS), or press `a` for an Android emulator.

## 📦 Build an APK today (EAS Build — no Android Studio needed)

This is the fastest way to get an installable `.apk` to share with someone.

1. Install the EAS CLI (one time):
   ```bash
   npm install -g eas-cli
   ```
2. Login with a free Expo account:
   ```bash
   eas login
   ```
3. From inside the `HardwareRentalApp` folder, link the project (creates a project ID):
   ```bash
   eas init
   ```
4. Start the Android build (uses the `preview` profile in `eas.json`, which is set to build a plain `.apk`):
   ```bash
   eas build -p android --profile preview
   ```
5. This builds in Expo's cloud — takes roughly 10–20 minutes. When it finishes,
   the terminal (and your Expo dashboard at https://expo.dev) will show a
   **download link** for the `.apk` file.
6. Share that link directly, or download the `.apk` and send the file itself
   (WhatsApp, Google Drive, email, etc.) — the receiver just needs to allow
   "install from unknown sources" on their Android phone.

No Mac or Android Studio is required for this — it all happens on Expo's servers.

## 🔐 Firestore Rules
Reference rules are provided in `firestore.rules` — go to Firebase Console →
Firestore → Rules tab, paste them in, and publish.

## 🧾 Order Data Shape (Firestore `orders` collection)
```json
{
  "userId": "abc123",
  "userEmail": "user@example.com",
  "items": [
    { "productId": "p1", "name": "Corsair 16GB RAM", "type": "rent", "duration": "month", "qty": 1, "price": 700 }
  ],
  "total": 700,
  "status": "pending",
  "createdAt": "<server timestamp>"
}
```

## 🩹 Troubleshooting

**"Missing or insufficient permissions" (in logs)** — this means Firestore's
security rules are blocking reads (the app still works fine because it falls
back to demo data). To fix:
1. Firebase Console → your project → **Firestore Database** → **Rules** tab
2. Paste in the contents of `firestore.rules` (already in this project)
3. Click **Publish**

If you started Firestore in "test mode," rules like this are usually already
set for you, but they **expire after 30 days** — after that, all reads/writes
get denied until you publish rules manually.

**"Component auth has not been registered yet"** — this is a known Expo SDK 53+
/ Firebase JS SDK bug caused by Metro's newer module resolution. It's already
fixed in this project via `metro.config.js` (disables
`unstable_enablePackageExports`). If you ever recreate the project from
scratch, just copy that file over and restart with:
```bash
npx expo start --clear
```

## 🛠️ Next steps (for production)
- Build an admin panel to manage products (a separate web dashboard, or just use the Firebase Console)
- Add a payment gateway (bKash/Nagad/SSLCommerz are common for Bangladesh)
- Push notifications for order status updates — `expo-notifications`
- Rent return date tracking + reminders
- Image upload — let admins upload their own product photos via Firebase Storage
