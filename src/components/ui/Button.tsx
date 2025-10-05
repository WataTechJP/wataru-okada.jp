import React from "react";

const Button = () => {
  return (
    <button className="bg-transparent text-[#ffa260] border-2 border-solid border-[#ffa260] px-8 py-4 text-base transition-all duration-250 hover:border-[#5cff67] hover:text-[#5cff67] hover:shadow-[0_0.5em_0.5em_-0.4em_#5cff67] hover:translate-y-[-0.25em] hover:cursor-pointer">
      {children}
    </button>
  );
};

export default Button;

{
  /* <a href="/about">
  <button className="bg-transparent text-[#ffa260] border-2 border-solid border-[#ffa260] px-8 py-4 text-base transition-all duration-250 hover:border-[#f1ff5c] hover:text-white hover:shadow-[0_0.5em_0.5em_-0.4em_#f1ff5c] hover:translate-y-[-0.25em] hover:cursor-pointer">
    More About Me
  </button>
</a>; */
}
