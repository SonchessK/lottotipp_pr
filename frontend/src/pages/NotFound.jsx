import React from 'react';

function NotFound() {
return (
    <div className="NotFound">
        <h1>404 - Page Not Found</h1>
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <p>Return to <a href="/">homepage</a></p>
        </div>
    </div>
);
}

export default NotFound;