import React from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';


import imga from './image.jpg'; // carousel imge
import imgb from './img3.jpg';//
import imgc from './image2.jpg';//

import dhan from './dhan.png'; //product imge 
import rice from './rice.png';
import wheat from './wheat.png';
import maize from './maize.png';

import "./App.css";

function Home() {
  return (
    <>


{/* Hero Section */}
     
        <header className="text-primary text-center py-5 mt-5">
          <div className="container">
            <h1 className="display-4 fw-bold">Welcome to Farmer's Website</h1>
            <p className="lead">
              Fresh & Organic Produce Directly from Our Farm to Your Home
            </p>
          </div>
        </header>

 <div className="fixed-bg">

      {/* Carousel */}
      <Carousel>
        <Carousel.Item>
          <img className="d-block w-100" src={imga} alt="First slide" /> {/* public folder */}
          <Carousel.Caption>
            <h3>Healthy Farming</h3>
            <p>Grow organic crops with care.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100" src={imgb} alt="Second slide" /> {/* public folder */}
          <Carousel.Caption>
            <h3>Modern Techniques</h3>
            <p>Use technology for better yield.</p>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100" src={imgc} alt="Second slide" /> {/* public folder */}
          <Carousel.Caption>
             <h3>Farmer Community</h3>
      <p>Connecting farmers together.</p>

          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      

        {/* Image Grid */}
      

<Container fluid className="py-5">
      <Row className="text-center">
        <Col>
          <div className="product-card border p-3">
            <img src={dhan} alt="Dhan 1" className="img-fluid mb-3" />
            <h5>Organic Dhan</h5>
            <Button variant="success">Buy</Button>
          </div>
        </Col>

        <Col>
          <div className="product-card border p-3">
            <img src={rice} alt="Dhan 2" className="img-fluid mb-3" />
            <h5>Premium Rice</h5>
            <Button variant="info">Buy</Button>
          </div>
        </Col>

        <Col>
          <div className="product-card border p-3">
            <img src={wheat} alt="Dhan 3" className="img-fluid mb-3" />
            <h5>Fresh Wheat</h5>
            <Button variant="dark">Buy</Button>
   </div>
        </Col>

        <Col>
          <div className="product-card border p-3">
            <img src={maize} alt="Dhan 4" className="img-fluid mb-3" />
            <h5>Healthy Maize</h5>
            <Button variant="danger">Buy</Button>
          </div>
        </Col>
      </Row>
    </Container>




        <h1 style={{ textAlign: "center", paddingTop: "50px" }}>
        </h1>




<section className="py-5  text-light text-center">
  <div className="container">
    <h2 className="fw-bold">Subscribe to Our Newsletter</h2>
    <p>Get updates on farming tips, products, and offers.</p>
    <form className="d-flex justify-content-center mt-3">
      <input type="email" className="form-control w-50 me-2" placeholder="Enter your email" />
      <Button variant="success">Subscribe</Button>
    </form>
  </div>
</section>


        {/* Footer */}
         <footer style={{ backgroundColor: "green", color: "white", textAlign: "center", padding: "20px", marginTop: "50px" }}>
        <div>
          <h3>Farmer Website</h3>
          <p>Fresh & Organic Produce | Connecting Farmers to You</p>

          {/* Social Media Links */}
          <div style={{ margin: "10px 0" }}>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ color: "white", margin: "0 10px" }}>Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ color: "white", margin: "0 10px" }}>Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ color: "white", margin: "0 10px" }}>Instagram</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: "white", margin: "0 10px" }}>LinkedIn</a>
          </div>

          <p>© 2026 Farmer Website | Designed with ❤️ using bootstrap</p>
        </div>
      </footer>

        
      </div>



    </>
  );
}

export default Home;