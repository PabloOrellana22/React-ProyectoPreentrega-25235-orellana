import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
// import { Link } from "react-router-dom";

const Header = () => {
    return (
        <Navbar bg="dark" variant="dark" expand="lg">
            <Container>
                <Navbar.Brand>TALENTO TECH 2025 - ORELLANA</Navbar.Brand>
                <Nav className="ms-auto">
                    <Nav.Link href="#" className="text-white">Página Principal</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    )
}

export default Header;