import {
    Books,
    CheckFat,
    Clock,
    PencilLine,
    ThumbsDown,
    ThumbsUp,
} from "@phosphor-icons/react";

const StatusCard = ({ counts, onStatusClick, activeStatus }) => {
    const cards = [
        {
            id: "APPROVED",
            count: counts.APPROVED,
            label: "APPROVED",
            icon: <ThumbsUp size={16} />,
            bgColor: "bg-[#F0FDFA]",
            borderColor: "border-[#CCFBF1]",
            textColor: "text-[#0D9488]",
            badgeBg: "bg-[#2DD4BF]",
            ringColor: "ring-teal-100",
        },
        {
            id: "PAID",
            count: counts.PAID,
            label: "PAID",
            icon: <CheckFat size={16} />,
            bgColor: "bg-[#ECFDF5]",
            borderColor: "border-[#D1FAE5]",
            textColor: "text-[#064E3B]",
            badgeBg: "bg-[#34D399]",
            ringColor: "ring-green-400",
        },
        {
            id: "PENDING",
            count: counts.PENDING,
            label: "PENDING",
            icon: <Clock size={16} />,
            bgColor: "bg-[#FEFCE8]",
            borderColor: "border-[#FEF9C3]",
            textColor: "text-[#713F12]",
            badgeBg: "bg-[#EAB308]",
            ringColor: "ring-yellow-100",
        },
        {
            id: "REJECTED",
            count: counts.REJECTED,
            label: "REJECTED",
            icon: <ThumbsDown size={16} />,
            bgColor: "bg-[#FEF2F2]",
            borderColor: "border-[#FEE2E2]",
            textColor: "text-[#7F1D1D]",
            badgeBg: "bg-[#DC2626]",
            ringColor: "ring-red-100",
        },
        {
            id: "DRAFTS",
            count: counts.DRAFTS,
            label: "DRAFTS",
            icon: <PencilLine size={16} />,
            bgColor: "bg-[#FFFFFF]",
            borderColor: "border-[#F1F5F9]",
            textColor: "text-[#212121]",
            badgeBg: "bg-[#94A3B8]",
            ringColor: "ring-gray-100",
        },
    ];

    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-[#FFFFFF] border border-[#EFEDE9] rounded-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
                {cards.map((card) => (
                    <button
                        key={card.id}
                        onClick={() => onStatusClick(card.id)}
                        className={`${card.bgColor} ${
                            card.borderColor
                        } border rounded-lg overflow-hidden ${
                            activeStatus === card.id
                                ? `ring-2 ${card.ringColor}`
                                : ""
                        }`}
                    >
                        <div className="flex flex-col items-center p-3">
                            <span
                                className={`${card.textColor} text-2xl font-extrabold leading-[140%] tracking-[1%]`}
                            >
                                {card.count}
                            </span>
                        </div>
                        <div
                            className={`${card.badgeBg} w-full flex items-center justify-center gap-2 px-4 py-2`}
                        >
                            <span className="text-[#FFFFFF] text-xs font-bold leading-[90%] -tracking-[1.5%]">
                                {card.label}
                            </span>
                            <span className="text-[#FFFFFF]">{card.icon}</span>
                        </div>
                    </button>
                ))}

                <div className="lg:col-span-1 bg-[#F7F7F7] rounded-lg border border-[#FFFFFF] p-4">
                    <div className="flex items-center gap-2 mb-2">
                        <Books size={16} className="text-[#94A3B8]" />
                        <span className="font-semibold text-sm text-[#94A3B8] leading-[100%] tracking-[1.5%]">
                            Resource
                        </span>
                    </div>
                    <a
                        href="#"
                        className="text-[#475569] underline font-medium leading-[150%] text-xs tracking-[1.5%]"
                    >
                        How to submit a claim
                    </a>
                </div>
            </div>
        </div>
    );
};

export default StatusCard;
