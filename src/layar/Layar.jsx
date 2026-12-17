// Memilih penggambar layar sesuai tema. Dipakai di meja operator dan di jendela LED.
import React from 'react';
import LayarTema from './LayarTema.jsx';
import CapTangan from './CapTangan.jsx';

export default function Layar({ tema, ...sisa }) {
  return tema.id === 'cap' ? <CapTangan {...sisa} /> : <LayarTema tema={tema} {...sisa} />;
}
