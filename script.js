'use strict';
const $=s=>document.querySelector(s), app=$('#app'), modal=$('#modal');
const icon=n=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[n]+'</svg>';
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(a,t,i='',cls='')=>'<button type="button" class="'+cls+'" data-a="'+a+'">'+(i?icon(i):'')+t+'</button>';
const jump=(a,t,cls='choice')=>btn(a,t+icon('chevron-right'),'',cls);
const demo='https://aazizgit.github.io/OpenBotsUI/',pdf='assets/OpenBonus-v9.pdf';
const variants=['Повторные продажи','Конкуренция','Расходы на рекламу'],letters=['А','Б','В'];
const opening=[
'Как вы думаете, сколько покупателей, которые придут за цветами 14 февраля, вернутся к вам за букетом к 8 Марта?',
'Если покупатель выбирает между вами и соседним магазином, как вы напоминаете ему о себе перед праздником?',
'Когда вы платите за рекламу к 14 февраля, как потом приглашаете этих же покупателей к 8 Марта без повторных затрат на рекламу?'];
const pitch=[
'Представьте, что 14 февраля покупатель получает у вас бонусы за букет. Перед 8 Марта ему приходит напоминание с балансом и предложением выбрать цветы. Как вам такой повод вернуться?',
'Покупатель сам отмечает важную дату. За несколько дней до неё ваш магазин напоминает о празднике и предлагает букет. Человек сразу видит, где заказать цветы и сколько у него бонусов. У вас такое уже работает?',
'Покупатель открывает карту в Telegram или MAX. К следующему празднику вы можете пригласить его через мессенджер без оплаты за каждое сообщение. Есть смысл посмотреть, как это выглядит?'];
const states=['Не дозвонился','Отказ','КП отправлено','Есть интерес','Повторный звонок','Демонстрация'];
const objections=[['busy','Сейчас некогда'],['has','Уже есть программа'],['price','Сколько стоит?'],['cost','Дорого'],['send','Пришлите на почту'],['no','Неинтересно']];
const save=['save','Записать результат'],stop=['no','Неинтересно'],send=['send','Пришлите КП'],meet=['meet','Обсудим в январе'];
let variant=0,stage='intro',trail=[],page=0,filter='',query='',sortDue=false;
function flow(){
 return {
 intro:['Начало разговора','Добрый день! Меня зовут [имя], «Опен Бонус». Звоню по поводу повторных заказов в вашем магазине. Удобно полминуты?', 'После приветствия дождитесь ответа. Звоните только при предварительном согласии на рекламу.', [['interest','Интересно'],['busy','Сейчас некогда'],['has','Уже есть программа'],send,['price','Сколько стоит?'],stop]],
 interest:['Выясните потребность','А как вы сейчас поддерживаете связь с теми, кто хоть раз заказывал у вас цветы?','Дайте человеку ответить. Выберите один аргумент под его ситуацию.',[['pitch','Никак / вручную'],['sms','Пишем SMS'],['has','Есть система'],['reviews','Важны отзывы'],send,stop]],
 pitch:['Предложите решение',pitch[variant],'Не перечисляйте все функции. Если пример заинтересовал, предложите показать карту.',[send,meet,['price','Цена'],['busy','Сейчас некогда'],stop]],
 sms:['Сравните затраты','Сколько у вас стоит одно SMS? При цене 9 рублей 25 копеек тысяча сообщений обходится в 9 250 рублей. За PUSH в мессенджере отдельной платы нет. Какой у вас объём рассылок?','Считайте по цене клиента. Подписка и запуск оплачиваются отдельно. Есть ограничения на скорость и объём отправки.',[send,['price','Сколько стоит?'],meet,stop]],
 reviews:['Отзывы о магазине','Покупателям можно предложить поделиться впечатлениями на Яндекс Картах или в 2ГИС. У нас есть демонстрация этого сценария. Показать?','Это прототип. Не обещайте рост рейтинга, проверку публикации или бонусы за положительные оценки.',[send,meet,stop]],
 busy:['Сейчас некогда','Понимаю, перед праздниками каждая минута на счету. Можно я отправлю одну страницу с примером для цветочного магазина и наберу вас в январе?','Не задерживайте собеседника. Отдельно уточните, разрешены ли отправка и звонок.',[send,meet,['only','Только сообщение'],stop]],
 has:['Уже есть программа','Отлично. А если постоянный покупатель давно не заказывал цветы, ваша программа сама напомнит ему о магазине?','Если всё устраивает, завершите разговор. При интересе к замене уточните кассовое ПО и условия переноса базы.',[['pitch','Не напоминает'],['sms','Только через SMS'],['reviews','Спрашивают про отзывы'],['fine','Всё устраивает'],send]],
 fine:['Всё устраивает','Понял, спасибо, что рассказали. Удачных продаж и хороших праздников!','Зафиксируйте, какая система уже используется, если клиент сам её назвал.',[save]],
 price:['Стоимость','Одна точка — 4 500 рублей в месяц за оба мессенджера. Запуск оплачивается один раз, от 19 900 рублей. Вы работаете с одной точкой или у вас сеть?','Со стандартной интеграцией запуск стоит 39 900 ₽. Совместимость проверяем заранее. Для сети откройте тарифы.',[['rates','Открыть тарифы'],['cost','Дорого'],send,meet,stop]],
 cost:['Дорого','Понимаю. Какая часть смущает больше — разовый запуск или ежемесячный платёж?','Не спорьте с оценкой. Обсуждайте только утверждённые условия.',[['start','Запуск'],['monthly','Подписка'],send,stop]],
 start:['Стоимость запуска','Если кассу пока не подключать, сотрудник сможет работать через браузер. Такой запуск стоит 19 900 рублей. Вам подошёл бы этот вариант?','Не обещайте рассрочку без согласования.',[send,meet,stop]],
 monthly:['Ежемесячный платёж','Давайте в январе посчитаем, сколько дополнительных заказов нужно вашему магазину, чтобы покрыть подписку. Возьмём ваши реальные цифры. Удобно?','Учитывайте прибыль с дополнительного заказа после переменных затрат, а не весь чек.',[meet,send,stop]],
 send:['Куда отправить КП','Конечно. Куда удобнее отправить одну страницу и ссылку на демо? Когда можно перезвонить, чтобы обсудить пример к 14 февраля?','Согласуйте канал. Отправьте вручную и только после отправки отметьте это в журнале.',[meet,['only','Только сообщение'],['msg','Открыть шаблоны'],save]],
 only:['Только сообщение','Договорились, отправлю только то, о чём вы попросили. Если появятся вопросы, мои контакты будут в сообщении. Спасибо!','Не планируйте повторный звонок без согласия.',[['msg','Открыть шаблоны'],save]],
 meet:['Назначьте встречу','Если в январе вернётесь к нашему предложению, сохраним для вас цены 2026 года. Давайте за десять минут посмотрим, как подготовиться к 14 февраля. Какой день и время вам удобны?','Уточните часовой пояс. Если условия фиксации цены не утверждены, пропустите первую фразу.',[['confirmed','Дата согласована'],['only','Свяжутся сами'],['msg','Подтвердить текстом'],save]],
 confirmed:['Подтвердите договорённость','Тогда созвонимся [дата] в [время]. Покажу карту и сценарий повторного заказа к 8 Марта. Спасибо, хороших праздников!','Запишите дату и время по местному времени менеджера. Для сообщения получите разрешение.',[['msg','Открыть шаблоны'],save]],
 no:['Завершите разговор','Понял вас. Спасибо за время, хорошего дня!','Не продолжайте презентацию. Если попросили больше не звонить, отметьте это в журнале и вашей базе.',[save]]
 }}
