"use client"
import { useState } from 'react';

const ScreenshotCarousel = ({ screenshots, appName }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState('');

  const openModal = (imageSrc) => {
    setModalImage(imageSrc);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalImage('');
  };

  return (
    <>
      {screenshots && screenshots.length > 0 && (
        <div>
          <h2>Screenshots</h2>
          <div className="ScreenshotCarousel">
            <div className="ScreenshotCarouselWrap">
              {screenshots.map((screenshot, index) => (
                <div key={index}>
                  <img
                    loading="lazy"
                    onClick={() => openModal(`/images${screenshot.startsWith('/') ? screenshot : '/' + screenshot}`)}
                    className="carousel-img"
                    src={`/images${screenshot}`}
                    alt={`Screenshot ${index + 1}`}
                  />
                </div>
              ))}
            </div>
          </div>
          {modalOpen && (
            <div className="carousel-modal" onClick={closeModal}>
              <span className="close" onClick={closeModal}>&times;</span>
              <img className="carousel-modal-content" src={modalImage} alt="Expanded view" />
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ScreenshotCarousel;