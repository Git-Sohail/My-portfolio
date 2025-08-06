import { useState, useEffect } from 'react';
import emailjs from 'emailjs-com';
import contactImage from '../assets/images/contact_me.png';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    emailjs.init('2La_3AsHqxINCScY9');
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      await emailjs.sendForm(
        'service_e1zmpkl',
        'template_osb0mpa',
        e.target
      );
      
      setSubmitMessage('✅ Your message was sent successfully! I will get back to you soon.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setSubmitMessage('❌ Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <h2 className="contact-title">Get in Touch</h2>
      <div className="contact-subtitle">Have a project in mind? Let's discuss how we can work together.</div>
      
      <div className="contact-content">
        <div className="contact-image">
          <img src={contactImage} alt="Contact Me" />
        </div>
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter Your Name"
            required
          />
          
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter Your E-mail"
            required
          />
          
          <label htmlFor="subject">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            placeholder="Enter Subject"
            required
          />
          
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows="4"
            placeholder="Write Your Message Here"
            required
          />
          
          <button 
            type="submit" 
            className="contact-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                Sending...
                <span className="contact-spinner">
                  <svg width="20" height="20" viewBox="0 0 50 50">
                    <circle 
                      cx="25" 
                      cy="25" 
                      r="20" 
                      fill="none" 
                      stroke="#fff" 
                      strokeWidth="5" 
                      strokeLinecap="round" 
                      strokeDasharray="31.4 31.4" 
                      transform="rotate(-90 25 25)"
                    >
                      <animateTransform 
                        attributeName="transform" 
                        type="rotate" 
                        from="0 25 25" 
                        to="360 25 25" 
                        dur="1s" 
                        repeatCount="indefinite"
                      />
                    </circle>
                  </svg>
                </span>
              </>
            ) : (
              'Send a Message'
            )}
          </button>
          
          {submitMessage && (
            <div 
              className="contact-status-msg"
              style={{
                marginTop: '16px',
                fontWeight: '500',
                fontSize: '1.08rem',
                textAlign: 'center',
                color: submitMessage.includes('✅') ? '#22c55e' : '#ef4444'
              }}
            >
              {submitMessage}
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact; 