const key='openbonus.sales.v1:'+location.pathname.replace(/index\.html$/,'');
let data=[],storageOK=true;
try{data=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(data))throw Error()}catch{data=[];storageOK=false}
function note(msg){$('#toast').textContent=msg;clearTimeout(note.t);note.t=setTimeout(()=>$('#toast').textContent='',3200)}
function render(){
 $('#nav').innerHTML=['Сценарий','Журнал','Статистика'].map((t,i)=>btn('page'+i,t,['phone','book-open','chart-no-axes-column'][i],page===i?'on':'')).join('');
 $('.help').innerHTML=icon('circle-help');
 $('#foot').innerHTML=icon('hard-drive')+(storageOK?'Журнал сохраняется только в этом браузере. Для резервной копии скачайте CSV.':'Нет доступа к хранилищу. До закрытия вкладки скачайте CSV.');
 if(page===1)return journal();if(page===2)return stats();
 const [title,speech,hint,choices]=flow()[stage];
 const tabs=variants.map((t,i)=>btn('v'+i,'<i>'+letters[i]+'</i>'+t,'',variant===i?'on':'')).join('');
 const resource=(t,i,a,href)=>{const inner=icon(i)+'<span>'+t+'</span>'+icon(href?'arrow-up-right':'chevron-right');return href?'<a class="quick" href="'+href+'" target="_blank" rel="noopener">'+inner+'</a>':btn(a,inner,'','quick')};
 app.innerHTML=`<section class="hero"><h1>Цветочные магазины</h1><p>${icon('target')}Цель звонка — договориться о разговоре в январе</p></section>
 <div class="grid"><section class="panel" id="talk"><div class="line"><h2>${icon('messages-square')}${title}</h2>${stage==='intro'?'<a class="link" target="_blank" href="assets/Script.pdf">'+icon('file-text')+'Шпаргалка</a>':btn('back','Назад','arrow-left','link')}</div>
 ${stage==='intro'?'<div class="tabs">'+tabs+'</div>':'<p class="muted" style="margin:10px 0 15px">Вариант '+letters[variant]+' · '+variants[variant]+'</p>'}
 <div class="say"><div class="kicker">${icon('audio-lines')}Реплика менеджера</div><p>${speech}</p>${stage==='intro'?'<p>'+opening[variant]+'</p>':''}</div>
 <div class="tip">${icon('lightbulb')}${hint}</div><h3>${['no','fine','confirmed','only'].includes(stage)?'Следующий шаг':'Ответ клиента'}</h3>
 <div class="choices">${choices.map(([a,t])=>jump(a,t)).join('')}</div>
 <div class="pager">${btn('reset','Новый звонок','phone-call','link')}${btn('save','Записать результат','check','primary')}</div></section>
 <aside class="stack"><div class="panel"><h2>${icon('zap')}Быстрый доступ</h2>${resource('Тарифы и условия','wallet','rates')}${resource('Преимущества','sparkles','benefits')}${resource('Открыть КП · PDF','file-text','',pdf)}${resource('Демоверсия','smartphone','',demo)}${resource('Шаблоны сообщений','copy','msg')}</div>
 <div class="panel"><h2>${icon('message-circle-question')}Возражения</h2>${objections.map(([a,t])=>jump(a,t,'pick')).join('')}</div></aside></div>`;
}
function show(title,html){
 modal.innerHTML='<div class="line"><h2 id="modalName">'+title+'</h2>'+btn('close',icon('x'),'','x')+'</div>'+html;
 modal.querySelector('.x').ariaLabel='Закрыть';if(!modal.open)modal.showModal();modal.scrollTop=0;
}

