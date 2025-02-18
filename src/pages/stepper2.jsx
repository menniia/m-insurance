import { Mail, Phone } from "lucide-react";
5;
const Step2 = () => {
  return (
    <div className="flex flex-col items-start justify-center gap-6 p-4 relative self-stretch w-full flex-[0_0_auto] rounded-md border border-solid border-[#f4f4f4]">
      <div className="inline-flex flex-col items-center justify-center gap-6 px-3 py-4 relative flex-[0_0_auto] bg-[#f9f9f9] rounded">
        <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans-Regular',Helvetica] font-normal text-gray-400 text-sm tracking-[0.21px] leading-[14px] whitespace-nowrap">
          Personal Details
        </div>
      </div>
      <div className="flex items-start gap-4 relative w-full flex-wrap">
        {/* First Column: Value of vehicle */}
        <div className="flex-col flex-1 grow flex relative">
          <div className="flex flex-col items-start gap-1.5 w-full">
            <div className="flex items-center gap-2 w-full">
              <p className="w-fit mt-[-1.00px] font-medium text-sm leading-[19.6px] whitespace-nowrap">
                <span className="text-[#212121]">First Name</span>
                <span className="text-[#f04437]">*</span>
              </p>
            </div>

            <div className="flex items-center rounded-lg w-full">
              <input
                type="text"
                placeholder="First Name"
                className="w-full pl-3 pr-10 py-3 text-base text-gray-900 bg-white border border-gray-300 rounded-lg focus:outline-none "
              />
            </div>
          </div>
        </div>

        {/* Second Column: Cubic Capacity (CC) */}
        <div className="flex-col flex-1 grow flex relative">
          <div className="flex items-center gap-2 w-full">
            <p className="w-fit mt-[-1.00px] font-medium text-sm leading-[19.6px] whitespace-nowrap">
              <span className="text-[#212121]">Last Name</span>
              <span className="text-[#f04437]">*</span>
            </p>
          </div>

          <div className="mt-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Last Name"
                className="w-full pl-3 pr-10 py-3 text-base text-gray-900 bg-white border border-gray-300 rounded-lg focus:outline-none "
              />
            </div>
          </div>
        </div>
      </div>
      <div className="self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative">
        <div className="gap-1.5 self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative">
          <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
              <p className="w-fit mt-[-1.00px] font-medium text-sm leading-[19.6px] whitespace-nowrap">
                <span className="text-[#212121]">Phone Number</span>

                <span className="text-[#f04437]">*</span>
              </p>
            </div>

            <div className="relative w-full">
              <Phone
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="+233xxxxxxxx"
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative">
        <div className="gap-1.5 self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative">
          <div className="flex flex-col items-start gap-1.5 relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
              <p className="w-fit mt-[-1.00px] font-medium text-sm leading-[19.6px] whitespace-nowrap">
                <span className="text-[#212121]">Email Address</span>

                <span className="text-[#f04437]">*</span>
              </p>
            </div>

            <div className="relative w-full">
              <Mail
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Enter your email"
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:border-gray-300 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Step2;
