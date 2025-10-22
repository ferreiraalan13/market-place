import React from "react";
import "./NaveguePorMarcas.scss";

export const NaveguePorMarcas: React.FC = () => {
  const marcas = ["logo", "logo", "logo", "logo", "logo"];

  return (
    <section className="marcas-section">
      <h2>Navegue por marcas</h2>

      <div className="marcas-container">
        {marcas.map((_, index) => (
          <div key={index} className="marca-avatar">
            <h2>Logo</h2>
          </div>
        ))}
      </div>
    </section>
  );
};
