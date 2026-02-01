import React from 'react'
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import styles from "./About.module.css";

// STEP 1: yahan apni images import karo
// example:
import icon1 from "./images/icon1.png";
import icon2 from "./images/icon2.png";
import icon3 from "./images/icon3.png";
import icon4 from "./images/icon4.webp";

const cardsData = [
  {
    title: "Eius provident",
    text: "Magni repellendus vel ullam hic officia accusantium ipsa dolor.",
    img: icon1, //  image yahan
  },
  {
    title: "Rerum aperiam",
    text: "Autem saepe animi et aut aspernatur culpa facere.",
    img: icon2,
  },
  {
    title: "Veniam omnis",
    text: "Omnis dolor repellendus temporibus autem quibusdam.",
    img: icon3,
  },
  {
    title: "Delares sapiente",
    text: "Sint et dolor voluptas minus possimus.",
    img: icon4,
  },
];

const About = () => {
  return (
    <section className={styles.about}>
      <Container>
        <Row className="align-items-center">
          
          {/* LEFT CONTENT */}
          <Col lg={5} className={styles.left}>
            <span className={styles.badge}>About Us</span>
            <h2>Ducimus rerum libero reprehenderit cumque</h2>
            <p>
              Ipsa sint sit. Quis ducimus tempore dolores impedit et dolor
              cumque alias maxime.
            </p>
            <Button className={styles.btn}>Read More →</Button>
          </Col>

          {/* RIGHT CARDS */}
          <Col lg={7}>
            <Row>
              {cardsData.map((item, index) => (
                <Col md={6} className="mb-4" key={index}>
                  <Card className={styles.card}>
                    
                    {/* IMAGE CIRCLE */}
                    <div className={styles.iconCircle}>
                      <img src={item.img} alt="icon" />
                    </div>

                    <Card.Body>
                      <Card.Title>{item.title}</Card.Title>
                      <Card.Text>{item.text}</Card.Text>
                    </Card.Body>

                  </Card>
                </Col>
              ))}
            </Row>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default About;

