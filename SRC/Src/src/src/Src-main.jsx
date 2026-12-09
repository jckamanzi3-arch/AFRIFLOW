import React from "react";

import ReactDOM from "react-dom/client";

function App() {

  return (

    <div style={{

      minHeight: "100vh",

      background: "#101827",

      color: "white",

      fontFamily: "Arial, sans-serif",

      padding: "30px"

    }}>

      <h1 style={{color: "#D6A642"}}>AFRIFLOW</h1>

      <h2>Bienvenue dans votre espace business</h2>

      <p>La gestion de votre entreprise, simplifiée.</p>

      <div style={{

        display: "grid",

        gap: "15px",

        marginTop: "30px"

      }}>

        <div style={{background: "#1E293B", padding: "20px", borderRadius: "12px"}}>

          <h3>💰 Ventes</h3>

          <p>Gérez vos ventes quotidiennes.</p>

        </div>

        <div style={{background: "#1E293B", padding: "20px", borderRadius: "12px"}}>

          <h3>📦 Stocks</h3>

          <p>Suivez vos produits et inventaires.</p>

        </div>

        <div style={{background: "#1E293B", padding: "20px", borderRadius: "12px"}}>

          <h3>👥 Clients</h3>

          <p>Organisez vos clients.</p>

        </div>

        <div style={{background: "#1E293B", padding: "20px", borderRadius: "12px"}}>

          <h3>📊 Rapports</h3>

          <p>Suivez les performances de votre entreprise.</p>

        </div>

      </div>

      <p style={{color: "#D6A642", marginTop: "35px"}}>

        Built for Africa. Designed for Growth.

      </p>

    </div>

  );

}

ReactDOM.createRoot(document.getElementById("roo
