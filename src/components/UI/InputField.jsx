import React from "react";

const InputField = ({ label, error, touched, ...props}) =>{
    return (
        <div className="form-control">
            <label className="input-label">{label}</label>
            <input 
            className={`input-field ${touched && error ? 'input-error' : ''}`}
            {...props}
            />
            {touched && error && <p className="error-text">{error}</p>}
        </div>
    );
};

export default InputField;

