import React, { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import './Certifications.css';
import certificationsData from '../../data/certificationsData';

function Certifications() {
  const [open, setOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const imageCerts = certificationsData.filter((cert) => Boolean(cert.image));

  const openLightboxForCert = (cert) => {
    const idx = imageCerts.findIndex((item) => item.id === cert.id);
    if (idx !== -1) {
      setLightboxIndex(idx);
      setOpen(true);
    }
  };

  return (
    <section id="certifications">
      <h2>Certificações Oficiais</h2>
      <div className="cert-grid">
        {certificationsData.map((cert) => {
          const verifyUrl = cert.validationUrl || (cert.link && cert.link !== '#' ? cert.link : '');
          return (
            <article key={cert.id} className="cert-item">
              {cert.image ? (
                <button
                  type="button"
                  className="cert-image-button"
                  onClick={() => openLightboxForCert(cert)}
                  aria-label={`Ampliar certificado ${cert.title}`}
                >
                  <img src={cert.image} alt={cert.title} className="cert-image" />
                </button>
              ) : (
                <div className="cert-placeholder">
                  <span className="cert-placeholder-badge">Certificação Oficial</span>
                </div>
              )}
              <div className="cert-body">
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">
                  {cert.issuer}
                  {cert.date ? ` · ${cert.date}` : ''}
                </p>
                {verifyUrl && (
                  <a
                    href={verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-verify-link"
                  >
                    Validar credencial ↗
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {open && imageCerts.length > 0 && (
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          slides={imageCerts.map((cert) => ({ src: cert.image, title: cert.title }))}
          index={lightboxIndex}
          plugins={[Captions]}
        />
      )}
    </section>
  );
}

export default Certifications;
