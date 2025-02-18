import React, { useEffect, useState } from "react";
import activa from '../assets/images/activa.png';
import done from '../assets/images/donewel.png';
import enter from '../assets/images/enterprise.png';
import ghana from '../assets/images/assurance.png';
import holland from '../assets/images/holland.png';
import salm from '../assets/images/sanlam.png';
import star from '../assets/images/star.png';
import sunu from '../assets/images/sunu.png';
import vangurd from '../assets/images/vangurd.png'
import { useNavigate } from "react-router-dom";


const ProcessQuote = () => {
     const navigate = useNavigate();
     const handlepaymentformsRedirect = () => {
        navigate("/momo-payment");
      };
    return (
        <div className="flex flex-col w-[1440px] IT gap-2.5 px-10 py-[38px] relative bg-[#fbfdfe]">
        <div className="flex-col items-center gap-4 px-4 py-6 bg-[#ffffff] rounded-2xl border border-solid border-[#efede9] flex relative self-stretch w-full flex-[0_0_auto]">
          <div className="flex h-[284px] items-start gap-6 pt-0 pb-2 px-0 relative self-stretch w-full bg-[#f7f7f7] rounded-lg border border-solid border-[#f4f4f4]">
            <div className="gap-6 flex-1 grow flex flex-col items-start justify-center p-4 relative rounded-md">
              <div className="inline-flex flex-col items-center justify-center gap-6 p-2 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-400 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                  Personal Details
                </div>
              </div>
  
              <div className="flex-col items-start gap-2 flex relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    First Name:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      Godfred
                    </div>
                  </div>
                </div>
  
                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Last Name:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      Davidson
                    </div>
                  </div>
                </div>
  
                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Mobile Number:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      +233 205849417
                    </div>
                  </div>
                </div>
  
                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Email Address
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      godfred.davidson@mojo-pay.com
                    </div>
                  </div>
                </div>
              </div>
            </div>
  
            <div className="w-[451px] gap-3 flex flex-col items-start justify-center p-4 relative rounded-md">
              <div className="inline-flex flex-col items-center justify-center gap-6 p-2 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-400 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                  Vehicle Details
                </div>
              </div>
  
              <div className="flex-col items-start gap-2 flex relative self-stretch w-full flex-[0_0_auto]">
                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Usage:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      TAXI
                    </div>
                  </div>
                </div>
  
                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Value of Vehicle:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="self-stretch mt-[-1.00px] text-gray-600 text-xs tracking-[0.12px] leading-[16.8px] relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                      GBP 20,000
                    </div>
                  </div>
                </div>
  
                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Cubic Capacity:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      {" "}
                      150
                    </div>
                  </div>
                </div>
  
                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Registration Number:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      godfred.davidson@mojo-pay.com
                    </div>
                  </div>
                </div>
  
                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Year of Manufacture:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="self-stretch [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px] relative mt-[-1.00px]">
                      2024
                    </div>
                  </div>
                </div>
  
                <div className="inline-flex items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Number of Seats:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="self-stretch [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px] relative mt-[-1.00px]">
                      5
                    </div>
                  </div>
                </div>
              </div>
            </div>
  
            <div className="gap-3 flex-1 grow flex flex-col items-start justify-center p-4 relative rounded-md">
              <div className="inline-flex flex-col items-center justify-center gap-6 p-2 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-400 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                  Coverage
                </div>
              </div>
  
              <div className="flex-col items-start gap-2 flex relative self-stretch w-full flex-[0_0_auto]">
                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Cover Period:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      {" "}
                      FULL YEAR
                    </div>
                  </div>
                </div>
  
                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    No Claim Discount:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      -
                    </div>
                  </div>
                </div>
  
                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    TPPDL:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="self-stretch [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px] relative mt-[-1.00px]">
                      6000
                    </div>
                  </div>
                </div>
  
                <div className="flex self-stretch w-full items-start gap-1.5 relative flex-[0_0_auto]">
                  <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-xs tracking-[-0.12px] leading-[16.8px] whitespace-nowrap">
                    Buy Back Excess:
                  </div>
  
                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative self-stretch mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-gray-600 text-xs tracking-[0.12px] leading-[16.8px]">
                      No
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          <div className="flex-col items-start gap-10 pt-4 pb-6 px-4 flex relative self-stretch w-full flex-[0_0_auto]">
            <header className="inline-flex items-center gap-4 relative flex-[0_0_auto] bg-transparent">
              <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Bold',Helvetica] font-bold text-mojoprimarydark-text text-2xl tracking-[-0.36px] leading-[28.8px] whitespace-nowrap">
                Buy a premium
              </div>
            </header>
  
            <div className="items-start gap-10 flex relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <img
                    className="relative w-[104px] h-10 object-cover"
                    alt="Text"
                    src={activa}
                  />
  
                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Activa International Insurance Ghana
                  </div>
                </div>
  
                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div onClick={handlepaymentformsRedirect} className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div onClick={handlepaymentformsRedirect} className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div onClick={handlepaymentformsRedirect} className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
  
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={done}
                    />
                  </div>
  
                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Donewell Insurance Company Limited
                  </div>
                </div>
  
                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap">
                        18,000
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
  
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={enter}
                    />
                  </div>
  
                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Enterprise Insurance Ghana
                  </div>
                </div>
  
                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
  
            <div className="items-start gap-10 flex relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={ghana}
                    />
                  </div>
  
                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Ghana Union Assurance
                  </div>
                </div>
  
                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
  
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={holland}
                    />
                  </div>
  
                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Hollard Ghana
                  </div>
                </div>
  
                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
  
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={salm}
                    />
                  </div>
  
                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Sanlam Insurance
                  </div>
                </div>
  
                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
  
            <div className="items-start gap-10 flex relative self-stretch w-full flex-[0_0_auto]">
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={star}
                    />
                  </div>
  
                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Star Assurance Ghana
                  </div>
                </div>
  
                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
  
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={sunu}
                    />
                  </div>
  
                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Sunu Assurances Ghana
                  </div>
                </div>
  
                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
  
              <div className="flex flex-col items-start gap-6 pl-10 pr-6 py-6 relative flex-1 grow bg-[#f7f7f7] rounded border-t-2 [border-top-style:solid] border-mojoprimarydark-text">
                <div className="inline-flex flex-col items-start justify-center gap-3 relative flex-[0_0_auto]">
                  <div className="inline-flex items-center gap-5 p-3 relative flex-[0_0_auto] bg-[#f9f9f9] rounded-lg border border-solid border-gray-200">
                    <img
                      className="relative w-[104px] h-10 object-cover"
                      alt="Image"
                      src={vangurd}
                    />
                  </div>
  
                  <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Medium',Helvetica] font-medium text-mojoprimarydark-text text-base text-center tracking-[0.24px] leading-[22.4px] whitespace-nowrap">
                    Vanguard Assurance Company Limited
                  </div>
                </div>
  
                <div className="flex flex-col items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <p className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      THIRD PARTY, FIRE &amp; THEFT
                    </p>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
  
                  <div className="flex items-center justify-between px-6 py-4 relative self-stretch w-full flex-[0_0_auto] bg-white rounded-lg shadow-elevated">
                    <div className="relative w-fit [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-slate-600 text-xs tracking-[0.18px] leading-3 whitespace-nowrap">
                      COMPREHENSIVE
                    </div>
  
                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <div className="w-fit text-mojoprimarydark-text text-base tracking-[0.16px] leading-[22.4px] whitespace-nowrap relative [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold">
                        GHS
                      </div>
  
                      <div className="w-fit [font-family:'Plus_Jakarta_Sans-ExtraBold',Helvetica] font-extrabold text-mojoprimarydark-text text-xl tracking-[0.20px] leading-[28.0px] whitespace-nowrap relative mt-[-1.00px]">
                        1200
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          <div className="inline-flex items-center justify-center gap-2 px-6 py-4 relative flex-[0_0_auto] rounded-[14px]">
            <button className="all-[unset] box-border relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-mojoprimarydark-text text-lg text-center tracking-[-0.18px] leading-[27px] whitespace-nowrap">
              Buy later
            </button>
          </div>
  
          <div className="inline-flex items-center justify-center gap-2 px-4 py-3 absolute top-[184px] left-[1190px] bg-mojoprimarydark-text rounded-3xl shadow-elevated">
            <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-SemiBold',Helvetica] font-semibold text-mojoprimarywhite-sand text-sm text-center tracking-[-0.14px] leading-[14px] whitespace-nowrap">
              Change Quote
            </div>
          </div>
        </div>
      </div>
  
    );
};

export default ProcessQuote;