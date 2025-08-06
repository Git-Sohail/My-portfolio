import { useState } from 'react';
import nlpCert from '../assets/images/AWS Natural_Language_processing.png';
import dataEngCert from '../assets/images/AWS Data_Engineering.png';
import cloudCert from '../assets/images/AWS Academy Cloud Foundations.png';
import mlCert from '../assets/images/AWS Academy Machine Learning Foundations.png';
import './Certificates.css';

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const certificates = [
    {
      id: 1,
      year: "2023",
      title: "Natural Language Processing",
      description: "Mastered advanced techniques in Natural Language Processing, enabling me to build sophisticated AI systems that understand and process human language.",
      image: nlpCert,
      achievements: [
        "Implemented advanced NLP models",
        "Built language understanding systems"
      ]
    },
    {
      id: 2,
      year: "2023",
      title: "Data Engineering",
      description: "Successfully completed the AWS Academy Data Engineering course, gaining hands-on experience with data pipelines, big data tools, and cloud-based data processing on the AWS platform",
      image: dataEngCert,
      achievements: [
        "Mastered Data Engineering concepts",
        "Built scalable data pipelines"
      ]
    },
    {
      id: 3,
      year: "2023",
      title: "Academy Cloud Foundations",
      description: "Completed AWS Academy Cloud Foundations course, acquiring essential knowledge of AWS core services, cloud concepts, security, pricing, and architecture.",
      image: cloudCert,
      achievements: [
        "Understood AWS core services",
        "Learned cloud concepts, security, pricing, and architecture"
      ]
    },
    {
      id: 4,
      year: "2023",
      title: "Machine Learning",
      description: "Completed AWS Academy Machine Learning Foundations course, building a strong understanding of ML concepts, workflows, and AWS tools used to develop machine learning models.",
      image: mlCert,
      achievements: [
        "Built strong understanding of ML concepts and workflows",
        "Used AWS tools for developing machine learning models"
      ]
    }
  ];

  const openModal = (certificate) => {
    setSelectedCertificate(certificate);
  };

  const closeModal = () => {
    setSelectedCertificate(null);
  };

  return (
    <>
      <section className="learning-journey-section" id="certificates">
        <h2 className="learning-title">Learning Journey</h2>
        <p className="learning-subtitle">A story of continuous growth and professional development</p>
        
        {certificates.map((certificate) => (
          <div key={certificate.id} className="learning-journey-parent">
            <div className="learning-journey-info">
              <span className="learning-year">{certificate.year}</span>
              <h3 className="learning-heading">{certificate.title}</h3>
              <p className="learning-desc">{certificate.description}</p>
            </div>
            <div className="learning-journey-certificate certificate-image-hover-parent">
              <img 
                src={certificate.image} 
                className="certificate-img" 
                alt={`${certificate.title} Certificate`}
              />
              <div className="certificate-overlay">
                <div className="certificate-achievements-title">Key Achievements</div>
                <ul className="certificate-achievements-list">
                  {certificate.achievements.map((achievement, index) => (
                    <li key={index}>
                      <span className="check-icon">✔</span> {achievement}
                    </li>
                  ))}
                </ul>
                <button 
                  className="view-certificate-btn" 
                  onClick={() => openModal(certificate)}
                >
                  View Certificate
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Modal */}
      {selectedCertificate && (
        <div className="modal" onClick={closeModal}>
          <div className="modal-inner" onClick={(e) => e.stopPropagation()}>
            <span className="modal-close" onClick={closeModal}>&times;</span>
            <img 
              className="modal-content" 
              src={selectedCertificate.image} 
              alt={`${selectedCertificate.title} Certificate`}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Certificates; 