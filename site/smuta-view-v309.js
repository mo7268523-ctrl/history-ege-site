(() => {
  'use strict';

  const model = window.HISTORY309;
  const key = 'history-ege-smuta-reading';
  const escape = value => String(value).replace(/[&<>"']/g,
    character => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[character]);
  let mode = 'general';
  try {
    if (localStorage.getItem(key) === 'book') mode = 'book';
  } catch {
    // The controls also work when the browser blocks local storage.
  }

  const a = (url, title) => '<a href="'+escape(url)+'">'+escape(title)+'</a>';
  const external = (url, title) => '<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(title)+'</a>';

  function activate() {
    const active = location.hash.split('/')[2] === model.slug;
    const controls = document.querySelector('#smuta-reading-mode');
    controls.hidden = !active;
    if (!active) return;
    for (const button of controls.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.smutaMode === mode));
    }
    for (const panel of document.querySelectorAll('[data-smuta-layer]')) {
      panel.hidden = panel.dataset.smutaLayer !== mode;
    }
  }

  document.addEventListener('click', event => {
    const control = event.target.closest('button[data-smuta-mode]');
    if (!control) return;
    mode = control.dataset.smutaMode;
    try { localStorage.setItem(key, mode); } catch {}
    activate();
  });

  function overview() {
    const dates = model.dates.map(([year,title,url]) => '<a href="'+escape(url)+'"><b>'+escape(year)+'</b><span>'+escape(title)+'</span></a>').join('');
    const lessons = model.bookSections.map(([number,pages,title]) => '<li><b>§ '+escape(number)+'</b> · '+escape(title)+
      ' · '+external(model.book+'#page='+String(pages).split('–')[0], 'с. '+pages)+'</li>').join('');
    return '<section class="smuta-panel" data-smuta-layer="general"><h2>Хронология Смуты</h2>'+
      '<div class="smuta-dates">'+dates+'</div><h3>Карты, правители и источники</h3>'+
      '<nav class="smuta-links" aria-label="Разделы Смутного времени">'+model.links.map(([title,url])=>a(url,title)).join('')+
      '</nav><h3>Разделы пункта 2.3</h3><ol>'+
      model.quick.map(([title,url])=>'<li>'+a(url,title)+'</li>').join('')+'</ol></section>'+
      '<section class="smuta-panel" data-smuta-layer="book" hidden><h2>Материалы учебника</h2>'+
      '<p>В. Р. Мединский и А. В. Торкунов. История России. XVI–XVII века. 7 класс, второе издание, 2026. Глава II.</p><ul>'+
      lessons+'</ul><p>'+external(model.book+'#page=266','Словарь, с. 266')+'</p></section>';
  }

  function reading(learning) {
    const body = learning.paragraphs.map(p=>'<p>'+escape(p)+'</p>').join('');
    const refs = learning.externalSources.map(ref=>'<li>'+external(ref.url,ref.title)+'</li>').join('');
    return '<section class="smuta-panel" data-smuta-layer="general"><h2>Объяснение</h2>'+body+
      (refs?'<h3>Проверочные источники</h3><ul>'+refs+'</ul>':'')+'</section>'+
      '<section class="smuta-panel" data-smuta-layer="book" hidden><h2>Материал по учебнику</h2>'+
      '<p><b>'+escape(learning.chapter)+'</b> · печатные страницы '+escape(learning.textbookPages)+'</p>'+
      body+'<p>'+external(model.book+'#page='+learning.textbookPage,'Открыть учебник у нужной страницы')+'</p>'+
      '<h3>Вопрос к материалу</h3><p>'+escape(learning.question)+'</p></section>';
  }

  function sources(learning) {
    return '<aside class="source-side smuta-source-aside"><div class="source-citation"><h2>Источники</h2><b>Учебник, 7 класс</b>'+
      '<p>'+external(model.book+'#page='+learning.textbookPage,'Печатные страницы '+learning.textbookPages)+'</p>'+
      '<p>'+external(model.codifier,'Кодификатор ЕГЭ-2027, п. 2.3')+'</p>'+
      '<p>'+external(model.navigator+'#page=2','Навигатор ФИПИ-2026')+'</p></div></aside>';
  }

  function stimulus(task) {
    const sample = task.smutaStimulus;
    if (!sample) return '';
    return '<details class="official-details smuta-original"><summary>Общий источник к заданию '+escape(task.taskNumber)+'</summary>'+
      '<button data-reference-image="'+escape(sample.asset)+'" data-reference-label="Общий источник · '+escape(task.taskNumber)+'">'+
      '<img loading="lazy" src="'+escape(sample.asset)+'" width="'+sample.width+'" height="'+sample.height+'" alt="Общий источник к заданию">'+
      'Увеличить ⤢</button>'+
      external('https://drive.google.com/file/d/'+sample.drive+'/view','Открыть исходный снимок')+'</details>';
  }

  window.SMUTA_VIEW309 = {activate, overview, reading, sources, stimulus};
})();
