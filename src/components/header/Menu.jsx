import React from 'react'
import "./menu.css"
import { Link } from "react-router-dom";

export default function Menu() {
  return (
    <div className='menu'>
        <nav>
            <ul>
                <li><Link to="/home">HOME</Link></li>
                <li><Link to="/avocats">Avocats</Link></li>
                <li><Link to="/clients">Clients</Link></li>
                <li><Link to="/dossiers">Dossiers</Link></li>
            </ul>
        </nav>
    </div>
  )
}
