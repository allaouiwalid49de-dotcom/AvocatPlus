import { useState } from "react";
import "../styles/Dossiers.css";

export default function Dossiers() {
  const avocats = [ 
    { 
      id: 1, 
      name: "Ahmed El Fassi" 

    }, 
    { 
      id: 2, 
      name: "Salma Benjelloun" 

    }, 
    { 
      id: 3, 
      name: "Youssef Amrani" 

    }, 
    { 
      id: 4, 
      name: "Imane Zohairi" 

    }, 
    { 
      id: 5, 
      name: "Karim Benali" 

    }, 
    { 
      id: 6, 
      name: "Hajar El Idrissi" 

    }, 
    { 
      id: 7, 
      name: "Rachid Lahlou" 

    }, 
  
    { 
      id: 10, 
      name: "Amine Rahmani" 

    }, 
    { 
      id: 11, 
      name: "Maria Ouali" 

    }, 
    { 
      id: 12, 
      name: "Karim Skalli" 

    }, 


  ];
  const villes = [
  { id: 1, name: "Casablanca" },
  { id: 2, name: "Rabat" },
  { id: 3, name: "Fès" },
  { id: 4, name: "Marrakech" },
  { id: 5, name: "Tanger" },
  { id: 6, name: "Agadir" },
  { id: 7, name: "Meknès" },
  { id: 8, name: "Oujda" },
  { id: 9, name: "Kénitra" },
  { id: 10, name: "Tétouan" },
  { id: 11, name: "Safi" },
  { id: 12, name: "El Jadida" },
  { id: 13, name: "Béni Mellal" },
  { id: 14, name: "Berkane" },
  { id: 15, name: "Safrou" },
  { id: 16, name: "Berrechid" },
  { id: 17, name: "Nador" },
  { id: 18, name: "Al Hoceima" },
  { id: 19, name: "Laâyoune" },
  { id: 20, name: "Dakhla" },
];


  const [dossiers, setDossiers] = useState([
    { 
      id: 1, 
      dossier: "1", 
      client: "Marwa SABRI", 
      avocat: "Ahmed El Fassi", 
      DatePlainte: "2025-12-10",
      Honoraires: "5000",
      ville: "Rabat",

    },
    { 
      id: 2, 
      dossier: "2", 
      client: "Mohammed DEHMANE", 
      avocat: "Salma Benjelloun", 
      DatePlainte: "2026-01-31",
      Honoraires: "7000",
      ville: "Tanger"

    },
  ]);
  const clients = [
      { id: 1, name: "Ali Benali", email: "ali@cabinet.ma", phone: "0612345678", city: "Casablanca" },
      { id: 2, name: "Sara El Idrissi", email: "sara@cabinet.ma", phone: "0623456789", city: "Rabat" },
      { id: 3, name: "Youssef Amrani", email: "youssef@cabinet.ma", phone: "0634567890", city: "Marrakech" },
      { id: 4, name: "Imane Zohairi", email: "imane@cabinet.ma", phone: "0645678901", city: "Fès" }
  ];
  const [form, setForm] = useState({
    dossier: "",
    client: "",
    avocat: "",
    DatePlainte: "",
    Honoraires: "",
    ville: ""
  });



  const [filter, setFilter] = useState("");

  function AjouterDossier() {
    if (!form.dossier || !form.client || !form.avocat || !form.DatePlainte) return;

    setDossiers([...dossiers, { id: Date.now(), ...form }]);
    setForm(
      { 
      dossier: "", 
      client: "", 
      avocat: "", 
      DatePlainte: "",
      Honoraires: "",
      ville: ""
    }
    );
  }

  function SupprimerDossier(id) {
    setDossiers(dossiers.filter((d) => d.id !== id));
  }

  const filteredDossiers = dossiers.filter((d) =>
    d.avocat.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="d1">
      <h2 className="hh2">Dossiers</h2>
      <input 
        placeholder="Filtrer par avocat"
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        />

      <hr />

      <input
        placeholder="N° dossier"
        type="number"
        value={form.dossier}
        onChange={(e) => setForm({ ...form, dossier: e.target.value })}
      />

      <select
      value={form.client}
      onChange={(e) => setForm({ ...form, client: e.target.value})}
      >
        <option value="">Client</option>
        {clients.map((c) => (
          <option key={c.id} value={c.name}>{c.name}</option>)
        )}
      </select>

      <select
        value={form.avocat}
        onChange={(e) => setForm({ ...form, avocat: e.target.value })}
      >
        <option value="">Choisir avocat</option>
        {avocats.map((a) => (
          <option key={a.id} value={a.name}>
            {a.name}
          </option>
        ))}
      </select>
      <input
        placeholder="Date Plainte"
        type="date"
        value={form.DatePlainte}
        onChange={(e) => setForm({ ...form, DatePlainte: e.target.value })} />
        <input
        placeholder="Honoraires"
        type="number"
        value={form.Honoraires}
        onChange={(e) => setForm({ ...form, Honoraires: e.target.value })}
      />
      <select
        value={form.ville}
        onChange={(e) => setForm({ ...form, ville: e.target.value })}
      >
        <option value="">Choisir Ville</option>
        {villes.map((v) => (
          <option key={v.id} value={v.name}>
            {v.name}
          </option>
        ))}
      </select>
      <button onClick={AjouterDossier}>Ajouter</button>

      <hr />

      <table>
          <tr>
            <th>Dossier</th>
            <th>Client</th>
            <th>Avocat</th>
            <th>Date Plainte</th>
            <th>Honoraires</th>
            <th>Ville</th>
            <th>Action</th>
          </tr>
          {filteredDossiers.map((d) => (
            <tr key={d.id}>
              <td>DOS-{d.dossier}</td>
              <td>{d.client}</td>
              <td>{d.avocat}</td>
              <td>{d.DatePlainte}</td>
              <td>{d.Honoraires} DH</td>
              <td>{d.ville}</td>
              <td>
                <button onClick={() => SupprimerDossier(d.id)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
      </table>
    </div>
  );
}
