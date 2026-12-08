import { useState } from "react";


function Formularz({ onDodaj }) {

    const [blad, setBlad] = useState("");


    const [formularz, setFormularz] = useState({
        nazwa: "",
        przedmiot: "Matematyka",
        klasa: "",
        cena: "",
        stan: "nowy",
        sprzedany: false
    });

    function obsluzSubmit(e) {
        setBlad(""); // czyści komunikat o błędzie przed walidacją
        e.preventDefault(); // blokuje domyślne zachowanie formularza (przeładowanie strony)

        if (formularz.nazwa.trim() === "") { // sprawdza, czy pole nazwa jest puste lub zawiera tylko spacje
            setBlad("Podaj nazwę podręcznika");
            return;
        }

        const klasa = Number(formularz.klasa); // konwertuje wartość pola klasa na liczbę
        const cena = Number(formularz.cena); // konwertuje wartość pola cena na liczbę

        if (!Number.isInteger(klasa) || klasa < 1 || klasa > 8) { // sprawdza, czy klasa jest liczbą całkowitą z zakresu 1-8
            setBlad("Podaj klasę (1-8)");
            return;
        }

        if (!Number.isFinite(cena) || cena < 1 || cena > 10000) // sprawdza, czy cena jest liczbą dodatnią z zakresu 1-1000
        {
            setBlad("Podaj poprawną cenę (1-10000)");
            return;
        }

        onDodaj(formularz); // wysyła dane do komponentu (App.jsx)


        setFormularz({ // czyści formularz po wysłaniu danych i przywraca wartości domyślne
            nazwa: "",
            przedmiot: "Matematyka",
            klasa: "",
            cena: "",
            stan: "nowy",
            sprzedany: false
        });

        setBlad(""); // czyści komunikat o błędzie po wysłaniu danych

    }

    return (
        <div className="card p-3 mb-4">
            <form onSubmit={obsluzSubmit}>
                <h2>Dodaj Podręcznik</h2>
                <div className="mb-3">
                    <label htmlFor="nazwa" className="form-label">Tytuł podręcznika</label>
                    <input
                        type="text"
                        className="form-control"
                        id="nazwa"
                        value={formularz.nazwa}
                        onChange={(e) => setFormularz({
                            ...formularz,
                            nazwa: e.target.value
                        })}

                    />

                </div>

                <div className="mb-3">
                    <label htmlFor="przedmiot" className="form-label">Przedmiot</label>
                    <select id="przedmiot" className="form-select"
                        value={formularz.przedmiot}
                        onChange={(e) => setFormularz({
                            ...formularz,
                            przedmiot: e.target.value
                        })}
                    >
                        <option value="Matematyka">Matematyka</option>
                        <option value="Fizyka">Fizyka</option>
                        <option value="Chemia">Chemia</option>
                        <option value="Biologia">Biologia</option>
                        <option value="Geografia">Geografia</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="stan" className="form-label">Stan</label>
                    <select id="stan" className="form-select"
                        value={formularz.stan}
                        onChange={(e) => setFormularz({
                            ...formularz,
                            stan: e.target.value
                        })}
                    >
                        <option value="nowy">Nowy</option>
                        <option value="używany">Używany</option>
                    </select>
                </div>

                <div className="mb-3">
                    <label htmlFor="klasa" className="form-label">Klasa</label>
                    <input type="number" className="form-control" id="klasa"
                        value={formularz.klasa}
                        onChange={(e) => setFormularz({
                            ...formularz,
                            klasa: e.target.value
                        })}
                    />

                </div>

                <div className="mb-3">
                    <label htmlFor="cena" className="form-label">Cena</label>
                    <input type="number" className="form-control" id="cena"
                        value={formularz.cena}
                        onChange={(e) => setFormularz({
                            ...formularz,
                            cena: e.target.value
                        })}
                    />
                </div>

                <div className="form-check mb-3">
                    <label htmlFor="sprzedany" className="form-label">Sprzedany</label>
                    <input type="checkbox" className="form-check-input" id="sprzedany"
                        checked={formularz.sprzedany}
                        onChange={(e) => setFormularz({
                            ...formularz,
                            sprzedany: e.target.checked
                        })}

                    />

                </div>
                <button type="submit" className="btn btn-primary">
                    Dodaj
                </button>
                {blad && (
                    <div className="alert alert-danger mt-3">
                        {blad}
                    </div>)}
            </form>
        </div>
    )
}

export default Formularz;