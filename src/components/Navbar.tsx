import React from "react";
import { Navbar, Nav, Button, Container } from "react-bootstrap";
import Frame from "../../public/homeimages/Frame 168.svg"
const AppNavbar: React.FC = () => {
  return ( 
    
    <Navbar expand="lg" className="bg-white shadow-sm py-3">
      <Container>
        {/* Logo */}
        <Navbar.Brand href="#">

          <img
            src={Frame}
            alt="Logo"
            width="100"
            height="100"
            className="d-inline-block align-top me-2"
            
          />
          
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="me-4">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">About</Nav.Link>
            <Nav.Link href="#">Projects</Nav.Link>
            <Nav.Link href="#">Service</Nav.Link>
            <Nav.Link href="#">Contact</Nav.Link>
          </Nav>
          <Button variant="warning" className="text-white fw-bold">
            Get Started
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
