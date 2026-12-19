import React, { useState } from 'react';

export default function Accordion({ id, items, renderContent, headingLevel = 'h3' }) {
  const [openId, setOpenId] = useState(
    () => items.find((item) => item.defaultOpen)?.id ?? null
  );

  return React.createElement(
    'div',
    { className: 'accordion', id },
    items.map((item) => {
      const isOpen = openId === item.id;
      const Heading = headingLevel;

      return React.createElement(
        'div',
        { key: item.id, className: `accordion__item${isOpen ? ' is-open' : ''}` },
        React.createElement(
          Heading,
          { className: 'accordion__heading' },
          React.createElement(
            'button',
            {
              className: 'accordion__head',
              type: 'button',
              'aria-expanded': isOpen,
              'aria-controls': item.id,
              onClick: () => setOpenId((prev) => (prev === item.id ? null : item.id)),
            },
            React.createElement('span', { className: 'accordion__title' }, item.title || item.question),
            React.createElement('span', { className: 'accordion__icon', 'aria-hidden': 'true' })
          )
        ),
        React.createElement(
          'div',
          { className: 'accordion__body', id: item.id, 'aria-hidden': !isOpen },
          React.createElement('div', { className: 'accordion__inner' }, renderContent(item))
        )
      );
    })
  );
}
