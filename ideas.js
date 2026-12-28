const title = document.querySelector('.prompt h3');
const description = document.querySelector('.prompt p');
const nextIdea = document.getElementById('next-idea');

const ideas = [
  [title.textContent, description.textContent],
  [
    'Покажите один инструмент',
    'Возьмите в руки вещь, которой пользуетесь каждый день в работе. Покажите крупным планом одну деталь и объясните, почему она важна для результата.'
  ],
  [
    'Что происходит после заявки?',
    'Представьте, что зритель впервые собирается к вам обратиться. Расскажите, как пройдёт первая встреча, что взять с собой и с чем он уйдёт.'
  ],
  [
    'Два варианта на выбор',
    'Поставьте рядом два продукта или назовите два формата работы. Приведите по одной ситуации, когда стоит выбрать каждый из них.'
  ],
  [
    'Совет себе в начале пути',
    'Вспомните свою первую съёмку, заказ или выступление. Что тогда далось труднее всего? Поделитесь приёмом, который помог бы вам в тот день.'
  ],
  [
    'Минута за кулисами',
    'Снимите начало работы, один промежуточный шаг и итог. Расскажите, что на втором этапе обычно остаётся за кадром и как это влияет на результат.'
  ]
];

let currentIdea = 0;
nextIdea.hidden = false;
nextIdea.addEventListener('click', () => {
  currentIdea = (currentIdea + 1) % ideas.length;
  const [heading, task] = ideas[currentIdea];
  title.textContent = heading;
  description.textContent = task;
});
