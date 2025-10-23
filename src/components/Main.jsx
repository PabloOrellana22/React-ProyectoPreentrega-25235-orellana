import React, { useEffect, useState } from "react";
import { Row, Col,Card, Button, Alert, Container } from "react-bootstrap";

const Main = () => {

    const [elementos, setElemento] = useState([])

    const [hoveredButton, setHoveredButton] = useState(null)

    useEffect (() => {
        fetch('https://api.thecatapi.com/v1/images/search?limit=10')
        .then((res) => res.json())
        .then((data) => {
            setElemento(data)
        })
        .catch((error) => {
            console.error('Error fetching data:', error)
        })
    },[])

    if (!elementos) return <p>Cargando Elemento...</p>

    return (
        <div className="bg-light mb-1" >
        <p className="text-center p-2 fs-3 text-white bg-secondary">Gatitos en adopción</p>
        <Row className="mx-3">
            {elementos.map((elemento, index) => (
                <Col md={4} key={elemento.id} className="mb-4">
                    {/* <ProductCard product={product} agregarAlCarrito={handleAgregarAlCarrito} /> */}
                    {/* <p>Elemento: {elemento.id}</p> */}
                    <Card className="card-img-top img-fluid">
                        <Card.Img   src={elemento.url}
                                    // className="card-img-top img-fluid"
                                    style={{ height: '200px', objectFit: 'contain' }}
                        />
                        <Card.Body>
                            <Card.Title>{elemento.id}</Card.Title>
                            <Card.Text>Nombre del gatito: {elemento.id}</Card.Text>

                            <div style={{justifySelf:"center"}}>
                                <Button key={index}
                                        onMouseOver={() => setHoveredButton(index)}
                                        onMouseLeave={() => setHoveredButton(null)}
                                        onClick={() => alert(`Felicitaciones! Usted ha iniciado el trámite de adopción por el gatito " ${elemento.id} " `)}
                                        style={{width:"300px",
                                                background: hoveredButton === index ? "green" : "gray"}}
                                                
                                >Adoptar</Button>
                            </div>
                        </Card.Body>
                    </Card>

                </Col>
            ))}
        </Row>
        </div>
    )
}


export default Main;