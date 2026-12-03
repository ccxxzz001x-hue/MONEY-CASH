const modal=document.getElementById('modal'), title=document.getElementById('modal-title'), body=document.getElementById('modal-body');
const messages={
 home:['الرئيسية','مرحباً بك في MONEY CASH. هذه نسخة أولية تجريبية للواجهة.'],
 ads:['المهام والإعلانات','ستظهر هنا المهام والإعلانات بعد اختيار شبكة تسمح بنوع المكافآت المقترح وموافقتها على التطبيق. لا توجد إعلانات فعلية مفعّلة الآن.'],
 invite:['دعوة الأصدقاء','رابط الدعوة التجريبي الخاص بك:<p class="copyline">https://example.com/?ref=DEMO</p><small>هذا رابط تجريبي فقط. سننشئ روابط إحالة حقيقية بعد إعداد تسجيل المستخدمين وقاعدة البيانات.</small><br><button id="copy">نسخ الرابط</button>'],
 daily:['المكافأة اليومية','المكافأة اليومية غير مفعّلة في هذه النسخة. ستُربط لاحقاً بحساب المستخدم وقاعدة البيانات لمنع التكرار والتحايل.'],
 rewards:['المكافآت','ستُعرض هنا الجوائز المتوفرة فعلياً، مثل بطاقات Google Play، بعد إضافتها من لوحة الإدارة.'],
 withdraw:['السحب والمكافآت','طرق السحب المخطط لها: Binance USDT وPayPal وBaridiMob. طلب السحب غير مفعّل حتى إعداد التحقق من المستخدمين، الحد الأدنى، وتمويل المدفوعات. لا ترسل بياناتك المالية في هذه النسخة.'],
 history:['سجل العمليات','لا توجد عمليات بعد.']
};
function openPage(key){const item=messages[key]||messages.home;title.textContent=item[0];body.innerHTML=item[1];modal.showModal();const copy=document.getElementById('copy');if(copy)copy.onclick=()=>navigator.clipboard?.writeText('https://example.com/?ref=DEMO');}
document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>openPage(el.dataset.go)));
document.getElementById('close').addEventListener('click',()=>modal.close());
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
