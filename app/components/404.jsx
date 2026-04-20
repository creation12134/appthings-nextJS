function NotFound() {
  return (
    <main>
      <div>
        <div className="Mui-container" id="error-page">
          <div className="Mui-grid-container">
            <div className="Mui-grid-Item Mui-grid-grid-xs-12">
              <h1 style={{ display: "inline-block" }}>
                Page not found.
              </h1>
              <br />
              <button
                className="Mui-btn-secondary"
                style={{ marginTop: "1rem", display: "inline-block" }}
              >
                Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
