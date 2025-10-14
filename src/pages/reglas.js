import React from 'react';

export default function PaginaReglas({
  title = 'Reglas',
  rules = [
    'Respeta a los demas participantes.',
    'No compartas información personal.',
    'Divertite flaco.',
    'No hagas trampa flakito.',
  ],
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 text-gray-800">
      <h1 className="text-2xl font-bold mb-6">{title}</h1>
      <ul className="text-left list-decimal list-inside space-y-2 max-w-xl">
        {rules.map((regla, index) => (
          <li key={index}>{regla}</li>
        ))}
      </ul>
    </div>
  );
}

