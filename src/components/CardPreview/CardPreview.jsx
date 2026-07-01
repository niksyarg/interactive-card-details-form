import React from 'react';

const CardPreview = ({ values }) => {
  return (
    <div className="cards-wrapper">

      <div className="card-front">
        <div className="card-logos">
          <span className="circle-fill"></span>
          <span className="circle-outline"></span>
        </div>
        
        <h2 className="card-number-display">
          {values.number || "0000 0000 0000 0000"}
        </h2>
        
        <div className="card-info-flex">
          <p className="card-holder-display">
            {values.name || "JANE APPLESEED"}
          </p>
          <p className="card-date-display">
            {values.mm || "00"}/{values.yy || "00"}
          </p>
        </div>
      </div>

     
      <div className="card-back">
        <span className="card-cvc-display">
          {values.cvc || "000"}
        </span>
      </div>
    </div>
  );
};

export default CardPreview;