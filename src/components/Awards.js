import React from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Ballroom from './Ballroom';
import Festivals from './Festivals';

export default function Awards() {
  function refreshAfterAccordion(event) {
    if (
      event.propertyName === 'grid-template-rows' &&
      event.target.classList.contains('accordion__body')
    ) {
      ScrollTrigger.refresh();
    }
  }

  return React.createElement(
    'section',
    { className: 'section awards', id: 'awards', 'aria-labelledby': 'awards-title' },
    React.createElement(
      'header',
      { className: 'awards__intro' },
      React.createElement('p', { className: 'section__label' }, 'Турниры и фестивали'),
      React.createElement('h2', { className: 'section__title', id: 'awards-title' }, 'Танцевальные награды'),
      React.createElement('p', { className: 'awards__description' }, 'От первых медалей на паркете до призовых мест на K-pop фестивалях.')
    ),
    React.createElement(
      'div',
      { className: 'awards__grid', onTransitionEnd: refreshAfterAccordion },
      React.createElement(Ballroom, null),
      React.createElement(Festivals, null)
    )
  );
}
