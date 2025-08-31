const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbxgumuy23beepnpHbFncyz_x1L_HjMHeYUT72yOgBnNsycMZ-z3pQyROa8pFrsHw-UTcA/exec";

async function loadPending() {
  const res = await fetch(`${WEB_APP_URL}?action=getPending`);
  const data = await res.json();
  const container = document.getElementById("appointmentsContainer");
  container.innerHTML = "";
  data.forEach(app => {
    const card = document.createElement("div"); card.className="card";
    card.innerHTML = `
      <p>اسم المريض: ${app.patient}</p>
      <p>رقم الهاتف: ${app.phone}</p>
      <p>العيادة: ${app.clinic}</p>
      <p>التاريخ: ${app.date} الوقت: ${app.time}</p>
      <button class="approve">موافقة ✅</button>
      <button class="reject">رفض ❌</button>
    `;
    container.appendChild(card);

    card.querySelector(".approve").onclick = ()=>updateStatus(app.id,"approved",card);
    card.querySelector(".reject").onclick = ()=>updateStatus(app.id,"rejected",card);
  });
}
loadPending();

async function updateStatus(id,status,card){
  const res = await fetch(WEB_APP_URL, {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({action:"update",id,status})
  });
  const data = await res.json();
  if(data.status=="ok"){
    alert("تم تحديث الحالة بنجاح");
    card.remove();
  }
}
