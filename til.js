// Til: o'zbek (asosiy), ingliz, rus. Faqat yozuvlar tarjima qilinadi.
(()=>{
const D={};`Menyu|Menu|Меню
Parol|Password|Пароль
Ochish|Unlock|Открыть
Noto‘g‘ri parol|Wrong password|Неверный пароль
Qo‘shilish|Join|Войти
Zombi xaritasi|Zombie map|Карта зомби
Omborxona|Warehouse|Склад
Xabar yozing|Type a message|Сообщение
Avval do‘st qo‘shing|Add a friend first|Сначала добавьте друга
Salom|Hi|Привет
Yaxshi|Good|Хорошо
Raxmat|Thanks|Спасибо
Ha|Yes|Да
Yo‘q|No|Нет
Ok|Ok|Ок
Nima o‘ynaymiz?|What shall we play?|Во что играем?
Arena|Arena|Арена
Snayper|Sniper|Снайпер
Devordagi rasm|Wall picture|Картина на стене
Rasm yoki video tanlash|Choose photo or video|Выбрать фото или видео
Asl rasm|Default picture|Картина по умолчанию
Yana o‘ynash|Play again|Играть снова
Til|Language|Язык
Do‘stlik so‘rovi|Friend request|Запрос в друзья
Qabul qilish|Accept|Принять
Rad etish|Decline|Отклонить
So‘rov yuborildi|Request sent|Запрос отправлен
Bu o‘yinchi allaqachon do‘stingiz|Already your friend|Уже у вас в друзьях
Tungi To‘lqin|Night Wave|Ночная волна
Ismingiz|Your name|Ваше имя
Do‘stlar|Friends|Друзья
Do‘st ID|Friend ID|ID друга
Do‘st|Friend|Друг
Qo‘shish|Add|Добавить
Do‘stning 6 xonali ID raqamini yozing|Enter your friend's 6-digit ID|Введите 6-значный ID друга
Qidirilmoqda…|Searching…|Поиск…
Internetga ulanilmoqda, birozdan so‘ng urining|Connecting, try again shortly|Подключение, попробуйте чуть позже
Taklif yuborildi|Invite sent|Приглашение отправлено
Internet yo‘q|No internet|Нет интернета
Bu ID hozir o‘yinda emas|This ID is offline|Этот ID не в сети
BOSHLASH|START|НАЧАТЬ
Kutilmoqda…|Waiting…|Ожидание…
Inventar|Inventory|Инвентарь
Personaj|Character|Персонаж
Qurol|Weapon|Оружие
Zombi|Zombie|Зомби
O‘lim jangi|Deathmatch|Смертельный бой
Online|Online|Онлайн
Yakka|Solo|Одиночная
Tungi shahar|Night city|Ночной город
Katta ombor|Big warehouse|Большой склад
Ombor|Warehouse|Склад
Oxirgi bekat|Last stop|Последняя остановка
Eski zavod|Old factory|Старый завод
Muz mahalla|Ice district|Ледяной квартал
Mahalla arena|Mahalla arena|Арена махалли
Botqoq|Swamp|Болото
Kema|Ship|Корабль
Kanteynr|Containers|Контейнеры
Ko‘k jamoa|Blue team|Синие
Qizil jamoa|Red team|Красные
Sozlamalar|Settings|Настройки
Boshqaruv va ovoz|Controls and sound|Управление и звук
Kamera tezligi|Camera speed|Скорость камеры
Asl holat|Reset|Сбросить
Sakrash|Jump|Прыжок
O‘tirish|Crouch|Присесть
Otish|Fire|Огонь
O‘qlash|Reload|Заряд
Almashtirish|Swap|Сменить
Mo‘ljal|Aim|Прицел
Chat|Chat|Чат
Ko‘tarish|Revive|Поднять
Qayta boshlash|Restart|Заново
Bosh menyu|Main menu|Главное меню
Yuklanmoqda…|Loading…|Загрузка…
Xona kodi|Room code|Код комнаты
Boshlash|Start|Начать
Chiqish|Exit|Выход
Tushundim|Got it|Понятно
Do‘stlar kodni yozib «Qo‘shilish»ni bossin. Hammasi kirgach boshlang.|Friends enter the code and tap Join. Start when all are in.|Друзья вводят код и жмут «Войти». Начните, когда все зайдут.
Xona egasi boshlashini kuting…|Waiting for the host…|Ждём хозяина комнаты…
O‘yin qidirilmoqda…|Finding a match…|Поиск игры…
O‘yinga qo‘shilmoqda…|Joining…|Подключаемся…
Xona egasi chiqib ketdi…|The host left…|Хозяин вышел…
O‘yinchi|Player|Игрок
O‘ldirdi|Kills|Убийства
Ochko|Points|Очки
Yiqildi|Deaths|Смерти
Yordam|Help|Помощь
Ko‘taring|Pick me up|Поднимите
Orqamdan|Follow me|За мной
O‘qlayapman|Reloading|Перезаряжаюсь
Kettik|Let's go|Погнали
Yog‘och qoqish (bosib turing)|Board up (hold)|Заколотить (держите)
G‘alaba!|Victory!|Победа!
Mag‘lubiyat|Defeat|Поражение
Yiqildingiz. Sherik ko‘tarishini kuting.|You're down. Wait for a teammate.|Вы упали. Ждите напарника.
✈️ Uchish|✈️ Fly|✈️ Летать
✖ Tushish|✖ Land|✖ Спуск`.split('\n').forEach(l=>{const[u,e,r]=l.split('|');D[u]=[e,r]});
const R=[['Rejim tanlash: ','Mode: ','Режим: '],['Botlar: ','Bots: ','Боты: '],['Raund ','Round ','Раунд '],['Zombi ','Zombies ','Зомби '],['Jon ','Health ','Здоровье '],['Ochko ','Points ','Очки '],['Kod: ','Code: ','Код: '],['K/O‘ ','K/D ','У/С '],['Olish: ','Take: ','Взять: '],['Qayta tirilish: ','Respawn: ','Возрождение: '],['O‘qlanmoqda… ','Reloading… ','Перезарядка… '],['Siz: ','You: ','Вы: '],['Sherik: ','Mate: ','Напарник: '],['Sherik ','Mate ','Напарник ']];
let L=0;try{L=+localStorage.getItem('tt_til')||0}catch(e){}
function tr(s){const k=s.trim();if(!L||!k)return s;let o=D[k]&&D[k][L-1];
 if(!o){let m;if(m=k.match(/^Ko‘k (\d+) : (\d+) Qizil$/))o=(L==1?['Blue','Red']:['Синие','Красные']).join(` ${m[1]} : ${m[2]} `);
  else if(m=k.match(/^(.*) — (Ko‘k|Qizil)$/))o=m[1]+' — '+(m[2]=='Qizil'?['Red','Красные']:['Blue','Синие'])[L-1];
  else{const r=R.find(r=>k.startsWith(r[0].trim()));if(r){const rest=k.slice(r[0].trim().length).trim();o=r[L]+(D[rest]?D[rest][L-1]:rest)}}}
 return o?s.replace(k,o):s}
const W=new WeakMap(),PH=new WeakMap();
window.uz=e=>{const n=e.firstChild;return n&&W.has(n)?W.get(n)[0]:e.textContent};
function node(n){if(n.nodeType==3){if(n.parentNode&&/^(STYLE|SCRIPT)$/.test(n.parentNode.nodeName))return;
  let w=W.get(n);if(!w||w[1]!==n.nodeValue)w=[n.nodeValue];const o=tr(w[0]);w[1]=o;W.set(n,w);if(o!==n.nodeValue)n.nodeValue=o}
 else if(n.nodeType==1){if(n.placeholder){let u=PH.get(n);if(!u)PH.set(n,u=n.placeholder);const o=tr(u);if(n.placeholder!==o)n.placeholder=o}n.childNodes.forEach(node)}}
new MutationObserver(ms=>ms.forEach(m=>{if(m.type=='childList')m.addedNodes.forEach(node);else node(m.target)})).observe(document.body,{subtree:true,childList:true,characterData:true});
const sec=document.querySelector('#set .cols').appendChild(document.createElement('section'));sec.innerHTML='<h3>Til</h3>';
const bs=['O‘zbekcha','English','Русский'].map((t,i)=>{const b=sec.appendChild(document.createElement('button'));b.textContent=t;b.onclick=()=>{L=i;try{localStorage.setItem('tt_til',i)}catch(e){}paint()};return b});
function paint(){document.documentElement.lang=['uz','en','ru'][L];bs.forEach((b,i)=>b.style.background=i==L?'#d9c65a':'#777');node(document.body)}
paint();
})();
