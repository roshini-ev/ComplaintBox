# ComplaintBox – Digital Public Grievance Management System

> **"Your Voice. Our Responsibility."**

ComplaintBox is a modern, responsive digital public grievance portal built for citizens to report civic infrastructure issues, track resolution progress in real time, and enable municipal administrators to manage, assign, and resolve complaints transparently.

## Features

- **Citizen Portal**:
  - Secure registration and login with full client-side validation and password visibility toggles.
  - Detailed complaint submission with 8 civic categories, priority levels (`Low`, `Medium`, `High`, `Critical`), full address fields, and optional supporting image upload.
  - Unique Complaint ID generation (`CMP-YYYY-XXXXXX`) with one-click copy and printable/PDF receipt export.
  - Visual 6-stage progress tracker (`Submitted` → `Under Review` → `Assigned` → `In Progress` → `Resolved` / `Rejected`) and immutable history timeline.
  - Personalized Citizen Dashboard with live metrics, in-app status notifications, search/filter, and profile management.
- **Administrator Dashboard**:
  - Role-verified access (`role == 'admin'` in Firestore `users/{uid}`, never trusted from client-supplied role fields).
  - Live grievance statistics (Total, New, Pending, In Progress, Resolved).
  - Search by ID/title and filter by Category, Priority, and Status.
  - Assign complaints to municipal departments (`Public Works Department`, `Water Supply Department`, `Electricity Department`, `Sanitation Department`, `Drainage Department`, `Municipal Administration`).
  - Update status, add administrator remarks, mark resolved, or reject with a required reason—each recorded in `complaintHistory` with timestamp and administrator identity.
- **GitHub Pages Compatible + Demo Mode**:
  - 100% static frontend (`HTML5`, `CSS3`, `ES Modules`) with Firebase v10 modular SDK.
  - Automatic **Demo Mode** using `localStorage` when Firebase credentials are not configured, clearly labeled as local-only browser storage with 5 pre-seeded sample complaints.

## Project Structure

```text
ComplaintBox/
├── index.html              # Landing page with live stats, workflow & categories
├── login.html              # Citizen login/registration & Admin login
├── submit.html             # Grievance submission form & receipt generator
├── track.html              # Complaint ID tracker, progress bar & timeline
├── dashboard.html          # Citizen dashboard & profile management
├── admin.html              # Administrator grievance management dashboard
├── css/
│   └── styles.css          # Responsive navy/white/orange design system
├── js/
│   ├── firebase-config.js  # Separate Firebase configuration file
│   ├── store.js            # Unified Firebase + localStorage Demo Mode data layer
│   └── ui.js               # Shared navbar, footer, modals, toasts & PDF export
├── firestore.rules         # Production-grade Cloud Firestore security rules
├── storage.rules           # Firebase Storage rules for supporting images
├── .gitignore
└── README.md
```

## Firebase Setup Instructions

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication** → **Sign-in method** → **Email/Password**.
3. Create a **Cloud Firestore** database and deploy the rules from [`firestore.rules`](./firestore.rules).
4. *(Optional)* Enable **Firebase Storage** and deploy [`storage.rules`](./storage.rules) for supporting image uploads.
5. Register a Web App in **Project Settings** and paste your public web config into [`js/firebase-config.js`](./js/firebase-config.js).
6. **Provisioning an Administrator Account**:
   - Register or create the admin user in Firebase Authentication.
   - In Firestore, open `users/{uid}` for that user and set `"role": "admin"` via the Firebase Console or Admin SDK.
   - Citizens cannot self-assign `admin` role—`firestore.rules` enforces `role == 'citizen'` on client registration and blocks role changes on updates.

## Demo Mode (No Firebase Required)

When `js/firebase-config.js` contains the default placeholder values, ComplaintBox automatically runs in **Demo Mode** using `localStorage`:

- **Sample Data**: Includes 5 pre-seeded sample complaints (`CMP-2026-1001` through `CMP-2026-1005`).
- **Quick Access**: Visit `login.html` and click **Try Demo Citizen** or **Enter Demo Admin Preview**.
- **Important**: Demo Mode data is stored only in your local browser (`localStorage`) and is never shared across different users or devices.

## GitHub Pages Deployment

1. Push the repository to GitHub (`main` branch, root directory).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://roshini-ev.github.io/ComplaintBox/`.
