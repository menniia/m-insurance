const FormSelect = ({ options, value, onChange, placeholder }) => {
    const selectOptions = options.find((option) => option.value === value);

    return (
        <div className="relative">
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="block appearance-none w-full placeholder-[#E2E8F0] bg-[#FFFFFF] border border-[#E2E8F0] rounded-lg px-4 py-3 pr-8 focus:outline-none focus:ring-2 focus:opacity-50 focus:ring-[#4500FF] transition-all"
            >
                <option value="" disabled selected={!value}>
                    {placeholder}
                </option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>

            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                >
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
            </div>
        </div>
    );
};

export default FormSelect;
