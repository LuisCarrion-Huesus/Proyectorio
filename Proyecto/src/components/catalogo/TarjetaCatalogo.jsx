import React, { useState } from "react";
import { Card, Badge, Modal, Button } from "react-bootstrap";

const TarjetaCatalogo = ({ producto, categoriaNombre }) => {

    const [mostrarModal, setMostrarModal] = useState(false);

const descripcion = producto.descripcion_producto || "";
const previsualizacionTexto = descripcion.length > 50
    ? descripcion.substring(0, 50) + "..."
    : descripcion;

const tieneMasTexto = descripcion.length > 50;

    return (
        <>
        <Card
  className="h-100 border-0 shadow-lg overflow-hidden position-relative cursor-pointer"
  style={{ transition: "transform 0.3s, box-shadow 0.3s" }}
  role="button"
  tabIndex={0}
  onClick={() => setMostrarModal(true)}
  onKeyDown={(e) => e.key === "Enter" && setMostrarModal(true)}
  aria-labelledby={`producto-${producto.id_producto}-title`}
>

</Card>
        </>
    );

};