import React from "react";
import interior from "../../public/homeimages/scandinavian-interior-mockup-wall-decal-background 1.png"

import { Container, Row, Col, Button } from "react-bootstrap";
import AppNavbar from "../components/Navbar"

const Hero: React.FC = () => { 
  return (
    <>
      <AppNavbar />
      <Container fluid className="py-5">
        <Row className="align-items-center">
          {/* Left Side Image */}
          <Col md={6} className="text-center">
            <img
            src={interior}
        
            alt="Interior"
            className="img-fluid rounded shadow"
            
          />
        </Col>

        {/* Right Side Content */}
        <Col
          md={6}
          className="bg-light p-5 rounded shadow position-relative"
          style={{ left: "-80px" }} // overlap effect like in screenshot
        >
          <p className="text-muted text-uppercase small mb-2">New Arrival</p>
          <h2 className="fw-bold mb-3">
            Discover Our <br /> New Collection
          </h2>
          <p className="text-secondary mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis.
          </p>
          <Button variant="warning" className="fw-bold text-white px-4 py-2">
            Book Now
          </Button>
        </Col>
      </Row>
    </Container>
    </>
  );
};

export default Hero;
