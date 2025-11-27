import Servicio from './Servicio/Servicio.jsx';
import Carrusel from './Servicio/Carrusel..jsx';

function Body() {

   const items = [
    {
      icon: "bi-award",
      title: "Extiende tu garantía",
    },
    {
      icon: "bi-filter",
      title: "Encuentra tu filtro",
    },
    {
      icon: "bi-box-seam",
      title: "Revisa tu pedido",
    },
    {
      icon: "bi-camera-video",
      title: "Canal de servicio",
    },
  ];

  return (
    <>
        <div
            style={{
                width: "90%",
                maxHeight: "450px",   // controla el alto total del carrusel
                overflow: "hidden",   // recorta lo que sobresalga
                borderRadius: "12px",  // opcional
                margin: "0 auto"
            }}
            className="carousel-wrapper mb-4"
        >
            <Carrusel />
        </div>
        <div className="row g-3 mb-4 justify-content-center">
            {items.map((item, idx) => (
                <Servicio key={idx} {...item} />
            ))}
        </div>
    </>
  );
}

export default Body