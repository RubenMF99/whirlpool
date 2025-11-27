import img3 from "../../../assets/descarga.jfif";
import img2 from "../../../assets/descarga.png";

const imagenes = [img2, img2, img2];

function Carrusel() {
  return (
    <div className="ratio ratio-16x9 mx-auto carrusel-wrap">
      <div
        id="carouselExampleControls"
        className="carousel slide h-100"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner h-100">
          {imagenes.map((img, index) => (
            <div
              key={index}
              className={`carousel-item h-100 ${
                index === 0 ? "active" : ""
              }`}
            >
              <img
                src={img}
                className="d-block w-100 h-100 carousel-img"
                alt={`Slide ${index}`}
              />
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" />
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" />
        </button>
      </div>
    </div>
  );
}

export default Carrusel;
