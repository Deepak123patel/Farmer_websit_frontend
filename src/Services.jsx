// src/components/Services.js
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaSeedling, FaTractor, FaHandsHelping, FaLeaf } from "react-icons/fa";

function Services() {
  return (
  
  <>
    <section className="py-5 bg-light mt-5" id="services">
      <div className="container">
        <h2 className="fw-bold text-center mb-4 text-success">Our Services 🌱</h2>
        <p className="text-center text-muted mb-5">
          At <strong>Green Harvest</strong>, we provide modern solutions for farmers, 
          blending tradition with innovation. Explore our services designed to 
          empower agriculture and build a sustainable future.
        </p>

        <div className="row g-4">
          {/* Service 1 */}
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 shadow border-0 text-center p-4 service-card">
              <FaSeedling size={50} className="text-success mb-3" />
              <h5 className="fw-bold">Organic Farming</h5>
              <p className="text-muted">
                Promoting eco-friendly farming practices to protect soil, water, and biodiversity.
              </p>
            </div>
          </div>

          {/* Service 2 */}
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 shadow border-0 text-center p-4 service-card">
              <FaTractor size={50} className="text-success mb-3" />
              <h5 className="fw-bold">Modern Equipment</h5>
              <p className="text-muted">
                Providing farmers with advanced tools and machinery for higher productivity.
              </p>
            </div>
          </div>

          {/* Service 3 */}
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 shadow border-0 text-center p-4 service-card">
              <FaHandsHelping size={50} className="text-success mb-3" />
              <h5 className="fw-bold">Training & Support</h5>
              <p className="text-muted">
                Workshops and guidance to help farmers adopt sustainable and profitable methods.
              </p>
            </div>
          </div>

          {/* Service 4 */}
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 shadow border-0 text-center p-4 service-card">
              <FaLeaf size={50} className="text-success mb-3" />
              <h5 className="fw-bold">Green Solutions</h5>
              <p className="text-muted">
                Innovative eco-friendly solutions to reduce carbon footprint and protect nature.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>



  <section className="py-5 bg-white" id="testimonials">
  <div className="container text-center">
    <h2 className="fw-bold mb-4 text-success">What Farmers Say</h2>
    <div className="row">
      <div className="col-md-4">
        <div className="p-4 shadow rounded">
          <p>"Green Harvest ने हमारी productivity बढ़ा दी 🌱"</p>
          <h6 className="fw-bold">- Ram Singh, Farmer</h6>
        </div>
      </div>
      <div className="col-md-4">
        <div className="p-4 shadow rounded">
          <p>"Training sessions बहुत helpful रहे 👨‍🌾"</p>
          <h6 className="fw-bold">- Sita Devi, Farmer</h6>
        </div>
      </div>
    </div>
  </div>
</section>



<section className="py-5 bg-light" id="faq">
  <div className="container">
    <h2 className="fw-bold text-success mb-4">Frequently Asked Questions</h2>
    <div className="accordion" id="faqAccordion">
      <div className="accordion-item">
        <h2 className="accordion-header">
          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
            How can I join Green Harvest?
          </button>
        </h2>
        <div id="q1" className="accordion-collapse collapse show">
          <div className="accordion-body">
            You can contact us directly via the form or visit our office.
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section className="py-5 bg-success text-light text-center">
  <div className="container">
    <h2 className="fw-bold">Ready to Transform Farming?</h2>
    <p>Join Green Harvest and be part of the sustainable agriculture revolution.</p>
    <a href="Contact" className="btn btn-light fw-bold mt-3">Get in Touch</a>
  </div>
</section>


</>

  );
}

export default Services;