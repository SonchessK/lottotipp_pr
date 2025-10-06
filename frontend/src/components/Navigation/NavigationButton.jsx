"use client";
import * as React from "react";


const NavigationButton = ({ imageUrl, altText }) => {
  return (
    <button
      className="flex justify-center items-center w-12 h-12 bg-amber-300"
      aria-label={altText}
    >
      <div className="flex justify-center items-center rounded-[100px]">
        <div className="flex justify-center items-center p-2">
          <img src={imageUrl} alt={altText} className="w-[24px] h-[24px]" />
        </div>
      </div>
 
  
   
    </button>
  );
};

export default NavigationButton;

