import react from "react";
import logo from "../assets/images/logo.svg";
import empty from "../assets/images/empty.svg";

export const Error = () => {
  return (
    <div className="relative w-[1440px] bg-[#fbfdfe]">
      <div className="inline-flex items-center absolute top-10 left-[150px]">
        <img className="relative w-[173px] h-8" alt="logo" src={logo} />
        <div className="inline-flex items-center gap-10 relative flex-[0_0_auto]">
          <div className="inline-flex items-center gap-2 relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] text-[#69e07a] font-bold text-lg tracking-[0.18px] leading-[16.2px] whitespace-nowrap">
              Insurance
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col w-[752px] items-center justify-center gap-[50.13px] p-[62.67px] absolute top-[70px] left-[344px] bg-[#fbfdfe] rounded">
        <img className="relative w-[500px] h-[356px]" alt="logo" src={empty} />
        <p className="relative w-fit font-normal text-gray-700 top-[25.1px] tracking-[0] leading-[37.6px] whitespace-nowrap">
          We've encounted a small problem, please refresh
        </p>
        <div className="inline-flex items-center justify-center gap-2 px-6 py-4 relative flex-[0_0_auto] rounded-[14px] ">
          <button className="all-[unset] box-border relative w-fit mt-[-1.00px] font-semibold text-[] text-lg text-center tracking-[-0.18px] leading-[27px] whitespace-nowrap">
            Go back
          </button>
        </div>
      </div>
    </div>
  );
};

export default Error;
