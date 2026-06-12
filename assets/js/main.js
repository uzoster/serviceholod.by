
document.addEventListener('DOMContentLoaded',function(){
  const burger=document.querySelector('.burger'), nav=document.querySelector('.main-nav');
  if(burger&&nav) burger.addEventListener('click',()=>nav.classList.toggle('open'));
  document.querySelectorAll('.nav-drop>a').forEach(a=>a.addEventListener('click',e=>{if(innerWidth<=850){e.preventDefault();a.parentElement.classList.toggle('open');}}));
  const modal=document.getElementById('modal');
  function openModal(){if(modal){modal.classList.add('open');modal.setAttribute('aria-hidden','false')}}
  function closeModal(){if(modal){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}}
  document.querySelectorAll('.js-open-modal').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();openModal();}));
  document.querySelectorAll('.modal-close').forEach(el=>el.addEventListener('click',closeModal));
  if(modal) modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
  document.querySelectorAll('.js-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();alert('Спасибо! Заявка отправлена.');f.reset();closeModal();}));
  document.querySelectorAll('.faq-q').forEach(q=>q.addEventListener('click',()=>q.closest('.faq-item').classList.toggle('open')));
  document.querySelectorAll('[data-readmore]').forEach(btn=>btn.addEventListener('click',()=>{let box=btn.closest('.read-more-text');box.classList.toggle('open');btn.textContent=box.classList.contains('open')?'СВЕРНУТЬ ↑':'ПОДРОБНЕЕ…'}));
  const chatOpen=document.querySelector('.chat-open'), chatPanel=document.querySelector('.chat-panel'), chatX=document.querySelector('.chat-x');
  if(chatOpen&&chatPanel) chatOpen.addEventListener('click',()=>chatPanel.classList.toggle('open'));
  if(chatX&&chatPanel) chatX.addEventListener('click',()=>chatPanel.classList.remove('open'));
  document.querySelectorAll('.chat-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const i=f.querySelector('input');if(i)i.value='';alert('Сообщение отправлено.');}));
});
