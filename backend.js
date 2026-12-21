/* SCOUTVENTURE data and sign-in.
   - If js settings in firebase-config.js are filled in: real cloud accounts (Firebase Authentication +
     Cloud Firestore). Progress follows the scout to any phone, iPad or PC.
   - If not: "device accounts". Sign-in and progress still work, but they are saved in this browser
     only. Connect Firebase (see README.md) to share one troop across devices. */
(function () {
  var c = window.SV_FIREBASE_CONFIG;
  var ok = !!(c && c.apiKey && c.apiKey.indexOf('YOUR_') !== 0 && window.firebase);
  if (ok) {
    firebase.initializeApp(c);
    var db = firebase.firestore();
    var auth = firebase.auth();
    try { db.settings({ ignoreUndefinedProperties: true, merge: true }); } catch (e) {}
    if (window.SV_USE_EMULATORS) { /* local testing only */
      auth.useEmulator('http://127.0.0.1:9099');
      db.useEmulator('127.0.0.1', 8080);
    }
    window.SV_BACKEND = {
      configured: true, kind: 'cloud', db: db, auth: auth,
      reauth: function (email, pw) {
        var u = auth.currentUser;
        return u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(email, pw));
      }
    };
    return;
  }

  /* ---------- device accounts (no server needed) ---------- */
  var DBKEY = 'sv_device_db_v1', AUKEY = 'sv_device_auth_v1';
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function err(code, message) { var e = new Error(message || code); e.code = code; return e; }
  function rid() { var a = new Uint8Array(12); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach(function (_, i) { a[i] = Math.random() * 256; }); return Array.from(a, function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }
  async function pwHash(pw, salt) {
    try {
      var key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
      var bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 120000, hash: 'SHA-256' }, key, 256);
      return Array.from(new Uint8Array(bits), function (x) { return x.toString(16).padStart(2, '0'); }).join('');
    } catch (e) { var h = 0, s = salt + ':' + pw; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return 'weak' + h; }
  }

  /* A tiny stand-in for the parts of Firestore the app uses: doc().set/get/delete, collection().onSnapshot */
  var data = load(DBKEY, {}), subs = {};
  function snap(col) { var m = data[col] || {}; return { docs: Object.keys(m).map(function (id) { return { id: id, data: function () { return m[id]; } }; }) }; }
  function emit(col) { (subs[col] || []).forEach(function (cb) { setTimeout(function () { cb(snap(col)); }, 0); }); }
  function persist(col) { if (!save(DBKEY, data)) return Promise.reject(err('storage-full', 'This browser has no room left to save.')); emit(col); return Promise.resolve(); }
  var db = {
    doc: function (path) {
      var p = path.split('/'), col = p[0], id = p[1];
      return {
        set: function (d) { data[col] = data[col] || {}; data[col][id] = JSON.parse(JSON.stringify(d)); return persist(col); },
        delete: function () { if (data[col]) delete data[col][id]; return persist(col); },
        get: function () { var v = data[col] && data[col][id]; return Promise.resolve({ exists: !!v, id: id, data: function () { return v; } }); }
      };
    },
    collection: function (col) {
      return { onSnapshot: function (cb) { (subs[col] = subs[col] || []).push(cb); setTimeout(function () { cb(snap(col)); }, 0); return function () {}; } };
    }
  };
  /* keep other tabs of this browser in sync */
  addEventListener('storage', function (e) { if (e.key === DBKEY) { data = load(DBKEY, {}); Object.keys(subs).forEach(emit); } });

  var authData = load(AUKEY, { users: {}, current: null }), listeners = [];
  function userObj(email) { var u = authData.users[email]; if (!u) return null; return { uid: u.uid, email: email, delete: function () { delete authData.users[email]; authData.current = null; save(AUKEY, authData); fire(); return Promise.resolve(); } }; }
  function fire() { var u = authData.current ? userObj(authData.current) : null; auth.currentUser = u; listeners.forEach(function (cb) { setTimeout(function () { cb(u); }, 0); }); }
  async function check(email, pw) { var u = authData.users[email]; if (!u || u.hash !== await pwHash(pw, u.salt)) throw err('auth/invalid-credential'); }
  var auth = {
    currentUser: authData.current ? userObj(authData.current) : null,
    onAuthStateChanged: function (cb) { listeners.push(cb); var u = auth.currentUser; setTimeout(function () { cb(u); }, 0); },
    signInWithEmailAndPassword: async function (email, pw) { email = String(email).toLowerCase(); await check(email, pw); authData.current = email; save(AUKEY, authData); fire(); },
    createUserWithEmailAndPassword: async function (email, pw) {
      email = String(email).toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw err('auth/invalid-email');
      if (authData.users[email]) throw err('auth/email-already-in-use');
      if (!pw || pw.length < 6) throw err('auth/weak-password');
      var salt = rid(); authData.users[email] = { uid: 'u' + rid(), salt: salt, hash: await pwHash(pw, salt), created: Date.now() };
      authData.current = email; if (!save(AUKEY, authData)) throw err('storage-full', 'This browser has no room left to save.'); fire();
    },
    signOut: function () { authData.current = null; save(AUKEY, authData); fire(); return Promise.resolve(); },
    sendPasswordResetEmail: function () { return Promise.reject(err('auth/device-mode', 'Password reset emails need the troop to be connected to Firebase. Ask your Scout Leader.')); }
  };
  window.SV_BACKEND = {
    configured: true, kind: 'device', db: db, auth: auth,
    reauth: function (email, pw) { return check(String(email).toLowerCase(), pw); }
  };
})();
