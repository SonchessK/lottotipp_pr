"use client";
import * as React from "react";
import styles from "../../components/main.module.css";

export function LeaderboardItem({ name, score, company, maxWidth = "max-w-[326px]" }) {
  return (
    <div data-component="rankedUser" className={`flex mt-3.5 w-full flex-1 tracking-wide`}>
      <div className={styles.LeaderboardItem}>
        <div className="z-9 -mt-2">
          {name}  {company && <span className="text-sm font-normal">({company})</span>}
        </div>
        
      </div>
      <div className="flex flex-col justify-center items-center px-5 text-base leading-none whitespace-nowrap rounded-full  bg-[#D9D9D9] text-[#00391E] h-[57px] w-[57px]">
        <div>{score}</div>
      </div>
    </div>
  );
}

