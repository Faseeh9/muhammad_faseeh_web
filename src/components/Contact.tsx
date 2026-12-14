import { MdArrowOutward, MdCopyright, MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaInstagram, FaFacebookF } from "react-icons/fa6";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="tel:+923111287473"
                data-cursor="disable"
              >
                <MdPhone /> +92 311 128 7473
              </a>
            </p>
            <p>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=muhammadfaseeh08@gmail.com&su=Portfolio+Contact&body=Hello+Muhammad+Faseeh%2C%0A%0A"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                <MdEmail /> muhammadfaseeh08@gmail.com
              </a>
            </p>
            <p>
              <span>
                <MdLocationOn /> Korangi 4, Karachi, Pakistan
              </span>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/Faseeh9"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/muhammad-faseeh-19796028a"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/faseeh_khan.07/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              <FaInstagram /> Instagram
            </a>
            <a
              href="https://www.facebook.com/share/1JToFCYAy9/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              <FaFacebookF /> Facebook
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Muhammad Faseeh</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
