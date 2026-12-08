import { useState } from "react";


function Formularz({ onDodaj }) {


    const [formularz, setFormularz] = useState({
        nazwa: "",
        przedmiot: "Matematyka",
        klasa: "",
        cena: "",
        stan: "nowy",
        sprzedany: false
    });

    function obsluzSubmit(e) {
        e.preventDefault();
        onDodaj(formularz);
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
            </form>
        </div>
    )
}

export default Formularz;