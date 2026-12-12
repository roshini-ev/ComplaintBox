import { firebaseConfig, isFirebaseConfigured } from './firebase-config.js';

export const CATEGORIES = [
  'Road Damage & Potholes',
  'Water Supply Issues',
  'Electricity Problems',
  'Garbage Collection',
  'Drainage & Sewage Problems',
  'Streetlight Failures',
  'Public Sanitation',
  'Other Civic Issues'
];

export const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

export const STATUSES = [
  'Submitted',
  'Under Review',
  'Assigned',
  'In Progress',
  'Resolved',
  'Rejected'
];

export const DEPARTMENTS = [
  'Public Works Department',
  'Water Supply Department',
  'Electricity Department',
  'Sanitation Department',
  'Drainage Department',
  'Municipal Administration'
];

const LS_KEYS = {
  USERS: 'cb_demo_users_v1',
  SESSION: 'cb_demo_session_v1',
  COMPLAINTS: 'cb_demo_complaints_v1',
  HISTORY: 'cb_demo_history_v1',
  SEEDED: 'cb_demo_seeded_v1'
};

export function isDemoMode() {
  return !isFirebaseConfigured();
}

function nowISO() {
  return new Date().toISOString();
}

function generateComplaintId() {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `CMP-${year}-${rand}`;
}

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function ensureDemoSeeded() {
  if (!isDemoMode()) return;
  if (localStorage.getItem(LS_KEYS.SEEDED)) return;

  const demoCitizenId = 'demo-citizen-1';
  const demoUsers = [
    {
      uid: demoCitizenId,
      name: 'Aarav Sharma',
      email: 'citizen@demo.local',
      mobile: '9876543210',
      role: 'citizen',
      createdAt: '2026-11-20T09:00:00.000Z'
    }
  ];

  const sampleComplaints = [
    {
      complaintId: 'CMP-2026-1001',
      userId: demoCitizenId,
      citizenName: 'Aarav Sharma',
      email: 'citizen@demo.local',
      mobile: '9876543210',
      category: 'Road Damage & Potholes',
      title: 'Potholes on Main Road',
      description: 'Multiple deep potholes near the central market bus stop causing traffic congestion and two-wheeler skids.',
      priority: 'High',
      state: 'Tamil Nadu',
      district: 'Chennai',
      city: 'Chennai',
      address: '42 Main Road, Anna Nagar East',
      imageUrl: '',
      department: 'Public Works Department',
      status: 'In Progress',
      adminRemarks: 'Road repair crew dispatched with hot-mix asphalt.',
      createdAt: '2026-12-01T10:15:00.000Z',
      updatedAt: '2026-12-06T14:30:00.000Z'
    },
    {
      complaintId: 'CMP-2026-1002',
      userId: demoCitizenId,
      citizenName: 'Aarav Sharma',
      email: 'citizen@demo.local',
      mobile: '9876543210',
      category: 'Water Supply Issues',
      title: 'Irregular Water Supply',
      description: 'Morning municipal water supply has been irregular with very low pressure for the past four days.',
      priority: 'Medium',
      state: 'Tamil Nadu',
      district: 'Chennai',
      city: 'Chennai',
      address: '18 Lake View Street, Velachery',
      imageUrl: '',
      department: 'Water Supply Department',
      status: 'Under Review',
      adminRemarks: 'Forwarded to zone engineer for valve pressure inspection.',
      createdAt: '2026-12-04T08:40:00.000Z',
      updatedAt: '2026-12-05T11:10:00.000Z'
    },
    {
      complaintId: 'CMP-2026-1003',
      userId: demoCitizenId,
      citizenName: 'Aarav Sharma',
      email: 'citizen@demo.local',
      mobile: '9876543210',
      category: 'Streetlight Failures',
      title: 'Streetlight Not Working',
      description: 'Three consecutive LED streetlights on 3rd Cross Street are non-functional, leaving the junction dark at night.',
      priority: 'Low',
      state: 'Tamil Nadu',
      district: 'Chennai',
      city: 'Chennai',
      address: '3rd Cross Street, Adyar',
      imageUrl: '',
      department: 'Electricity Department',
      status: 'Resolved',
      adminRemarks: 'Faulty relay and two LED fixtures replaced and tested.',
      createdAt: '2026-11-26T18:20:00.000Z',
      updatedAt: '2026-11-30T16:45:00.000Z'
    },
    {
      complaintId: 'CMP-2026-1004',
      userId: demoCitizenId,
      citizenName: 'Aarav Sharma',
      email: 'citizen@demo.local',
      mobile: '9876543210',
      category: 'Garbage Collection',
      title: 'Garbage Not Collected',
      description: 'Door-to-door waste collection van has not visited Ward 14 for three days and community bins are overflowing.',
      priority: 'High',
      state: 'Tamil Nadu',
      district: 'Chennai',
      city: 'Chennai',
      address: 'Ward 14, Gandhi Nagar',
      imageUrl: '',
      department: '',
      status: 'Submitted',
      adminRemarks: '',
      createdAt: '2026-12-10T07:50:00.000Z',
      updatedAt: '2026-12-10T07:50:00.000Z'
    },
    {
      complaintId: 'CMP-2026-1005',
      userId: demoCitizenId,
      citizenName: 'Aarav Sharma',
      email: 'citizen@demo.local',
      mobile: '9876543210',
      category: 'Drainage & Sewage Problems',
      title: 'Drainage Overflow',
      description: 'Stormwater drain near the primary school gate is blocked and overflowing onto the pedestrian walkway.',
      priority: 'Critical',
      state: 'Tamil Nadu',
      district: 'Chennai',
      city: 'Chennai',
      address: 'Near Govt Primary School, T. Nagar',
      imageUrl: '',
      department: 'Drainage Department',
      status: 'Assigned',
      adminRemarks: 'Assigned to emergency desilting unit for immediate clearance.',
      createdAt: '2026-12-08T09:15:00.000Z',
      updatedAt: '2026-12-09T12:00:00.000Z'
    }
  ];

  const sampleHistory = [
    { complaintId: 'CMP-2026-1001', previousStatus: '', newStatus: 'Submitted', remarks: 'Complaint registered by citizen.', updatedBy: 'Aarav Sharma', updatedAt: '2026-12-01T10:15:00.000Z' },
    { complaintId: 'CMP-2026-1001', previousStatus: 'Submitted', newStatus: 'Assigned', remarks: 'Assigned to Public Works Department.', updatedBy: 'Municipal Admin', updatedAt: '2026-12-02T11:00:00.000Z' },
    { complaintId: 'CMP-2026-1001', previousStatus: 'Assigned', newStatus: 'In Progress', remarks: 'Road repair crew dispatched with hot-mix asphalt.', updatedBy: 'Municipal Admin', updatedAt: '2026-12-06T14:30:00.000Z' },
    { complaintId: 'CMP-2026-1002', previousStatus: '', newStatus: 'Submitted', remarks: 'Complaint registered by citizen.', updatedBy: 'Aarav Sharma', updatedAt: '2026-12-04T08:40:00.000Z' },
    { complaintId: 'CMP-2026-1002', previousStatus: 'Submitted', newStatus: 'Under Review', remarks: 'Forwarded to zone engineer for valve pressure inspection.', updatedBy: 'Municipal Admin', updatedAt: '2026-12-05T11:10:00.000Z' },
    { complaintId: 'CMP-2026-1003', previousStatus: '', newStatus: 'Submitted', remarks: 'Complaint registered by citizen.', updatedBy: 'Aarav Sharma', updatedAt: '2026-11-26T18:20:00.000Z' },
    { complaintId: 'CMP-2026-1003', previousStatus: 'Submitted', newStatus: 'Resolved', remarks: 'Faulty relay and two LED fixtures replaced and tested.', updatedBy: 'Municipal Admin', updatedAt: '2026-11-30T16:45:00.000Z' },
    { complaintId: 'CMP-2026-1004', previousStatus: '', newStatus: 'Submitted', remarks: 'Complaint registered by citizen.', updatedBy: 'Aarav Sharma', updatedAt: '2026-12-10T07:50:00.000Z' },
    { complaintId: 'CMP-2026-1005', previousStatus: '', newStatus: 'Submitted', remarks: 'Complaint registered by citizen.', updatedBy: 'Aarav Sharma', updatedAt: '2026-12-08T09:15:00.000Z' },
    { complaintId: 'CMP-2026-1005', previousStatus: 'Submitted', newStatus: 'Assigned', remarks: 'Assigned to emergency desilting unit for immediate clearance.', updatedBy: 'Municipal Admin', updatedAt: '2026-12-09T12:00:00.000Z' }
  ];

  writeLS(LS_KEYS.USERS, demoUsers);
  writeLS(LS_KEYS.COMPLAINTS, sampleComplaints);
  writeLS(LS_KEYS.HISTORY, sampleHistory);
  localStorage.setItem(LS_KEYS.SEEDED, '1');
}

