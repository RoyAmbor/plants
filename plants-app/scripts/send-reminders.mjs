// Runs once a day on GitHub Actions: finds plants due today (or overdue) and sends a push to every registered phone.
import admin from 'firebase-admin';

const { FIREBASE_SERVICE_ACCOUNT, HOME_CODE, APP_URL } = process.env;
if (!FIREBASE_SERVICE_ACCOUNT || !HOME_CODE) {
  console.error('Missing FIREBASE_SERVICE_ACCOUNT or HOME_CODE secret.');
  process.exit(1);
}

admin.initializeApp({ credential: admin.credential.cert(JSON.parse(FIREBASE_SERVICE_ACCOUNT)) });
const db = admin.firestore();

const TZ = 'Asia/Jerusalem';
const fmt = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const dayIdx = ms => {
  const [y, m, d] = fmt.format(new Date(ms)).split('-').map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
};

const today = dayIdx(Date.now());
const home = db.collection('homes').doc(HOME_CODE.trim());
const plants = (await home.collection('plants').get()).docs.map(d => d.data());
const due = plants.filter(p => !p.lastWatered || dayIdx(p.lastWatered) + Number(p.intervalDays) <= today);

if (!due.length) {
  console.log(`Nothing to water today (${plants.length} plants checked).`);
  process.exit(0);
}

const names = due.map(p => p.name).join(', ');
const body = due.length === 1 ? `היום צריך להשקות את ${names}` : `היום צריך להשקות ${due.length} צמחים: ${names}`;
const base = APP_URL ? (APP_URL.endsWith('/') ? APP_URL : APP_URL + '/') : '';

const webpush = { notification: { title: '🪴 זמן להשקות', body } };
if (base) {
  webpush.notification.icon = base + 'icon-192.png';
  webpush.fcmOptions = { link: base };
}

const devices = (await home.collection('devices').get()).docs;
let sent = 0;
for (const d of devices) {
  try {
    await admin.messaging().send({ token: d.data().token, webpush });
    sent++;
  } catch (e) {
    console.warn(`Device ${d.id} (${d.data().person}): ${e.code}`);
    if (e.code === 'messaging/registration-token-not-registered') await d.ref.delete();
  }
}
console.log(`Due: ${names}. Sent to ${sent}/${devices.length} devices.`);
