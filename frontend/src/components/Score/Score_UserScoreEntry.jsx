"use client";
import * as React from "react";

export function UserScoreEntry({ name, score, isCurrentUser = false }) {
  return (
    <div data-component="UserScoreEntry" className="flex flex-row items-center justify-between py-6 px-6 mt-5 w-full bg-[#D9D9D9]  tracking-wide whitespace-nowrap">
      <div className="text-lg font-bold leading-3 text-center">
        {name}
      </div>
      <div className="flex justify-center items-center self-start px-5 text-base leading-none bg-[#C7DB00] rounded-full h-[57px] w-[57px]">
        <div>{score}</div>
      </div>
    </div>
  );
}
