

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#f3f3f3",
        padding: "50px 0",
        marginTop: "50px",
      }}
    >
      <h2 className="text-center mb-5" style={{ fontWeight: "700" }}>
        Contáctanos
      </h2>

      <div className="container">
        <div className="row text-center">

          {/* Teléfono */}
          <div className="col-6 col-md-3 mb-4">
            <i className="bi bi-telephone" style={{ fontSize: "3rem" }}></i>
            <p className="mt-2">Llámanos por teléfono</p>
          </div>

          {/* WhatsApp */}
          <div className="col-6 col-md-3 mb-4">
            <i className="bi bi-whatsapp" style={{ fontSize: "3rem" }}></i>
            <p className="mt-2">Mándanos un WhatsApp</p>
          </div>

          {/* Tienda */}
          <div className="col-6 col-md-3 mb-4">
            <i className="bi bi-shop" style={{ fontSize: "3rem" }}></i>
            <p className="mt-2">Whirlpool Store</p>
          </div>

          {/* Email */}
          <div className="col-6 col-md-3 mb-4">
            <i className="bi bi-envelope-at" style={{ fontSize: "3rem" }}></i>
            <p className="mt-2">Mándanos un E-mail</p>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer