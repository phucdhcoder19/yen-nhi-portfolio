import React, { useState } from "react";
import "./Contact.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import location_icon from "../../assets/location_icon.svg";
import mail_icon from "../../assets/mail_icon.svg";
import call_icon from "../../assets/call_icon.svg";
const Contact = () => {
  const [result, setResult] = useState("");
  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "65d4a8e8-6d16-4f5f-ace5-c258e55809e6");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
      alert(data.message);
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p className="text-gray-600">
            I'm currently available to take on new project, so feel free
          </p>
          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="" />
              <p className="text-gray-600">nhi15.06.04@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="" />
              <p className="text-gray-600">+84 329.305.279</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="" />
              <p className="text-gray-600">TP.HCM, VIET NAM</p>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="contact-right">
          <label className="text-gray-700" htmlFor="">
            Your name
          </label>
          <input type="text" placeholder="Enter your name" name="name" />
          <label className="text-gray-700" htmlFor="">
            Your Email
          </label>
          <input type="text" placeholder="Enter your Email" name="email" />
          <label className="text-gray-700" htmlFor="">
            Write your message here
          </label>
          <textarea
            name="message"
            id=""
            cols="30"
            row="8"
            placeholder="Enter your message"
          ></textarea>
          <button type="submit" className="contact-submit">
            Submit now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
