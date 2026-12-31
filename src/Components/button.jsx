
import React from 'react';

const Button = ({ label }) => {
    const baseclass = "px-4 py-2 text-red-600 bg-red-300 rounded-lg";

    return (
        <button className={baseclass}>
            {label}
        </button>
    );
};

export default Button;


// 2. How Props work
// Parent Component – App.jsx

// Passes label="Primary"

// Child Component – Button.jsx

// Receives label using { label }

// Output
// Primary

// Secondary