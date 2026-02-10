// src/components/Contact.js
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  // Validation Function
  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      alert("Form submitted successfully ✅");
      setFormData({ name: "", email: "", message: "" });
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <section className="py-5 bg-light mt-5" id="contact">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Contact Us 🌱</h2>
        <p className="text-center text-muted mb-5">
          We would love to hear from you! Whether you are a farmer seeking
          guidance, a partner looking to collaborate, or simply someone who
          believes in sustainable agriculture — drop us a message and we’ll get
          back to you soon.
        </p>

        <div className="row">
          {/* Contact Info Section */}
          <div className="col-md-4 mb-4">
            <div className="p-4 bg-white shadow rounded h-100">
              <h5 className="fw-bold mb-3">📍 Address</h5>
              <p>Green Harvest Office,<br/> Indore, Madhya Pradesh, India</p>

              <h5 className="fw-bold mb-3">📞 Phone</h5>
              <p>+91 98765 43210</p>

              <h5 className="fw-bold mb-3">📧 Email</h5>
              <p>info@greenharvest.com</p>

              <h5 className="fw-bold mb-3">🌐 Follow Us</h5>
              <div>
                <a href="https://facebook.com" className="text-success fw-bold me-3">Facebook</a>
                <a href="https://instagram.com" className="text-success fw-bold me-3">Instagram</a>
                <a href="https://youtube.com" className="text-success fw-bold">YouTube</a>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="col-md-8">
            <form onSubmit={handleSubmit} className="p-4 border rounded bg-white shadow">
              {/* Name */}
              <div className="mb-3">
                <label className="form-label fw-bold">Name</label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
                {errors.name && (
                  <div className="invalid-feedback">{errors.name}</div>
                )}
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label fw-bold">Email</label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>

              {/* Message */}
              <div className="mb-3">
                <label className="form-label fw-bold">Message</label>
                <textarea
                  className={`form-control ${errors.message ? "is-invalid" : ""}`}
                  rows="5"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                ></textarea>
                {errors.message && (
                  <div className="invalid-feedback">{errors.message}</div>
                )}
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn btn-success w-100 fw-bold">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;