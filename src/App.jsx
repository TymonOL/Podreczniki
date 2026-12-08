import { useState } from 'react'
import './App.css'
import { podreczniki } from './dane.js'
import Naglowek from './components/naglowek.jsx'
import KartaOgloszenia from './components/KartaOgloszenia.jsx'
import Formularz from './components/Formularz.jsx'

function App() {
  const [listaPodrecznikow, setListaPodrecznikow] = useState(podreczniki);

  function dodajPodrecznik(nowyPodrecznik) {
    const nowy = {
      ...nowyPodrecznik,
      id: Date.now()
    };

    setListaPodrecznikow([
      ...listaPodrecznikow,
      nowy
    ]);

    console.log(nowy);
  }

  function usunPodrecznik(id) {
    setListaPodrecznikow(
      listaPodrecznikow.filter((podrecznik) => podrecznik.id !== id)
    );
  }

  return (
    <>
      <Naglowek />
      <div className="container mt-4">
        <Formularz onDodaj={dodajPodrecznik} />
        <div className="row g-4">
          {listaPodrecznikow.map((podrecznik) => (
            <div key={podrecznik.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100">
                <div className="card-body">
                  <h3 className="card-title">{podrecznik.nazwa}</h3>
                  <p className="card-text">{podrecznik.przedmiot}</p>
                  <p className="card-text">Klasa: {podrecznik.klasa}</p>
                  <p className="card-text">Cena: {podrecznik.cena} zł</p>
                  <p className="card-text">Stan: {podrecznik.stan}</p>
                  <span className="badge bg-secondary ms-2">Sprzedany: {podrecznik.sprzedany ? 'Tak' : 'Nie'}</span>
                  <button className="btn btn-danger mt-3" onClick={() => usunPodrecznik(podrecznik.id)}>Usuń</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


    </>
  )
}

export default App;
