import React, { useState } from 'react';

const BOOKING_ENDPOINT = process.env.REACT_APP_BOOKING_ENDPOINT;

export default function Booking() {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'sending' || status === 'sent') return;
    if (!BOOKING_ENDPOINT) {
      setStatus('unconfigured');
      return;
    }
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(BOOKING_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error('Booking request failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return React.createElement(
    'section',
    { className: 'section booking', id: 'booking', 'aria-labelledby': 'booking-title' },
    React.createElement(
      'div',
      { className: 'booking__intro' },
      React.createElement('p', { className: 'section__label' }, 'Первое занятие'),
      React.createElement(
        'h2',
        { className: 'section__title', id: 'booking-title' },
        'Хочешь ',
        React.createElement('span', { className: 'grad' }, 'потанцевать вместе?')
      ),
      React.createElement('p', { className: 'booking__text' }, 'Если тебе по душе K-pop или бальные танцы, оставь заявку. Я свяжусь с тобой, чтобы обсудить занятие и подобрать удобное время.')
    ),
    React.createElement(
      'form',
      { className: 'booking__form', onSubmit: handleSubmit },
      React.createElement('h3', null, 'Оставить заявку'),
      React.createElement('label', null, 'Твоё имя', React.createElement('input', { name: 'name', autoComplete: 'name', placeholder: 'Например, Анна', required: true })),
      React.createElement('label', null, 'Как с тобой связаться?', React.createElement('input', { name: 'contact', placeholder: 'Telegram или телефон', required: true })),
      React.createElement(
        'label',
        null,
        'Направление',
        React.createElement(
          'select',
          { className: 'booking__direction', name: 'direction', defaultValue: '', required: true },
          React.createElement('option', { value: '', disabled: true, hidden: true }, 'Выбери направление'),
          React.createElement('option', null, 'K-pop'),
          React.createElement('option', null, 'Бальные танцы'),
          React.createElement('option', { value: 'Пока не могу выбрать / не определилась, не определился' }, 'Не определилась / не определился')
        )
      ),
      React.createElement(
        'label',
        null,
        'Комментарий',
        React.createElement('small', null, 'необязательно'),
        React.createElement('textarea', { name: 'message', rows: 3, placeholder: 'Например, когда тебе удобно заниматься' })
      ),
      React.createElement('button', { className: 'btn', type: 'submit', disabled: status === 'sending' || status === 'sent' }, status === 'sending' ? 'Отправляем…' : 'Отправить заявку →'),
      status === 'sent' && React.createElement('p', { role: 'status' }, 'Заявка отправлена! Я свяжусь с тобой по указанному контакту.'),
      status === 'error' && React.createElement('p', { role: 'alert' }, 'Не удалось отправить заявку. Попробуй ещё раз.'),
      status === 'unconfigured' && React.createElement('p', { role: 'status' }, 'Онлайн-запись пока не подключена. Напиши мне в соцсетях.')
    )
  );
}
