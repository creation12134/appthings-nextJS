export default function Posts({ children }) {
    return (
        <div className="container">
            <div className="grid-container">
                <div className="grid-Item section grid-grid-xs-12">
                    <div className="text-content">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
