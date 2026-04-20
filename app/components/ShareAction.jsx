"use client"

import { useState } from 'react';
import { usePathname } from 'next/navigation';

const ShareAction = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  console.log(pathname)
  
  const url =
    process.env.NODE_ENV === "production"
      ? `${process.env.NEXT_PUBLIC_VERCEL_URL}${pathname}`
      : `http://localhost:2030${pathname}`;

  console.log(url)
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleShare = (platform) => {
    const encodedUrl = encodeURIComponent(url);
    let shareUrl = '';
    const windowFeatures = 'height=500,width=600,left=100,top=100';

    if (navigator.share) {
      let shareData = {
        title: document.title,
        url: url,
      };

      switch (platform) {
        case 'facebook':
          shareData = {
            ...shareData,
            url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
          };
          break;
        case 'x':
          shareData = {
            ...shareData,
            url: `https://x.com/intent/post?url=${encodedUrl}`,
          };
          break;
        case 'instagram':
          // Instagram sharing usually involves using Instagram's app.
          break;
        case 'other':
          break;
        default:
          return;
      }

      navigator.share(shareData).catch((error) => console.log('Error sharing', error));
    } else {
      switch (platform) {
        case 'facebook':
          shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
          break;
        case 'x':
          shareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}`;
          break;
        case 'instagram':
          // Instagram sharing usually involves using Instagram's app.
          break;
        case 'other':
          alert('Web Share API is not supported in your browser.');
          return;
        default:
          return;
      }

      window.open(shareUrl, '_blank', windowFeatures);
    }
  };

  return (
    <div className="Share Action">
      <span className="IconSpan">
        <button aria-label="Share" onClick={toggleMenu}>
          <span className="IconSpan">
            <svg width="24" height="24" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
              <g>
                <path d="M12 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm-7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm14 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"></path>
              </g>
            </svg>
          </span>
        </button>
      </span>
      <div
        className="menu-container"
        tabIndex="-1"
        style={{ display: isMenuOpen ? 'block' : 'none' }}
      >
        <div className="menu-wrapper">
          <div className="menu-surface">
            <div className="menu-content">
              <div id="actionbar-more-menu" data-testid="menu" className="menu-item-container" tabIndex="0">
                <span tabIndex="-1" role="button" className="menu-item" id="actionbar-more-menu-option-0" value="shareFacebook" label="Share on Facebook">
                  <button className="menu-button" onClick={() => handleShare('facebook')}>
                    <div className="button-content">
                      <div className="button-icon-wrapper">
                        <div className="button-icon">
                          <div className="button-text-wrapper">
                            <div className="button-text">Share on Facebook</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </span>
                <span tabIndex="-1" role="button" className="menu-item" id="actionbar-more-menu-option-1" value="shareX" label="Share on X">
                  <button className="menu-button" onClick={() => handleShare('x')}>
                    <div className="button-content">
                      <div className="button-icon-wrapper">
                        <div className="button-icon">
                          <div className="button-text-wrapper">
                            <div className="button-text">Share on X</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </span>
                {/*<span tabIndex="-1" role="button" className="menu-item" id="actionbar-more-menu-option-2" value="shareInstagram" label="Share on Instagram">
                  <button className="menu-button" onClick={() => handleShare('instagram')}>
                    <div className="button-content">
                      <div className="button-icon-wrapper">
                        <div className="button-icon">
                          <div className="button-text-wrapper">
                            <div className="button-text">Share on Instagram</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </span>*/}
                <span tabIndex="-1" role="button" className="menu-item" id="actionbar-more-menu-option-3" value="systemShare" label="Other">
                  <button className="menu-button" onClick={() => handleShare('other')}>
                    <div className="button-content">
                      <div className="button-icon-wrapper">
                        <div className="button-icon">
                          <div className="button-text-wrapper">
                            <div className="button-text">Share somewhere else</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShareAction;