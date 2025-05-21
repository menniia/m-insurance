import { Envelope, MapPin, Phone } from "@phosphor-icons/react";
// import logo from "../assets/images/logo.svg";
import image14 from "../../assets/images/image14.png";

const AgentSidebar = () => {
    return (
        <div className="flex flex-col w-full items-start gap-[18px] p-[7.5px] border-[0.75px] border-solid border-[#F4F4F4] rounded-[3px]">
            <div className="w-full flex items-center justify-center gap-[7.5px]">
                <h2 className="text-[#212121] font-bold text-lg tracking-[-1.5%] leading-[120%]">
                    Online Agent
                </h2>
            </div>

            <div className="w-full aspect-[4/3] bg-[#F4F4F4] rounded-[3px] overflow-hidden">
                <img
                    src={image14}
                    alt="Customer Service Agent"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="w-full flex flex-col items-center gap-[18px] p-[18px] bg-[#F7F7F7] rounded-[3px]">
                <h3 className="text-[#212121] font-semibold text-sm leading-[100%] tracking-[1.5%]">
                    Talk to us
                </h3>

                <div className="w-full flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                        <MapPin size={12} />
                        <p className="text-xs text-[#000000] font-medium leading-[100%] tracking-[1.5%]">
                            No. 5 Sam Nujoma Close North Ridge, Accra
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <Phone size={12} />
                        <p className="text-xs text-[#000000] font-medium leading-[100%] tracking-[1.5%]">
                            +233 (0) 548 972 072
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <Envelope size={12} />
                        <a
                            href="mailto:info@mojo-pay.com"
                            className="text-xs text-[#000000] font-medium leading-[100%] tracking-[1.5%] underline"
                        >
                            info@mojo-pay.com
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AgentSidebar;
