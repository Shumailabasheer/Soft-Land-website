import React from 'react'

import { Container, Row, Col } from "react-bootstrap";
import styles from "./About3.module.css";

import bannerImg from "./images/undraw_svg_1.svg"; // big image

const cards = [
  {
    number: "01",
    title: "Sign Up",
    text:
      "Ulamco laboris nisi ut aliquip ex ea commodo consequat. Et consectetur ducimus vero placeat.",
  },
  {
    number: "02",
    title: "Create Account",
    text:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium.",
  },
  {
    number: "03",
    title: "Start Learning",
    text:
      "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil.",
  },
];

const About3 = () => {
  return (
    <>
     <section className={styles.section}>
      {/* FULL WIDTH IMAGE */}
      <div className={styles.banner}>
        <img src={bannerImg} alt="banner" />
      </div>

      {/* CARDS */}
      <Container>
        <Row className="gy-4">
          {cards.map((item, index) => (
            <Col md={4} key={index}>
              <div className={styles.card}>
                <span className={styles.number}>{item.number}</span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
    </>
  )
}

export default About3
