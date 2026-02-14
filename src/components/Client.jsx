import React, { useState } from "react";
import "../styles/Clients.css";


export default function Clients() {
    const clientsInit = [
      { id: 1, name: "Ali Benali", email: "ali@cabinet.ma", phone: "0612345678", city: "Casablanca" },
      { id: 2, name: "Sara El Idrissi", email: "sara@cabinet.ma", phone: "0623456789", city: "Rabat" },
      { id: 3, name: "Youssef Amrani", email: "youssef@cabinet.ma", phone: "0634567890", city: "Marrakech" },
      { id: 4, name: "Imane Zohairi", email: "imane@cabinet.ma", phone: "0645678901", city: "Fès" }
    ];
  const [clients, setClients] = useState(clientsInit);
  const [nouveauClient, setNouveauClient] = useState({ name: "", email: "", phone: "", city: "" });
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);
  const [clientEdition, setClientEdition] = useState(null);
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

  const ajouterClient = () => {
    if (!nouveauClient.name || !nouveauClient.email) {
      alert("Veuillez remplir au moins le nom et l'email !");
      return;
    }
    if (clientEdition) {
      setClients(clients.map(c => c.id === clientEdition.id ? { ...clientEdition, ...nouveauClient } : c));
      setClientEdition(null);
    } else {
      setClients([...clients, { id: Date.now(), ...nouveauClient }]);
    }
    setNouveauClient({ name: "", email: "", phone: "", city: "" });
    setAfficherFormulaire(false);
  };

  const supprimerClient = (id) => {
    setClients(clients.filter(c => c.id !== id));
  };

  const modifierClient = (client) => {
    setClientEdition(client);
    setNouveauClient(client);
    setAfficherFormulaire(true);
  };

  return (
    <div className="page-clients">
      <h1>Clients</h1>

      <button className="ajouter" onClick={() => setAfficherFormulaire(!afficherFormulaire)}>
        {clientEdition ? "Modifier Client" : "Ajouter Client"}
      </button>

      {afficherFormulaire && (
        <div className="form-ajout">
          <h3>{clientEdition ? "Modifier un client" : "Ajouter un client"}</h3>
          <input type="text" placeholder="Nom" value={nouveauClient.name} onChange={(e) => setNouveauClient({ ...nouveauClient, name: e.target.value })} />
          <input type="email" placeholder="Email" value={nouveauClient.email} onChange={(e) => setNouveauClient({ ...nouveauClient, email: e.target.value })} />
          <input type="tel" placeholder="Téléphone" value={nouveauClient.phone} onChange={(e) => setNouveauClient({ ...nouveauClient, phone: e.target.value })} />
          <select value={nouveauClient.city} onChange={(e) => setNouveauClient({ ...nouveauClient, city: e.target.value })}
      >
        <option value="">-- Sélectionner une ville --</option>
        {villes.map((ville) => (
          <option key={ville.id} value={ville.name}>
            {ville.name}
          </option>
        ))}
      </select>
          <button className="ajouter" onClick={ajouterClient}>
            {clientEdition ? "Enregistrer les modifications" : "Enregistrer"}
          </button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Téléphone</th>
            <th>Ville</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(c => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.email}</td>
              <td>{c.phone}</td>
              <td>{c.city}</td>
              <td>
                <button className="modifier" onClick={() => modifierClient(c)}>Modifier</button>
                <button className="supprimer" onClick={() => supprimerClient(c.id)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
