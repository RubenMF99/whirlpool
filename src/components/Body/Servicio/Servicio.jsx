
function Servicio({ icon, title }) {
  return (
    <div className="col-12 col-md-3 d-flex justify-content-center">
      <div className="text-center p-3">
        <div
          className="rounded-circle d-flex align-items-center justify-content-center mb-3"
          style={{
            width: "140px",
            height: "140px",
            backgroundColor: "#f2f2f2",
          }}
        >
          <i className={`${icon} fs-1`}></i>
        </div>

        <p className="fw-semibold">{title}</p>
      </div>
    </div>
  );
}

export default Servicio;
