import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import farmerImg from "./wheat.png"; // src/assets folder में image रखो
import bgImg from "./Aboutbg.png";   // background image
import "./App.css";


import Button from "react-bootstrap/Button";



function About() {
  return (
    <>
      {/* Hero Section with Fixed Background */}
      <section
        id="about-hero"
        style={{
          backgroundImage: `url(${bgImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed", // ✅ Fixed background
          minHeight: "80vh",
          position: "relative",
        
        }}
      >
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        ></div>

        {/* Content */}
        <div className="container h-100 d-flex align-items-center position-relative">
          <div className="row">
            <div className="col-md-8">
              <h1 className="fw-bold">
                Farming is not just our work, it is our way of life — rooted in
                nature, growing with passion.
              </h1>

 <Button 
        variant="success" 
        href="Contact"   // ✅ Contact section पर ले जाएगा
        className="mx-2 fw-bold"
      >
        Contact Us
      </Button>


            </div>
          </div>
        </div>
      </section>

      {/* About Details Section */}
      <section className="py-5" id="about-details">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Side Image */}
            <div className="col-md-6 mb-4 mb-md-0">
              <img
                src={farmerImg}
                alt="Farmer working in field"
                className="img-fluid rounded shadow"
              />
            </div>

            {/* Right Side Content */}
            <div className="col-md-6">
              <h2 className="fw-bold mb-3">About Us</h2>
              <p className="text-primary fw-bold">
                Welcome to <strong>Green Harvest</strong> 🌱 — a farmer‑focused
                initiative dedicated to sustainable agriculture and modern
                techniques. We believe farming is not just a profession, but a
                way of life that connects us to nature.
              </p>
              <p className="text-warning">
                Our mission is to empower farmers with knowledge, tools, and
                technology to increase productivity while protecting the
                environment. With years of experience, we are committed to
                building a greener future.
              </p>

              {/* Highlight Points */}
              <ul className="list-unstyled text-dark">
                <li>✅ Sustainable Farming Practices</li>
                <li>✅ Modern Tools & Techniques</li>
                <li>✅ Farmer Training & Support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-dark text-light py-4 mt-5">
        <div className="container text-center">
          <h5 className="fw-bold">Green Harvest 🌾</h5>
          <p>
            Dedicated to sustainable farming and empowering farmers for a better
            tomorrow.
          </p>
          <div>
            <a href="#about-hero" className="text-light mx-2">About</a>
            <a href="#contact" className="text-light mx-2">Contact</a>
            <a href="#services" className="text-light mx-2">Services</a>
          </div>
          <hr className="border-light" />
          <p className="mb-0">© 2026 Green Harvest | All Rights Reserved</p>
        </div>
      </footer>


      
    </>
  );
}

export default About;