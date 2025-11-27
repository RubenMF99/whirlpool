// ContactInfoSection.jsx
import React from "react";

export default function ContactInfoSection() {
  return (
    <section
      style={{
        padding: "40px 20px",
      }}
    >
      <div className="container">
        <h2 style={{ fontWeight: "700" }}>Información de Contacto</h2>

        <p style={{ fontSize: "1.1rem", marginTop: "20px" }}>
          <strong>Nombre:</strong> Juan Pérez
        </p>

        <p style={{ fontSize: "1.1rem" }}>
          <strong>Email:</strong> juan.perez@email.com
        </p>

        <p style={{ fontSize: "1.1rem" }}>
          <strong>Teléfono:</strong> +52 123 456 7890
        </p>

        <p style={{ fontSize: "1.1rem" }}>
          <strong>Dirección:</strong> Calle Ficticia 123, Ciudad, País
        </p>
      </div>
    </section>
  );
}
