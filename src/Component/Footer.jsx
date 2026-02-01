import { Container, Row, Col } from "react-bootstrap";
import styles from "./footer.module.css";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <Container>
        <Row className="gy-4">

          {/* BRAND */}
          <Col md={4}>
            <h4 className={styles.logo}>SoftLand</h4>
            <p className={styles.text}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              Quisquam, voluptate.
            </p>

            <div className={styles.socials}>
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedinIn /></a>
            </div>
          </Col>

          {/* LINKS */}
          <Col md={2} sm={6}>
            <h5>Company</h5>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </Col>

          {/* SERVICES */}
          <Col md={3} sm={6}>
            <h5>Services</h5>
            <ul>
              <li><a href="#">Design</a></li>
              <li><a href="#">Development</a></li>
              <li><a href="#">Marketing</a></li>
            </ul>
          </Col>

          {/* CONTACT */}
          <Col md={3}>
            <h5>Contact</h5>
            <p>Email: info@softland.com</p>
            <p>Phone: +92 300 0000000</p>
          </Col>

        </Row>

        {/* BOTTOM */}
        <div className={styles.bottom}>
          <p>© 2026 SoftLand. All Rights Reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
