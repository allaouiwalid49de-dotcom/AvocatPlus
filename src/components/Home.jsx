import React from "react";
import "../styles/Home.css";

export default function Home() {
  return (
    <div className="home">
      <section className="intro">
        <h1>Bienvenue sur la plateforme de gestion du cabinet</h1>
        <p>
          Cette application a été conçue pour faciliter la gestion des dossiers
          juridiques, des avocats et des clients au sein du cabinet.
        </p>
      </section>

      <section className="details">
        <div className="box">
          <h3>Gestion des dossiers</h3>
          <p>
            Créer, modifier et suivre l’état des dossiers avec une organisation
            claire et centralisée.
          </p>
        </div>

        <div className="box">
          <h3>Gestion des avocats</h3>
          <p>
            Consulter la liste des avocats, leurs spécialités et leurs
            coordonnées.
          </p>
        </div>

        <div className="box">
          <h3>Gestion des clients</h3>
          <p>
            Enregistrer les clients et accéder rapidement à leurs informations
            et dossiers associés.
          </p>
        </div>
      </section>
    </div>
  );
}
