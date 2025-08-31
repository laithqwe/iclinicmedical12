const firebaseConfig = {
  apiKey: "AIzaSyAMI3XmDfjsGN2RxZEe3G7Ew8tWTaNaFt0",
  authDomain: "hajez-644f7.firebaseapp.com",
  projectId: "hajez-644f7",
  storageBucket: "hajez-644f7.firebasestorage.app",
  messagingSenderId: "546818170127",
  appId: "1:546818170127:web:a066df24345cb502dc327a",
  measurementId: "G-W1L3LE5DNQ"
};
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxgumuy23beepnpHbFncyz_x1L_HjMHeYUT72yOgBnNsycMZ-z3pQyROa8pFrsHw-UTcA/exec";
const VAPID_KEY = "m0cLlBtP7yniNSRDYKIfPEZk9WwRjkKNlD7eXIx9dmc";

// تحميل العيادات
async function loadClinics() {
  const res = await fetch(`${WEB_APP_URL}?action=getClinics`);
  const data = await res.json();
  const select = document.getElementById("clinicSelect");
  data.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.name; opt.textContent = c.name;
    select.appendChild(opt);
  });
}
loadClinics();

// تفعيل الإشعارات
document.getElementById("notifyBtn").onclick = async () => {
  const phoneInput = document.getElementById('phone').value.trim();
  if(!phoneInput) { alert("أدخل رقم الهاتف أولاً"); return; }
  const phone = phoneInput.replace(/^0+/, '');
  try {
    const token = await messaging.getToken({ vapidKey: VAPID_KEY });
    const res = await fetch(WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action:"saveToken", phone, token })
    });
    const data = await res.json();
    if(data.status=="ok") alert("تم تفعيل الإشعارات بنجاح");
    else alert("حدث خطأ أثناء حفظ التوكن");
  } catch(e) {
    console.error(e);
    alert("فشل تفعيل الإشعارات");
  }
};

// حجز موعد
document.getElementById("bookBtn").onclick = async () => {
  const name = document.getElementById('patientName').value.trim();
  let phone = document.getElementById('phone').value.trim();
  phone = phone.replace(/^0+/, '');
  const clinic = document.getElementById('clinicSelect').value;
  const time = document.getElementById('appointmentTime').value;
  if (!name || !phone || !clinic || !time) { alert("يرجى تعبئة جميع الحقول"); return; }

  try {
    const payload = { action:"book", name, phone, clinic, time };
    const res = await fetch(WEB_APP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    alert("تم تسجيل الحجز برقم مرجعي: " + data.id);
  } catch (e) {
    console.error(e);
    alert("فشل الحجز");
  }
};

// التحقق من الحالة
document.getElementById("checkBtn").onclick = async () => {
  let phone = document.getElementById('phone').value.trim();
  phone = phone.replace(/^0+/, '');
  const res = await fetch(`${WEB_APP_URL}?action=check&phone=${phone}`);
  const data = await res.json();
  if(data.length === 0) alert("لا توجد مواعيد لهذا الرقم");
  else data.forEach(a => alert(`حالة حجز ${a.clinic} بتاريخ ${a.date} ${a.time}: ${a.status}`));
};
