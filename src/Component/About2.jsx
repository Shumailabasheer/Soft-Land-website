import React from 'react'
import { Container, Row, Col, Card } from "react-bootstrap";
import styles from "./About2.module.css";
import { FaChalkboard, FaLightbulb, FaCalendarAlt } from "react-icons/fa";

import img1 from "./images/image1.png";
import img2 from "./images/image3.svg";
import img3 from "./images/image4.avif";


const data = [
  {
    image: img1,
    icon: <FaChalkboard />,
    title: "Digital Whiteboard",
    text:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
  },
  {
    image: img2,
    icon: <FaLightbulb />,
    title: "Digital Whiteboard",
    text:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
  },
  {
    image: img3,
    icon: <FaCalendarAlt />,
    title: "Digital Whiteboard",
    text:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
  },
];



const About2 = () => {
  return (
  <>

  <section className={styles.section}>
      <Container>
 <div className={styles.heading}>
          <h2>Save your time to using SoftLand</h2>
          <p>
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit
          </p>
        </div>

        <Row>
          {data.map((item, index) => (
            <Col md={4} key={index}>
              <Card className={styles.card}>
                {/* TOP IMAGE */}
                <img src={item.image} className={styles.topImage} alt="" />

                {/* CIRCLE ICON */}
                <div className={styles.iconCircle}>{item.icon}</div>

                <Card.Body>
                  <Card.Title>{item.title}</Card.Title>
                  <Card.Text>{item.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>


  </>
  )
}

export default About2