/* Lazy Firebase SDK Loader */
let fbPromise = null;
async function getFirebase() {
  if (isDemoMode()) return null;
  if (!fbPromise) {
    fbPromise = (async () => {
      const [appMod, authMod, fsMod, stMod] = await Promise.all([
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js'),
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'),
        import('https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js')
      ]);
      const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(firebaseConfig);
      return {
        app,
        auth: authMod.getAuth(app),
        db: fsMod.getFirestore(app),
        storage: stMod.getStorage(app),
        authMod,
        fsMod,
        stMod
      };
    })();
  }
  return fbPromise;
}

export async function getCurrentUser() {
  ensureDemoSeeded();
  if (isDemoMode()) {
    return readLS(LS_KEYS.SESSION, null);
  }
  const fb = await getFirebase();
  const user = await new Promise((resolve) => {
    const unsub = fb.authMod.onAuthStateChanged(fb.auth, (u) => {
      unsub();
      resolve(u);
    });
  });
  if (!user) return null;
  const snap = await fb.fsMod.getDoc(fb.fsMod.doc(fb.db, 'users', user.uid));
  if (!snap.exists()) {
    return {
      uid: user.uid,
      name: user.displayName || user.email,
      email: user.email,
      mobile: '',
      role: 'citizen'
    };
  }
  return snap.data();
}