function templates(){
 const url=location.protocol.startsWith('http')?new URL(pdf,location.href).href:'';
 const links=(url?'КП на одной странице: '+url:'КП на одной странице — во вложении.')+'\nДемоверсия: '+demo;
 const list=[
 'Добрый день! Это [имя], «Опен Бонус». Как договорились, отправляю пример для цветочного магазина. Покупатель получает бонусы 14 февраля, а перед 8 Марта вы напоминаете о них и приглашаете за следующим букетом.\n\n'+links,
 'Добрый день! Это [имя], «Опен Бонус». Оставлю здесь короткое предложение о повторных заказах к 8 Марта. Посмотрите, когда будет удобно.\n\n'+links,
 'Добрый день! Подтверждаю наш звонок [дата] в [время, часовой пояс]. За 10 минут покажу, как покупатель получает карту в мессенджере и как пригласить его за следующим букетом. [Имя], «Опен Бонус».',
 'Добрый день! Это [имя], «Опен Бонус». В декабре мы договорились обсудить повторные заказы к 8 Марта. Удобно сегодня в [время] посмотреть демоверсию?\n'+demo,
 'Добрый день! Это [имя], «Опен Бонус». В декабре вы предложили вернуться к разговору в январе. Удобно сейчас? Хочу показать, как пригласить покупателей к 8 Марта после покупки 14 февраля.'];
 show('Шаблоны сообщений','<select id="kind" aria-label="Выберите шаблон">'+['После разговора','Если клиент занят','Подтверждение встречи','Напоминание в январе','Январский звонок'].map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select><label>Текст для редактирования<textarea id="message" rows="9"></textarea></label><p class="muted">Замените текст в скобках. Отправка вручную по согласованному каналу.'+(url?'':' Прикрепите PDF из папки assets.')+'</p>'+btn('copy','Скопировать текст','copy','primary wide'));
 $('#kind').onchange=()=>$('#message').value=list[$('#kind').value];$('#kind').value=stage==='confirmed'?'2':stage==='busy'?'1':'0';$('#kind').onchange()
}
function options(arr,val){return arr.map((t,i)=>'<option value="'+i+'" '+(String(i)===String(val)?'selected':'')+'>'+t+'</option>').join('')}
function dateLabel(s){return s?new Date(s).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'}):''}
function form(id,repeat=false){
 const r=data.find(e=>e.id===id)||{},edit=r.id&&!repeat;
 const initial=edit?r.state:repeat?'':stage==='no'?1:stage==='confirmed'?4:'';
 show(edit?'Изменить запись':'Результат звонка',`<form id="log"><label>Магазин или номер в вашей базе<input name="store" maxlength="120" placeholder="Например, Салон № 12" value="${esc(r.store)}" required pattern=".*\\S.*"></label>
 <div class="two"><label>Вариант начала<select name="v">${options(variants.map((x,i)=>letters[i]+' · '+x),r.v??variant)}</select></label>
 <label>Итог<select name="state" required><option value="">Выберите итог</option>${options(states,initial)}</select></label></div>
 <label id="when">Следующий контакт · ваше местное время<input type="datetime-local" name="next" value="${edit?esc(r.next):''}"></label>
 <label><input style="width:auto;display:inline;margin-right:8px" name="sent" type="checkbox" ${edit&&r.sent?'checked':''}>КП отправлено</label>
 <label><input style="width:auto;display:inline;margin-right:8px" name="dnc" type="checkbox" ${edit&&r.dnc?'checked':''}>Попросили больше не звонить</label>
 <label>Комментарий<textarea name="note" rows="2" maxlength="1500" placeholder="Что заинтересовало, что обсудить">${edit?esc(r.note):''}</textarea></label>
 <p class="muted">Не вносите персональные данные. Запись видна только в этом браузере.</p>
 <div class="actions">${edit?btn('del:'+id,'Удалить','trash-2','outline'):''}<button class="primary">Сохранить</button></div></form>`);
 const f=$('#log'),el=f.elements;
 function sync(){
  const s=el.state.value;
  $('#when').hidden=!(el.next.required=s==='4'||s==='5');
  if(s==='2')el.sent.checked=true;
  el.sent.disabled=s==='2';
  if(el.dnc.checked)el.state.value='1';
 }
 el.dnc.onchange=()=>{if(el.dnc.checked)el.state.value='1';sync()};
 el.state.onchange=()=>{if(el.state.value!=='1')el.dnc.checked=false;sync()};sync();
 f.onsubmit=e=>{
  e.preventDefault();
  const item={id:edit?id:Date.now()+'',created:edit?r.created:new Date().toISOString(),store:el.store.value.trim(),v:+el.v.value,state:+el.state.value,next:el.next.required?el.next.value:'',sent:el.sent.checked,dnc:el.dnc.checked,note:el.note.value.trim(),done:edit&&r.next===el.next.value?!!r.done:false};
  if(!item.store)return;
  persist(edit?data.map(x=>x.id===id?item:x):[item,...data.map(x=>repeat&&x.id===id?{...x,done:true}:x)]);
  modal.close();stage='intro';trail=[];render();note(storageOK?'Запись сохранена':'Скачайте CSV до закрытия страницы');if(!page)window.scrollTo(0,0);
 }
}
function persist(list){data=list;try{localStorage.setItem(key,JSON.stringify(data));storageOK=true}catch{storageOK=false}}
const exportBtn=()=>btn('export','Скачать CSV','download','outline');
function journal(){
 app.innerHTML='<div class="line"><h1>Журнал звонков</h1>'+exportBtn()+'</div><div class="tools"><input type="search" id="query" placeholder="Найти магазин" aria-label="Поиск" value="'+esc(query)+'"><select id="filter" aria-label="Итог"><option value="">Все итоги</option>'+options(states,filter)+'</select>'+btn('due',sortDue?'Показать все':'Запланированные','calendar','outline')+btn('save','Добавить запись','plus','primary')+'</div><div class="panel" id="list"></div>';
 $('#filter').onchange=e=>{filter=e.target.value;records()};$('#query').oninput=e=>{query=e.target.value;records()};records();
}
function records(){
 let list=data.filter(r=>(filter===''||+filter===r.state)&&r.store.toLowerCase().includes(query.trim().toLowerCase()));
 if(sortDue)list=list.filter(x=>x.next&&!x.done).sort((a,b)=>a.next.localeCompare(b.next));
 $('#list').innerHTML='<div class="line"><h2>'+(sortDue?'Предстоящие контакты':'Звонки')+' · '+list.length+'</h2></div>'+list.map(r=>`<div class="record"><div><b>${esc(r.store)}</b><br><small>${dateLabel(r.created)} · Вариант ${letters[r.v]}${r.sent?' · КП отправлено':''}</small><p>${esc(r.note)}</p>
 ${r.next?'<small class="'+(!r.done&&new Date(r.next)<new Date()?'warn':'')+'">'+(r.done?'Отработано':'Следующий контакт')+' · '+dateLabel(r.next)+'</small>':''}</div>
 <span class="status">${r.dnc?'Не звонить':states[r.state]}</span>${r.next&&!r.done?btn('repeat:'+r.id,'Итог встречи','phone-call','link'):''}${btn('edit:'+r.id,'Изменить','pencil','link')}</div>`).join('')+(list.length?'':'<p class="empty">'+(data.length?'Подходящих записей нет':'Здесь появятся сохранённые результаты звонков.')+'</p>');
}
function pct(n,t){return t?(100*n/t).toLocaleString('ru-RU',{maximumFractionDigits:1})+'%':'—'}
function stats(){
 const n=data.length,sent=a=>a.filter(r=>r.sent).length,met=a=>a.filter(r=>r.state>=4).length;
 app.innerHTML='<div class="line"><h1>Статистика</h1>'+exportBtn()+'</div><div class="metrics">'+[['Всего звонков',n],['Дозвонились',data.filter(x=>x.state!==0).length],['Отправили КП',sent(data)],['Договорились о контакте',met(data)]].map(([t,v])=>'<div class="panel"><div class="muted">'+t+'</div><b>'+v+'</b></div>').join('')+'</div><div class="grid"><section class="panel"><h2>Эффективность начала разговора</h2><div class="table"><table><tr><th>Вариант</th><th>Звонки</th><th>КП</th><th>Контакт</th><th>Из них демо</th></tr>'+[0,1,2,-1].map(i=>{
 const a=data.filter(r=>i<0||r.v===i),t=a.length;
 return '<tr><td>'+(i<0?'Всего':letters[i]+' · '+variants[i])+'</td><td>'+t+'</td><td>'+sent(a)+' · '+pct(sent(a),t)+'</td><td>'+met(a)+' · '+pct(met(a),t)+'</td><td>'+a.filter(r=>r.state===5).length+'</td></tr>'}).join('')+'</table></div><p class="muted" style="margin-top:16px">Проценты считаются от всех звонков варианта. Контакт — назначенный звонок или демонстрация. Отправка КП учитывается отдельно. Повторные звонки входят в общий итог.</p></section><section class="panel"><h2>Итоги звонков</h2><br>'+states.map((s,i)=>{const count=data.filter(x=>x.state===i).length;return '<div class="line">'+s+'<b>'+count+'</b></div><div class="meter"><div style="width:'+100*count/(n||1)+'%"></div></div>'}).join('')+'</section></div>';
}
function csv(){
 if(!data.length)return note('Сначала сохраните хотя бы один звонок');
 const rows=[['Звонок','Магазин','Сценарий','Итог','КП отправлено','Следующий контакт','Отработано','Не звонить','Комментарий'],...data.map(r=>[dateLabel(r.created),r.store,letters[r.v]+' · '+variants[r.v],states[r.state],r.sent?'Да':'Нет',dateLabel(r.next),r.done?'Да':'',r.dnc?'Да':'',r.note])];
 const q=s=>'"'+String(s).replace(/^(?=\s*[=+@-])/,"'").replaceAll('"','""')+'"';
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF',rows.map(row=>row.map(q).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='OpenBonus-'+new Date().toISOString().slice(0,10)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-a]');if(!b)return;
 const [a,id]=b.dataset.a.split(':');$('#toast').textContent='';
 if(a==='close')return modal.close();
 if(a==='help')return show('Как пользоваться',`<p>Для декабрьской кампании 2026 года. Работайте с теми, кто заранее согласился получать рекламу по соответствующему каналу. Само наличие номера ЛПР такого согласия не даёт.</p><ol><li>Выберите начало А, Б или В. Подставьте имя. После приветствия сделайте паузу.</li><li>Нажимайте на ответы клиента. «Назад» возвращает на шаг, «Новый звонок» сбрасывает разговор без сохранения.</li><li>При согласии отправьте КП вручную. В «Шаблонах» есть текст и ссылки.</li><li>Запишите итог. В журнале откройте «Запланированные», чтобы увидеть ближайшие контакты. Уведомления не отправляются.</li></ol><p>Кнопка «Итог встречи» добавляет запись и помечает исходную встречу отработанной. Экспортируйте журнал перед очисткой браузера. Общей базы нет.</p>`);
 if(a==='benefits')return show('Преимущества',`<h3>Вернуть покупателя</h3><p>Бонусы за букет к 14 февраля дают повод вернуться к 8 Марта. Можно напоминать о важных датах и сгорании бонусов.</p><h3>Сэкономить на сообщениях</h3><p>1 000 SMS по 9,25 ₽ стоят 9 250 ₽. У PUSH нет отдельной платы за сообщение. Учитывайте доступную аудиторию и ограничения рассылок.</p><h3>Упростить регистрацию</h3><p>Клиент сам передаёт телефон, вводит имя и дату рождения. Карта, баланс и история доступны в Telegram и MAX. Единая панель управления.</p><h3>Собрать обратную связь</h3><p>В демо откройте «Ещё» → «Оставить отзыв». Это тестовая форма.</p><p class="notice">Не гарантируйте прохождение проверок, рост рейтинга или продаж. До отправки КП уточните статус согласий, автоматических PUSH и отзывов.</p>`);
 if(a==='rates')return show('Тарифы и условия',`<table><tr><th>Точек</th><th>За точку в месяц</th></tr>${[['1','4 500 ₽'],['3','3 500 ₽'],['5','3 000 ₽'],['10','2 300 ₽'],['15–17','2 000 ₽'],['18+','Индивидуально']].map(([t,v])=>'<tr><td>'+t+'</td><td>'+v+'</td></tr>').join('')}</table><p>Ориентиры для сети. Промежуточные тарифы уточните у руководителя. Скидка до 55%.</p><h3>Разовый запуск</h3><p>Без интеграции — 19 900 ₽, работа через браузер. Стандартная интеграция — 39 900 ₽ после проверки совместимости.</p><p>Для откликнувшихся в январе 2027 года — цены 2026 года при подтверждении условий руководителем.</p>`);
 if(a==='msg')return templates();
 if(a==='copy'){const m=$('#message');try{await navigator.clipboard.writeText(m.value);b.textContent='Скопировано'}catch{m.select();b.textContent=document.execCommand('copy')?'Скопировано':'Выделено — скопируйте вручную'}return}
 if(a==='save'||a==='edit'||a==='repeat')return form(id,a==='repeat');
 if(a==='del'){if(confirm('Удалить эту запись из журнала?')){persist(data.filter(r=>r.id!==id));modal.close();render()}return}
 if(a==='export')return csv();
 if(a==='due'){sortDue=!sortDue;filter='';query='';return journal()}
 if(a.startsWith('page')){page=+a.slice(4);render();window.scrollTo(0,0);return}
 if(/^v[012]$/.test(a)){variant=+a[1];return render()}
 if(a==='reset'){stage='intro';trail=[]}
 else if(a==='back')stage=trail.pop()||'intro';
 else if(flow()[a]&&a!==stage){trail.push(stage);stage=a}
 render();if(innerWidth<=800||scrollY>250)$('#talk').scrollIntoView();
});
window.addEventListener('storage',e=>{if(e.key===key){data=JSON.parse(e.newValue||'[]');if(page)render()}});
render();
