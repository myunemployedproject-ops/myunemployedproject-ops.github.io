// วาง URL ของ Web app (ลงท้ายด้วย /exec) ตรงนี้
const URL_SHEET = 'https://script.google.com/macros/s/AKfycbyhKhKxscylNoe5JZO2Bx9lRyojhxZrqfBOV7LnRmyGB_D0Is-BJFHyQsqK5HPhIaPZag/exec';
const f = document.getElementById('f'), msg = document.getElementById('msg');
f.onsubmit = async e => {
  e.preventDefault();
  if (!URL_SHEET.startsWith('https://')) return msg.textContent = 'ยังไม่ได้ใส่ URL ใน form.js';
  const btn = f.querySelector('button');
  btn.disabled = true; msg.textContent = 'กำลังส่ง...';
  try {
    const r = await fetch(URL_SHEET, {method:'POST', body:new URLSearchParams(new FormData(f))});
    if ((await r.json()).result !== 'ok') throw 0;
    f.reset(); msg.textContent = 'ส่งข้อมูลเรียบร้อยแล้ว';
  } catch { msg.textContent = 'ส่งไม่สำเร็จ ตรวจสอบ URL และการตั้งค่า Deploy'; }
  btn.disabled = false;
};
