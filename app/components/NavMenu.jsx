import Link from "next/link"
import "./navmenu.css"


const NavMenu = () => {
  return (
    <div className="modal-portal">
      <div className="modal-overlay">
        <div className="modal-content" tabIndex="-1" role="dialog" aria-modal="true">
          <div className="nav-container">
            <nav className="networkbar" id="burger-menu-networkbar">
              <span className="networkbar-title"><h2>Network Bar</h2></span>
{/*              <div className="ad-container" style={{ width: '100px', height: '55px' }}>
                <iframe
                  loading="lazy"
                  className="ad-iframe"
                  scrolling="no"
                  frameBorder="0"
                  title="DealerAdIframe"
                  src="#"
                  allow="fullscreen"
                  allowFullScreen
                  data-canfs="yes"
                  style={{ border: 0, width: '100%', height: '100%' }}
                ></iframe>
              </div>*/}
              <ul className="menu-list">
{/*                <li className="menu-item">
                  <div className="menu-link-container">
                    <div className="menu-link-wrapper">
                      <Link className="menu-link" href="/core-membership" tabIndex="0" aria-label="Upgrade to Core">
                        <div className="menu-link-icon">
                          <span className="IconSpan icon-core">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path fill="currentColor" d="M12.328 22.108a9.662 9.662 0 003.9-.792 10.178 10.178 0 003.168-2.141 9.848 9.848 0 002.17-3.197 9.907 9.907 0 00.762-3.87 9.982 9.982 0 00-.762-3.9 9.934 9.934 0 00-2.17-3.168 9.933 9.933 0 00-3.168-2.17 9.661 9.661 0 00-3.9-.792 9.662 9.662 0 00-3.9.792A10.283 10.283 0 005.23 5.04c-.899.9-1.613 1.955-2.14 3.167a9.982 9.982 0 00-.763 3.9c0 1.369.254 2.66.763 3.871a10.086 10.086 0 002.14 3.197c.92.9 1.985 1.613 3.197 2.14a9.663 9.663 0 003.9.793zm1.437-16.335L14 5.54h2.404v2.375L14 12.518l.176.235h2.228v3.284h-4.046l-.353.235-1.114 2.14-.234.264H8.252v-2.404l2.405-4.604-.176-.235H8.25V8.149H12.3l.352-.235 1.114-2.14z"></path>
                            </svg>
                          </span>
                        </div>
                        Upgrade to Core
                      </Link>
                    </div>
                  </div>
                </li>*/}
{/*                <li className="menu-item">
                  <div className="menu-link-container">
                    <div className="menu-link-wrapper">
                      <Link className="menu-link" href="https://www.deviantart.com/" tabIndex="0" aria-label="Home">
                        <div className="menu-link-icon">
                          <span className="IconSpan icon-home">
                            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path d="M12.664 3.59l8 7.112a1 1 0 01.336.747v.051a.5.5 0 01-.5.5H19v8a1 1 0 01-1 1h-4v-7h-4v7H6a1 1 0 01-1-1v-8H3.5a.5.5 0 01-.5-.5v-.051a1 1 0 01.336-.747l8-7.111a1 1 0 011.328 0z" fillRule="evenodd"></path>
                            </svg>
                          </span>
                        </div>
                        /
                      </Link>
                    </div>
                  </div>
                </li>*/}
{/*                <li className="menu-item">
                  <div className="menu-link-container">
                    <div className="menu-link-wrapper">
                      <Link className="menu-link" href="/shop" tabIndex="0" aria-label="Shop">
                        <div className="menu-link-icon">
                          <span className="IconSpan icon-shop">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                              <path d="M6 3H8H10H12H14H16H18V5H20V7H21V9V11H19V9H17V11H15V9H13V11H11V9H9V11H7V9H5V11H3V9V7H4V5L6 5V3ZM18 21H16H14V19V17V15H12H10V17V19V21H8H6V19V17V15V13H8H10H12H14H16H18H20V15V17V19V21H18ZM4 13H6V15V17V19V21H4V19V17V15V13Z"></path>
                            </svg>
                          </span>
                        </div>
                        Shop
                      </Link>
                    </div>
                  </div>
                </li>*/}
{/*                <li className="menu-item">
                  <div className="menu-link-container">
                    <div className="menu-link-wrapper">
                      <Link className="menu-link" href="/dailychallenges" tabIndex="0" aria-label="Daily Challenges">
                        <div className="menu-link-icon">
                          <span className="IconSpan icon-dailychallenges">
                            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path fill="currentColor" d="M11.36 2.5a.498.498 0 0 0-.431.25L5.567 12.1a.5.5 0 0 0 .432.75h5.655l-3.713 7.937a.5.5 0 0 0 .45.713h.315c.204 0 .398-.09.53-.247l9.144-10.795a.5.5 0 0 0-.379-.824h-4.01l-.296-.356 3.431-6.03a.5.5 0 0 0-.408-.75h-5.47Zm.158 1.082h4.215L12.315 8.2a.5.5 0 0 0 .09.648l1.016 1.22a.5.5 0 0 0 .386.184h3.486l-7.19 8.494 3.073-6.568a.5.5 0 0 0-.454-.72H8.212l3.305-6.676Z"></path>
                            </svg>
                          </span>
                        </div>
                        Daily Challenges
                      </Link>
                    </div>
                  </div>
                </li>*/}
              <li className="menu-item">
                  <div className="menu-link-container">
                    <div className="menu-link-wrapper">
                      <Link className="menu-link" href="/games" tabIndex="0" aria-label="Games">
                        Games
                      </Link>
                    </div>
                  </div>
                </li>
                <li className="menu-item">
                  <div className="menu-link-container">
                    <div className="menu-link-wrapper">
                      <Link className="menu-link" href="/apps" tabIndex="0" aria-label="Apps">
                        Apps
                      </Link>
                    </div>
                  </div>
                </li>
                <li className="menu-item">
                  <div className="menu-link-container">
                    <div className="menu-link-wrapper">
                      <Link className="menu-link" href="/search" tabIndex="0" aria-label="Search">
                        Search
                      </Link>
                    </div>
                  </div>
                </li>
{/*                <li className="menu-item">
                  <div className="menu-link-container">
                    <div className="menu-link-wrapper">
                      <Link className="menu-link" href="/topics" tabIndex="0" aria-label="Topics">
                        <div className="menu-link-icon">
                          <span className="IconSpan icon-topics">
                            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path fill="currentColor" d="M2 4c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H8l-6 6V4Zm2 0v14l3.5-3.5H20V4H4Z"></path>
                            </svg>
                          </span>
                        </div>
                        Topics
                      </Link>
                    </div>
                  </div>
                </li>*/}
                <li className="menu-item">
                  <div className="menu-link-container">
                    <div className="menu-link-wrapper">
                      <Link className="menu-link" href="/posts" tabIndex="0" aria-label="Posts">
                        <div className="menu-link-icon">
                          <span className="IconSpan icon-posts">
                            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path fill="currentColor" d="M2 4c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H8l-6 6V4Zm2 0v14l3.5-3.5H20V4H4Z"></path>
                            </svg>
                          </span>
                        </div>
                        Posts
                      </Link>
                    </div>
                  </div>
                </li>
              </ul>
            </nav>
{/*            <div className="nav-spacer"></div>
            <button className="btn-login">Log In</button>
            <div className="auth-links">
              <Link href="/users/forgot/" className="auth-link" tabIndex="0">Password</Link>
              <span className="auth-separator">|</span>
              <Link href="/join" className="auth-link" tabIndex="0">Join</Link>
            </div>*/}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavMenu;