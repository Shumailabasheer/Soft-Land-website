import React from 'react'

import { Container, Row, Col } from "react-bootstrap";
import styles from "./Feature.module.css";

import featureImg from "./images/image-feat.svg";
import featureImg2 from "./images/illue1.jpg";

const Feature = () => {
  return (
   <>
   <section className={styles.section}>
      <Container>
        {/* TOP HEADING */}
        <div className={styles.heading}>
          <h2>Features</h2>
          <p>
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit
          </p>
        </div>

        {/* CONTENT */}
        <Row className="align-items-center">
          {/* LEFT IMAGE */}
          <Col md={6}>
            <div className={styles.imageWrap}>
              <img src={featureImg} alt="feature" />
            </div>
          </Col>

          {/* RIGHT TEXT */}
          <Col md={6}>
            <div className={styles.content}>
              <h3>
                Voluptatem dignissimos provident quasi corporis voluptates sit
                assumenda.
              </h3>

              <p className={styles.desc}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>

              <ul className={styles.list}>
                <li>Ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
                <li>Duis aute irure dolor in reprehenderit in voluptate velit.</li>
                <li>Ullam est qui quos consequatur eos accusamus.</li>
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
{/* sect2 */}

<Row className="align-items-center">

  {/* LEFT TEXT */}
  <Col md={6}>
    <div className={styles.content2}>
      <h3>
        Voluptatem dignissimos provident quasi corporis voluptates sit
        assumenda.
      </h3>

      <p className={styles.desc2}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
        eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </p>

      <ul className={styles.list2}>
        <li>Ullamco laboris nisi ut aliquip ex ea commodo consequat.</li>
        <li>Duis aute irure dolor in reprehenderit in voluptate velit.</li>
        <li>Ullam est qui quos consequatur eos accusamus.</li>
      </ul>
    </div>
  </Col>

  {/* RIGHT IMAGE */}
  <Col md={6}>
    <div className={styles.imageWrap2}>
      <img src={featureImg2} alt="feature" />
    </div>
  </Col>

</Row>


   
   {/* 3nd section */}



        
   </>
  )
}

export default Feature
