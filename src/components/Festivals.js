import React from 'react';
import Accordion from './Accordion';
import { FESTIVALS_DATA } from '../data/siteData';

function FestivalItem({ name, meta }) {
  const [eventName, season] = name.split(' · ');
  const details = meta.split(' · ');
  const result = details.pop();
  const hasMedal = /^(🥇|🥈|🥉)/.test(result);

  return React.createElement(
    'li',
    { className: 'festival' },
    React.createElement(
      'div',
      { className: 'festival__event' },
      React.createElement('span', { className: 'festival__name' }, eventName),
      React.createElement('span', { className: 'festival__season' }, season)
    ),
    React.createElement('span', { className: 'festival__meta' }, details.join(' · ')),
    React.createElement('span', { className: `festival__result${hasMedal ? ' festival__result--medal' : ''}` }, result)
  );
}

export default function Festivals() {
  const prizeEntries = FESTIVALS_DATA.filter(({ meta }) => /🥇|🥈|🥉/.test(meta));
  const performanceEntries = FESTIVALS_DATA.filter(({ meta }) => !/🥇|🥈|🥉/.test(meta));

  return React.createElement(
    'section',
    { className: 'awards__panel awards__panel--kpop', id: 'festivals', 'aria-labelledby': 'festivals-title' },
    React.createElement(
      'header',
      { className: 'awards__panel-head' },
      React.createElement('p', { className: 'awards__eyebrow' }, 'K-pop фестивали · 2024–2026'),
      React.createElement('h3', { className: 'awards__panel-title', id: 'festivals-title' }, 'Награды K-pop'),
      React.createElement('p', { className: 'awards__note' }, 'Призовые места по версии жюри и выступления с командами.')
    ),
    React.createElement(
      'ul',
      { className: 'festivals__list festivals__list--prizes' },
      prizeEntries.map((entry) => React.createElement(FestivalItem, { key: `${entry.name}-${entry.meta}`, ...entry }))
    ),
    performanceEntries.length > 0 && React.createElement(Accordion, {
      id: 'festivals-performances-acc',
      headingLevel: 'h4',
      items: [{ id: 'kpop-performances', title: 'Показать выступления без призовых мест' }],
      renderContent: () =>
        React.createElement(
          'ul',
          { className: 'festivals__list festivals__list--performances' },
          performanceEntries.map((entry) => React.createElement(FestivalItem, { key: `${entry.name}-${entry.meta}`, ...entry }))
        ),
    })
  );
}
