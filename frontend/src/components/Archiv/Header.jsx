"use client";
import * as React from "react";
import NavigationButton from "../Navigation/NavigationButton";



const Header = () => {
  return (
    <div className=" w-[393] h-[89px] bg-amber-300 ">
      <header className="flex justify-between items-center px-4 w-full bg-amber-300 h-[89px] absolute">
        <NavigationButton
          imageUrl="https://cdn.builder.io/api/v1/image/assets/e407131c6602462c958f2e5436577af8/0a06dbde5b0b8d00342314efc714660a3ce2749b?placeholderIfAbsent=true"
          altText="Menu Icon"
        />
        <h1
          className="text-lg font-bold tracking-wide text-center leading-[60px] text-orange-950"
          style={{ fontFamily: "Prompt" }}
        >
          LottoTipp
        </h1>
        <img
          src="https://cdn.builder.io/api/v1/image/assets/e407131c6602462c958f2e5436577af8/422d160a32f6700f638c38beaddec9b0db49765e?placeholderIfAbsent=true"
          alt="Account Icon"
          className="w-[24px] h-[24px] absolute "
          style={{ left: "359px", top: "54px" }}
        />
      </header>
    </div>
  );
};

export default Header;