export async function registerCitizen({ name, email, mobile, password }) {
  ensureDemoSeeded();
  const cleanEmail = email.trim().toLowerCase();
  if (isDemoMode()) {
    const users = readLS(LS_KEYS.USERS, []);
    if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      throw new Error('An account with this email already exists in Demo Mode.');
    }
    const newUser = {
      uid: `demo-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      mobile: mobile.trim(),
      passwordHash: btoa(password),
      role: 'citizen',
      createdAt: nowISO()
    };
    users.push(newUser);
    writeLS(LS_KEYS.USERS, users);
    const sessionUser = { uid: newUser.uid, name: newUser.name, email: newUser.email, mobile: newUser.mobile, role: 'citizen' };
    writeLS(LS_KEYS.SESSION, sessionUser);
    return sessionUser;
  }

  const fb = await getFirebase();
  const cred = await fb.authMod.createUserWithEmailAndPassword(fb.auth, cleanEmail, password);
  await fb.authMod.updateProfile(cred.user, { displayName: name.trim() });
  const userDoc = {
    uid: cred.user.uid,
    name: name.trim(),
    email: cleanEmail,
    mobile: mobile.trim(),
    role: 'citizen',
    createdAt: nowISO()
  };
  await fb.fsMod.setDoc(fb.fsMod.doc(fb.db, 'users', cred.user.uid), userDoc);
  return userDoc;
}

export async function loginWithEmail(email, password) {
  ensureDemoSeeded();
  const cleanEmail = email.trim().toLowerCase();
  if (isDemoMode()) {
    const users = readLS(LS_KEYS.USERS, []);
    const found = users.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!found || (found.passwordHash && found.passwordHash !== btoa(password))) {
      throw new Error('Invalid email or password. Use "Try Demo Citizen" or register a new local account.');
    }
    const sessionUser = { uid: found.uid, name: found.name, email: found.email, mobile: found.mobile, role: found.role };
    writeLS(LS_KEYS.SESSION, sessionUser);
    return sessionUser;
  }

  const fb = await getFirebase();
  const cred = await fb.authMod.signInWithEmailAndPassword(fb.auth, cleanEmail, password);
  const snap = await fb.fsMod.getDoc(fb.fsMod.doc(fb.db, 'users', cred.user.uid));
  if (!snap.exists()) {
    return { uid: cred.user.uid, name: cred.user.displayName || cleanEmail, email: cleanEmail, mobile: '', role: 'citizen' };
  }
  return snap.data();
}

export function enterDemoSession(role = 'citizen') {
  if (!isDemoMode()) {
    throw new Error('Demo sessions are only available when Firebase is not configured.');
  }
  ensureDemoSeeded();
  const sessionUser =
    role === 'admin'
      ? { uid: 'demo-admin-1', name: 'Municipal Administrator', email: 'admin@demo.local', mobile: '1800112233', role: 'admin' }
      : { uid: 'demo-citizen-1', name: 'Aarav Sharma', email: 'citizen@demo.local', mobile: '9876543210', role: 'citizen' };
  writeLS(LS_KEYS.SESSION, sessionUser);
  return sessionUser;
}

export async function logout() {
  if (isDemoMode()) {
    localStorage.removeItem(LS_KEYS.SESSION);
    return;
  }
  const fb = await getFirebase();
  await fb.authMod.signOut(fb.auth);
}

export async function updateProfile({ name, mobile }) {
  const user = await getCurrentUser();
  if (!user) throw new Error('You must be logged in to update your profile.');
  if (isDemoMode()) {
    const users = readLS(LS_KEYS.USERS, []);
    const idx = users.findIndex((u) => u.uid === user.uid);
    if (idx !== -1) {
      users[idx] = { ...users[idx], name: name.trim(), mobile: mobile.trim() };
      writeLS(LS_KEYS.USERS, users);
    }
    const updated = { ...user, name: name.trim(), mobile: mobile.trim() };
    writeLS(LS_KEYS.SESSION, updated);
    return updated;
  }
  const fb = await getFirebase();
  await fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, 'users', user.uid), {
    name: name.trim(),
    mobile: mobile.trim()
  });
  return { ...user, name: name.trim(), mobile: mobile.trim() };
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (file.size > 1.5 * 1024 * 1024) {
      reject(new Error('In Demo Mode, image size must be under 1.5 MB.'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export async function submitComplaint(payload, imageFile = null) {
  ensureDemoSeeded();
  const user = await getCurrentUser();
  if (!user) throw new Error('Please sign in before submitting a complaint.');

  const complaintId = generateComplaintId();
  const timestamp = nowISO();
  let imageUrl = '';

  if (isDemoMode()) {
    if (imageFile) {
      imageUrl = await fileToDataUrl(imageFile);
    }
    const record = {
      complaintId,
      userId: user.uid,
      citizenName: payload.citizenName.trim(),
      email: payload.email.trim(),
      mobile: payload.mobile.trim(),
      category: payload.category,
      title: payload.title.trim(),
      description: payload.description.trim(),
      priority: payload.priority,
      state: payload.state.trim(),
      district: payload.district.trim(),
      city: payload.city.trim(),
      address: payload.address.trim(),
      imageUrl,
      department: '',
      status: 'Submitted',
      adminRemarks: '',
      createdAt: timestamp,
      updatedAt: timestamp
    };
    const complaints = readLS(LS_KEYS.COMPLAINTS, []);
    complaints.unshift(record);
    writeLS(LS_KEYS.COMPLAINTS, complaints);

    const history = readLS(LS_KEYS.HISTORY, []);
    history.push({
      complaintId,
      previousStatus: '',
      newStatus: 'Submitted',
      remarks: 'Complaint registered by citizen.',
      updatedBy: record.citizenName,
      updatedAt: timestamp
    });
    writeLS(LS_KEYS.HISTORY, history);
    return record;
  }

  const fb = await getFirebase();
  if (imageFile && firebaseConfig.storageBucket) {
    const safeName = `${complaintId}-${imageFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const storageRef = fb.stMod.ref(fb.storage, `complaints/${user.uid}/${safeName}`);
    await fb.stMod.uploadBytes(storageRef, imageFile);
    imageUrl = await fb.stMod.getDownloadURL(storageRef);
  }

  const record = {
    complaintId,
    userId: user.uid,
    citizenName: payload.citizenName.trim(),
    email: payload.email.trim(),
    mobile: payload.mobile.trim(),
    category: payload.category,
    title: payload.title.trim(),
    description: payload.description.trim(),
    priority: payload.priority,
    state: payload.state.trim(),
    district: payload.district.trim(),
    city: payload.city.trim(),
    address: payload.address.trim(),
    imageUrl,
    department: '',
    status: 'Submitted',
    adminRemarks: '',
    createdAt: timestamp,
    updatedAt: timestamp
  };

  await fb.fsMod.setDoc(fb.fsMod.doc(fb.db, 'complaints', complaintId), record);
  await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, 'complaintHistory'), {
    complaintId,
    previousStatus: '',
    newStatus: 'Submitted',
    remarks: 'Complaint registered by citizen.',
    updatedBy: user.uid,
    updatedAt: timestamp
  });
  return record;
}

