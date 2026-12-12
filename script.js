// غيّر الرقم إلى رقم واتساب المؤسسة دون + أو مسافات.
const WHATSAPP_NUMBER="213775202615";
document.getElementById('year').textContent=new Date().getFullYear();
const menu=document.getElementById('menu'),nav=document.getElementById('nav');menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.getElementById('wa').href='https://wa.me/'+WHATSAPP_NUMBER;
document.getElementById('suggest').addEventListener('click',()=>{let p=document.getElementById('place').value,s=document.getElementById('size').value;document.getElementById('suggestion').textContent='اقتراح مبدئي: خدمة تنظيف '+p+'. '+(s==='كبير'?'قد يناسبك تنظيف عميق أو برنامج دوري.':'يمكن تحديد الخدمة بعد معرفة تفاصيل المساحة.')+' تواصل معنا لتأكيد السعر.';});
document.querySelector('.quiz').addEventListener('click',e=>{if(e.target.dataset.choice)document.getElementById('quizResult').textContent='اخترت '+e.target.dataset.choice+'. اضغط طلب عرض سعر لإرسال التفاصيل.';});
document.getElementById('emailForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('emailMsg').textContent='تم اختبار واجهة الاشتراك فقط. اربط النموذج بمنصة بريد إلكتروني قبل جمع اشتراكات حقيقية.';});
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();let d=new FormData(e.target);if(WHATSAPP_NUMBER.includes('X')){alert('استبدل رقم واتساب التجريبي داخل script.js أولاً.');return;}let m='طلب خدمة تنظيف%0Aالاسم: '+encodeURIComponent(d.get('name'))+'%0Aالهاتف: '+encodeURIComponent(d.get('phone'))+'%0Aالخدمة: '+encodeURIComponent(d.get('service'))+'%0Aالتفاصيل: '+encodeURIComponent(d.get('details'));window.open('https://wa.me/'+WHATSAPP_NUMBER+'?text='+m,'_blank');});
