import React, { useState } from 'react'
import "../styles/Avocat.css";
import { FaEnvelope, FaPhone, FaGavel, FaSearch, FaTrash, FaPlus } from 'react-icons/fa';

export default function Avocats() {
  const [recherche, setRecherche] = useState("");
  
  const [avocats, setAvocats] = useState([
    {
      id: 1,
      name: "Ahmed El Fassi",
      speciality: "Avocat pénaliste",
      image: "https://i.pravatar.cc/150?img=11",
      email: "a.fassi@cabinet.ma",
      phone: "0612345678"
    },
    {
      id: 2,
      name: "Salma Benjelloun",
      speciality: "Avocate en droit des sociétés",
      image: "https://i.pravatar.cc/150?img=47",
      email: "s.benjelloun@cabinet.ma",
      phone: "0623456789"
    },
    {
      id: 3,
      name: "Youssef Amrani",
      speciality: "Avocat en droit civil",
      image: "https://i.pravatar.cc/150?img=12",
      email: "y.amrani@cabinet.ma",
      phone: "0634567890"
    },
    {
      id: 4,
      name: "Imane Zohairi",
      speciality: "Avocate en droit de la famille",
      image: "https://i.pravatar.cc/150?img=48",
      email: "i.zohairi@cabinet.ma",
      phone: "0645678901"
    },
    {
      id: 5,
      name: "Karim Benali",
      speciality: "Avocat en droit commercial",
      image: "https://i.pravatar.cc/150?img=13",
      email: "k.benali@cabinet.ma",
      phone: "0656789012"
    },
    {
      id: 6,
      name: "Hajar El Idrissi",
      speciality: "Avocate en droit immobilier",
      image: "https://i.pravatar.cc/150?img=49",
      email: "h.idrissi@cabinet.ma",
      phone: "0667890123"
    },
    {
      id: 7,
      name: "Rachid Lahlou",
      speciality: "Avocat en droit du travail",
      image: "https://i.pravatar.cc/150?img=14",
      email: "r.lahlou@cabinet.ma",
      phone: "0678901234"
    },
    {
      id: 8,
      name: "Nada Kettani",
      speciality: "Avocate en droit fiscal",
      image: "https://i.pravatar.cc/150?img=50",
      email: "n.kettani@cabinet.ma",
      phone: "0689012345"
    },
    {
      id: 9,
      name: "Omar Chraibi",
      speciality: "Avocat en droit administratif",
      image: "https://i.pravatar.cc/150?img=15",
      email: "o.chraibi@cabinet.ma",
      phone: "0690123456"
    },
    {
      id: 10,
      name: "Asmae Rahmani",
      speciality: "Avocate en droit des contrats",
      image: "https://i.pravatar.cc/150?img=51",
      email: "a.rahmani@cabinet.ma",
      phone: "0601234567"
    },
    {
      id: 11,
      name: "Mehdi Ouali",
      speciality: "Avocat en droit des assurances",
      image: "https://i.pravatar.cc/150?img=16",
      email: "m.ouali@cabinet.ma",
      phone: "0619876543"
    },
    {
      id: 12,
      name: "Kawtar Skalli",
      speciality: "Avocate en droit international",
      image: "https://i.pravatar.cc/150?img=52",
      email: "k.skalli@cabinet.ma",
      phone: "0628765432"
    }
  ]);

  const [nouvelAvocat, setNouvelAvocat] = useState({ name: "", speciality: "", email: "", phone: "" });
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  const filtres = avocats.filter(a =>
    a.name.toLowerCase().includes(recherche.toLowerCase())
  );

  const ajouterAvocat = () => {
    if (!nouvelAvocat.name || !nouvelAvocat.email) {
      alert("Veuillez remplir au moins le nom et l'email !");
      return;
    }
    setAvocats([...avocats, { id: Date.now(), image: "https://i.pravatar.cc/150", ...nouvelAvocat }]);
    setNouvelAvocat({ name: "", speciality: "", email: "", phone: "" });
    setAfficherFormulaire(false);
  };

  const supprimerAvocat = (id) => {
    setAvocats(avocats.filter(a => a.id !== id));
  };

  return (
    <div className='baa'>
      <h1 className='avoc'>Avocats</h1>
      <div className='search'>
        <input
          className='inn'
          type="text"
          placeholder="Rechercher un avocat"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <FaSearch className='icon-search'/>
      </div>

      <button className="aj" onClick={() => setAfficherFormulaire(!afficherFormulaire)}>
        <FaPlus/> Ajouter Avocat
      </button>

      {afficherFormulaire && (
        <div className="add-form">
          <h3>Ajouter un avocat</h3>
          <input
            type="text"
            placeholder="Nom"
            value={nouvelAvocat.name}
            onChange={(e) => setNouvelAvocat({ ...nouvelAvocat, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Spécialité"
            value={nouvelAvocat.speciality}
            onChange={(e) => setNouvelAvocat({ ...nouvelAvocat, speciality: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={nouvelAvocat.email}
            onChange={(e) => setNouvelAvocat({ ...nouvelAvocat, email: e.target.value })}
          />
          <input
            type="tel"
            placeholder="Téléphone"
            value={nouvelAvocat.phone}
            onChange={(e) => setNouvelAvocat({ ...nouvelAvocat, phone: e.target.value })}
          />
          <button className="cn" onClick={ajouterAvocat}>Enregistrer</button>
        </div>
      )}

      <div className="grid">
        {filtres.map((a) => (
          <div className='bokl' key={a.id}>
            <img src={a.image} alt={a.name}/>
            <h1 className='name'>{a.name}</h1>
            <h2 className='spe'><FaGavel/> {a.speciality}</h2>
            <p className='email'><FaEnvelope/> {a.email}</p>
            <p className='phone'><FaPhone/> {a.phone}</p>
            <button className="cn" onClick={() => window.location = `mailto:${a.email}`}>
              Contact
            </button>
            <button className="delete" onClick={() => supprimerAvocat(a.id)}>
              <FaTrash/> Supprimer
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
