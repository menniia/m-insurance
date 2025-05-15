const FormButton = ({ children, onClick, variant, disabled = false }) => {
    const baseClasses =
        "flex items-center justify-center gap-2 px-6 py-5 rounded-3xl font-semibold text-lg text-center tracking-[-1.5%] leading-[18px] transition-all duration-200 whitespace-nowrap flex-1";

    const variantClasses = {
        primary: disabled
            ? "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed"
            : "bg-[#4500FF] text-[#FFFFFF] hover:bg-[#592dcf] active:bg-[#3FB253]",
        secondary:
            "bg-[#FBFDFE] text-[#212121] border border-solid border-[#F1F5F9] hover:bg-gray-50",
        submit: disabled
            ? "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed"
            : "bg-[#4500FF] text-[#FFFFFF] hover:bg-[#3700CC] active:bg-[#2900A3]",
    };
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`${baseClasses} ${variantClasses[variant]}`}
        >
            {children}
        </button>
    );
};

export default FormButton;
