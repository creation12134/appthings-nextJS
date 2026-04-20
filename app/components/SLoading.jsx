import "./loading.css"

export default function SLoading(){
  return (
    <div className="loading-svg">
        <div tabIndex="0" aria-busy="true" aria-label="Loading" className="loading-svg-overlay">
        <div className="loading-svg-background" ></div>
            <div className="loading-svg-icon">
                <svg viewBox="0 0 38 38" xmlns="http://www.w3.org/2000/svg" width="64" height="64" stroke="#8a9ac4"><g fill="none" fillRule="evenodd"><g transform="translate(1 1)" strokeWidth="2"><circle strokeOpacity=".25" cx="18" cy="18" r="18"></circle><path d="M36 18c0-9.94-8.06-18-18-18"><animateTransform attributeName="transform" type="rotate" from="0 18 18" to="360 18 18" dur="0.8s" repeatCount="indefinite"></animateTransform></path></g></g></svg>
            </div>
        </div>
    </div>
  );
};