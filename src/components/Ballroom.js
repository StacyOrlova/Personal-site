import React from 'react';
import { BALLROOM_DATA } from '../data/siteData';
import Accordion from './Accordion';

export default function Ballroom() {
  return React.createElement(
    'section',
    { className: 'awards__panel awards__panel--ballroom', id: 'ballroom', 'aria-labelledby': 'ballroom-title' },
    React.createElement(
      'header',
      { className: 'awards__panel-head' },
      React.createElement('p', { className: 'awards__eyebrow' }, 'Бальные танцы · 2015–2024'),
      React.createElement('h3', { className: 'awards__panel-title', id: 'ballroom-title' }, 'Паркет, кубки и медали'),
      React.createElement('p', { className: 'awards__note' }, 'Выберите год, чтобы посмотреть результаты турниров.')
    ),
    React.createElement(Accordion, {
      id: 'ballroom-acc',
      headingLevel: 'h4',
      items: BALLROOM_DATA,
      renderContent: (group) =>
        React.createElement(
          'ul',
          { className: 'accordion__list' },
          group.items.map((award) => React.createElement('li', { key: award }, award))
        ),
    })
  );
}