export async function getMyComplaints() {
  ensureDemoSeeded();
  const user = await getCurrentUser();
  if (!user) return [];
  if (isDemoMode()) {
    const all = readLS(LS_KEYS.COMPLAINTS, []);
    return all.filter((c) => c.userId === user.uid).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  const fb = await getFirebase();
  const q = fb.fsMod.query(
    fb.fsMod.collection(fb.db, 'complaints'),
    fb.fsMod.where('userId', '==', user.uid)
  );
  const snap = await fb.fsMod.getDocs(q);
  return snap.docs.map((d) => d.data()).sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export async function getAllComplaints() {
  ensureDemoSeeded();
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    throw new Error('Administrator privileges are required to view all complaints.');
  }
  if (isDemoMode()) {
    return readLS(LS_KEYS.COMPLAINTS, []).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  const fb = await getFirebase();
  const snap = await fb.fsMod.getDocs(fb.fsMod.collection(fb.db, 'complaints'));
  return snap.docs.map((d) => d.data()).sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}

export async function getComplaintById(complaintId) {
  ensureDemoSeeded();
  const id = complaintId.trim().toUpperCase();
  if (!id) return null;

  if (isDemoMode()) {
    const complaints = readLS(LS_KEYS.COMPLAINTS, []);
    const item = complaints.find((c) => c.complaintId.toUpperCase() === id) || null;
    if (!item) return null;
    const history = readLS(LS_KEYS.HISTORY, [])
      .filter((h) => h.complaintId.toUpperCase() === id)
      .sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
    return { complaint: item, history };
  }

  const user = await getCurrentUser();
  if (!user) {
    throw new Error('AUTH_REQUIRED');
  }
  const fb = await getFirebase();
  const docSnap = await fb.fsMod.getDoc(fb.fsMod.doc(fb.db, 'complaints', id));
  if (!docSnap.exists()) return null;

  const hQuery = fb.fsMod.query(
    fb.fsMod.collection(fb.db, 'complaintHistory'),
    fb.fsMod.where('complaintId', '==', id)
  );
  const hSnap = await fb.fsMod.getDocs(hQuery);
  const history = hSnap.docs.map((d) => d.data()).sort((a, b) => (a.updatedAt || '').localeCompare(b.updatedAt || ''));
  return { complaint: docSnap.data(), history };
}

export async function updateComplaintAdmin(complaintId, { status, department, adminRemarks }) {
  ensureDemoSeeded();
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    throw new Error('Administrator privileges are required.');
  }
  const timestamp = nowISO();

  if (isDemoMode()) {
    const complaints = readLS(LS_KEYS.COMPLAINTS, []);
    const idx = complaints.findIndex((c) => c.complaintId === complaintId);
    if (idx === -1) throw new Error('Complaint not found.');
    const prev = complaints[idx];
    const updated = {
      ...prev,
      status,
      department: department ?? prev.department,
      adminRemarks: adminRemarks.trim(),
      updatedAt: timestamp
    };
    complaints[idx] = updated;
    writeLS(LS_KEYS.COMPLAINTS, complaints);

    const history = readLS(LS_KEYS.HISTORY, []);
    history.push({
      complaintId,
      previousStatus: prev.status,
      newStatus: status,
      remarks: adminRemarks.trim() || `Status updated to ${status}.`,
      updatedBy: `${user.name} (${user.email})`,
      updatedAt: timestamp
    });
    writeLS(LS_KEYS.HISTORY, history);
    return updated;
  }

  const fb = await getFirebase();
  const ref = fb.fsMod.doc(fb.db, 'complaints', complaintId);
  const snap = await fb.fsMod.getDoc(ref);
  if (!snap.exists()) throw new Error('Complaint not found.');
  const prev = snap.data();

  await fb.fsMod.updateDoc(ref, {
    status,
    department: department ?? prev.department,
    adminRemarks: adminRemarks.trim(),
    updatedAt: timestamp
  });

  await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, 'complaintHistory'), {
    complaintId,
    previousStatus: prev.status,
    newStatus: status,
    remarks: adminRemarks.trim() || `Status updated to ${status}.`,
    updatedBy: user.email || user.uid,
    updatedAt: timestamp
  });

  return { ...prev, status, department: department ?? prev.department, adminRemarks: adminRemarks.trim(), updatedAt: timestamp };
}

export async function getStatistics() {
  ensureDemoSeeded();
  let list = [];
  if (isDemoMode()) {
    list = readLS(LS_KEYS.COMPLAINTS, []);
  } else {
    try {
      const user = await getCurrentUser();
      if (user?.role === 'admin') {
        list = await getAllComplaints();
      } else if (user) {
        list = await getMyComplaints();
      }
    } catch {
      list = [];
    }
  }

  const total = list.length;
  const resolved = list.filter((c) => c.status === 'Resolved').length;
  const underReview = list.filter((c) => c.status === 'Under Review').length;
  const pending = list.filter((c) => ['Submitted', 'Under Review', 'Assigned', 'In Progress'].includes(c.status)).length;
  const submitted = list.filter((c) => c.status === 'Submitted').length;
  const inProgress = list.filter((c) => c.status === 'In Progress').length;

  return { total, pending, resolved, underReview, submitted, inProgress };
}
