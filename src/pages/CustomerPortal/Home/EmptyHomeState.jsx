import { Files } from "@phosphor-icons/react";
import { Link } from "react-router";

const EmptyHomeState = () => {
    return (
        <div className="flex flex-col items-center justify-center mt-10 py-16 px-4 bg-[#F7F7F7] rounded-lg border-t-2 border-[#212121]">
            <div className="mb-4">
                <Files size={128} className="text-[#E2E8F0]" />
            </div>
            <p className="text-[#94A3B8] font-bold leading-[90%] text-sm">
                NO POLICY AT THE MOMENT
            </p>
            <div className="space-x-4 mt-6">
                <Link
                    to="/get-a-quote"
                    className="border border-[#212121] font-semibold text-[#212121] px-6 py-3 leading-[100%] tracking-[1%] rounded-3xl"
                >
                    GET A QUOTE
                </Link>
                <Link
                    to="/renew"
                    className="bg-[#4500FF] font-semibold text-[#FFFFFF] px-6 py-3 leading-[100%] tracking-[1%] rounded-3xl"
                >
                    RENEW
                </Link>
            </div>
        </div>
    );
};

export default EmptyHomeState;
