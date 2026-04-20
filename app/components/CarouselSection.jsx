"use client"

import Link from "next/link";
import AppCard from "./AppCard";
import Search from "./Search"
import { useRef, useEffect, useState } from "react";


function CarouselSection({children}) {
  const cards = [
    {
      slideTitle: "Download Path To Nowhere Mod APK",
      slideImage: "url(/featured_path-to-nowhere.jpg)",
      slideLink: "/path-to-nowhere",
    },
  ];
  const [shuffledCards, setShuffledCards] = useState(() => shuffleArray(cards));
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const coverBackgroundImageRef = useRef(null);
  const slideTitleRef = useRef(null)
  const slideLinkRef = useRef(null)
  const intervalRef = useRef(null);
  const handleLeftNavClick = () => {
    setCurrentSlideIndex(prevIndex => (prevIndex === 0 ? cards.length - 1 : prevIndex - 1));
    resetInterval();
  };

  const handleRightNavClick = () => {
    setCurrentSlideIndex(prevIndex => (prevIndex === cards.length - 1 ? 0 : prevIndex + 1));
    resetInterval();
  };


  const resetInterval = () => {
    clearInterval(intervalRef.current); // Clear previous interval
    intervalRef.current = setInterval(() => {
      setCurrentSlideIndex(prevIndex => (prevIndex === shuffledCards.length - 1 ? 0 : prevIndex + 1));
    }, 5000); // Set a new interval
  };
  function shuffleArray(array) {
    const shuffledArray = [...array];
    for (let i = shuffledArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
    }
    return shuffledArray;
  }


  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentSlideIndex(prevIndex => (prevIndex === shuffledCards.length - 1 ? 0 : prevIndex + 1));
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, [shuffledCards]);

  useEffect(() => {
    if (currentSlideIndex === shuffledCards.length - 1) {
      setShuffledCards(shuffleArray(cards));
    }
  }, [currentSlideIndex]);


  const apps = [{
    "app_id": "traha-global",
    "name": "Traha Global Mod",
    "package_name": "com.picsart.photoeditor",
    "developer": "Picsart Developer",
    "developer_link": "/picsart-developer.app",
    "icon": "traha-global-150x150.jpg",
    "size": "128MB",
    "meta": {
      "description": "A popular photo editing app with various filters and effects."
    },
    "rating": {
      "average": 0,
      "total": 0
    },
    "description": [
      "Description of App One",
      "Additional information about App One"
    ],
    "tags": ["photo editing", "filters", "collage maker", "social media"],
    "genre": "Action",
    "updated_at": "2023-12-15T08:00:00Z",
    "screenshots": [
      "https://example.com/app1-screenshot1.png",
      "https://example.com/app1-screenshot2.png",
      "https://example.com/app1-screenshot3.png"
    ],
    "versions": [
      {
        "version": "1.28",
        "supported_cpu_architectures": ["ARM", "ARM64", "x86"],
        "required_android_version": "Android 10+",
        "download_link": "https://example.com/app1-v1.0.apk",
        "release_notes": [
          "Added new filters and effects",
          "Improved performance and stability"
        ]
      },
      {
        "version": "1.0",
        "supported_cpu_architectures": ["ARM", "ARM64"],
        "required_android_version": "Android 8+",
        "download_link": "https://example.com/app1-v2.0.apk",
        "release_notes": [
          "Initial release",
          "Basic photo editing tools added"
        ]
      }
    ]
  },
  {
    "app_id": "free-fire-mod-apk",
    "name": "Freefire Mod APK",
    "package_name": "com.garenaint.freefire",
    "developer": "Garena international",
    "dev_link": "https://picsart-developer.app",
    "icon": "traha-global-150x150.jpg",
    "size": "780MB",
    "meta": {
      "description": "A popular photo editing app with various filters and effects."
    },
    "rating": {
      "average": 0,
      "total": 0
    },
    "desc": [
      "Description of App One",
      "Additional information about App One"
    ],
    "tags": ["photo editing", "filters", "collage maker", "social media"],
    "genre": "Action",
    "updated_at": "2023-12-15T08:00:00Z",
    "screenshots": [
      "https://example.com/app1-screenshot1.png",
      "https://example.com/app1-screenshot2.png",
      "https://example.com/app1-screenshot3.png"
    ],
    "versions": [
      {
        "version": "4.08.12",
        "supported_cpu_architectures": ["ARM", "ARM64", "x86"],
        "required_android_version": "Android 10+",
        "download_link": "https://example.com/app1-v1.0.apk",
        "release_notes": [
          "Added new filters and effects",
          "Improved performance and stability"
        ]
      },
      {
        "version": "1.0",
        "supported_cpu_architectures": ["ARM", "ARM64"],
        "required_android_version": "Android 8+",
        "download_link": "https://example.com/app1-v2.0.apk",
        "release_notes": [
          "Initial release",
          "Basic photo editing tools added"
        ]
      }
    ]
  },
  ]


  return (
    <div className="CarouselMain">
      <div className="CarouselBackground Background Cover">
        <div className="CoverContainer">
          <div ref={coverBackgroundImageRef} style={{ backgroundImage: cards[currentSlideIndex].slideImage }} className="CoverBackgroundImage">

          </div>
        </div>
      </div>
      <div className="CarouselContent Text">
        <div className="Section0">
          <div className="Section0Inner">
            <div className="Section0Content">
              <div className="TextContainer Container">
                <div className="Section0SectionContent">
                  <Link ref={slideLinkRef} href={`${cards[currentSlideIndex].slideLink}`}>
                    <p style={{paddingBottom: "12px"}} ref={slideTitleRef} className="H1">{cards[currentSlideIndex].slideTitle}</p>
                  </Link>
                </div>
              </div>
            </div>
            <div className="CarouselNav">
              <div className="CarouselNavContainer">
                <div onClick={handleLeftNavClick} className="LeftCarouselNav" data-hook="arrowL">
                  <span className="IconSpan">
                    <svg
                      width="27"
                      height="48"
                      viewBox="0 0 27 48"
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                    >
                      <path d="M3 21L24 0l3 3L6 24l21 21-3 3L0 24l3-3z" fillRule="evenodd"></path></svg>
                  </span>
                </div>
                <div onClick={handleRightNavClick} className="RightCarouselNav" data-hook="arrowR">
                  <span className="IconSpan">
                    <svg
                      width="27"
                      height="48"
                      viewBox="0 0 27 48"
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                    >
                      <path d="M24 27L3 48l-3-3 21-21L0 3l3-3 24 24-3 3z" fillRule="evenodd"></path></svg>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {children}
      </div>
      <div className="SideSection">
        {/*<div className="SideSectionContent">
          <div className="SideHeader">
            <h2>
              Featured
            </h2>
            <button className="reset-button">
              <span className="BrandColor">
                <span><svg width="0" height="0" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.95 3.05a1 1 0 010 1.414L9.415 8l3.606 3.608a1 1 0 01.083 1.32l-.083.094a1 1 0 01-1.32.083l-.094-.083L8 9.414 4.465 12.95a1 1 0 01-1.414-1.414l3.535-3.537-3.464-3.463a1 1 0 01-.083-1.32l.083-.095a1 1 0 011.32-.083l.094.083L8 6.585l3.536-3.535a1 1 0 011.414 0z" fill="currentColor"></path></svg>
                </span>
                {">"} More
              </span>
            </button>
          </div>
          <ul className="SideAppList">
            {apps.map((app, index) =>
              <AppCard key={index} app={app} />
            )}
          </ul>
        </div>*/}
      </div>


    </div>
  );
}

export default CarouselSection;