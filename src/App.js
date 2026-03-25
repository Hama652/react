import React from "react";
import { Navbar, Container, Nav, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      <div className="App">

        {/* Navbar */}
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#">React Workshop</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">Projects</Nav.Link>
              <Nav.Link href="#">Contact</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* Heading */}
        <h1 style={{ textAlign: "center", margin: "20px" }}>
          My First React Project
        </h1>

        {/* Cards */}
        <Container style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
          
          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card One</Card.Title>
              <Card.Text>
                This is my first card using React Bootstrap.
              </Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card Two</Card.Title>
              <Card.Text>
                React makes building UI easier with components.
              </Card.Text>
            </Card.Body>
          </Card>

          <Card style={{ width: "18rem" }}>
            <Card.Body>
              <Card.Title>Card Three</Card.Title>
              <Card.Text>
                This project is part of my React checkpoint.
              </Card.Text>
            </Card.Body>
          </Card>

        </Container>

      </div>
    </>
  );
}

export default App;