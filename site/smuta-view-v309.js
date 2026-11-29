(() => {
  'use strict';

  const escape = value => String(value).replace(/[&<>"']/g,
    character => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[character]);
  const external = (url, title) => '<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(title)+'</a>';

  function stimulus(task) {
    const sample = task.smutaStimulus;
    if (!sample) return '';
    return '<details class="official-details smuta-original"><summary>Общий источник к заданию '+escape(task.taskNumber)+'</summary>'+
      '<button data-reference-image="'+escape(sample.asset)+'" data-reference-label="Общий источник · '+escape(task.taskNumber)+'">'+
      '<img loading="lazy" src="'+escape(sample.asset)+'" width="'+sample.width+'" height="'+sample.height+'" alt="Общий источник к заданию">'+
      'Увеличить ⤢</button>'+
      external('https://drive.google.com/file/d/'+sample.drive+'/view','Открыть исходный снимок')+'</details>';
  }

  window.SMUTA_VIEW309 = {stimulus};
})();
