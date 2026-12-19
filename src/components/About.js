import React from 'react';
import { ABOUT_CHIPS } from '../data/siteData';

export default function About() {
  return React.createElement(
    'section',
    { className: 'section about', id: 'about' },
    React.createElement(
      'div',
      { className: 'about__grid' },
      React.createElement(
        'h2',
        { className: 'section__title', 'data-reveal': '' },
        'Танец —',
        React.createElement('br', null),
        'мой язык'
      ),
      React.createElement(
        'div',
        { 'data-reveal': '' },
        React.createElement(
          'p',
          { className: 'about__text' },
          'Я Настя, но на сцене и для своих — Stacy✨. Моя история началась на бальном паркете: раз-два-три — и музыка уже ведёт тебя по залу. А в K-pop всё может поменяться за один припев: секунду назад ты почти замираешь, а на следующем бите нужно выложиться на полную.'
        ),
        React.createElement(
          'p',
          { className: 'about__text' },
          'Больше всего я люблю тот момент, когда перестаёшь думать «куда теперь руку?» и просто наслаждаешься и погружаешься в танец. Вот ради этого на репетиции и звучит: «Давайте ещё раз с начала».'
        ),
        React.createElement(
          'dl',
          { className: 'about__chips' },
          ABOUT_CHIPS.map(({ icon, label, value }) =>
            React.createElement(
              'div',
              { className: 'about__chip', key: label },
              React.createElement(
                'dt',
                { className: 'about__chip-label' },
                React.createElement('span', { className: 'about__chip-icon', 'aria-hidden': 'true' }, icon),
                label
              ),
              React.createElement('dd', { className: 'about__chip-value' }, value)
            )
          )
        )
      )
    )
  );
}
