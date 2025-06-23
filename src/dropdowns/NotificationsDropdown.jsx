import { Bell, Circle } from "@phosphor-icons/react";
import { motion } from "framer-motion";

const NotificationsDropdown = ({
    isOpen,
    onClose,
    notifications,
    onClearAll,
}) => {
    if (!isOpen) return null;

    const hasNotifications = notifications.length > 0;

    const getNotificationsIcon = (type) => {
        return (
            <div className="bg-[#4500FF1A] p-2 rounded-full">
                <Bell size={16} className="text-[#4500FF]" />
            </div>
        );
    };
    return (
        <motion.div
            className="absolute top-full right-0 mt-2 bg-[#FFFFFF] w-[430px] max-h-[706px] rounded-xl overflow-hidden z-50"
            initial={{ scale: 0.9, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -20 }}
            transition={{
                duration: 0.3,
                type: "spring",
                damping: 25,
                stiffness: 300,
            }}
        >
            <div className="p-6 bg-[#F8FAFC]">
                <div className="flex items-center justify-between">
                    <h2 className="font-medium leading-[100%] tracking-[1%]">
                        Inbox
                    </h2>
                    <div className="flex items-center gap-3">
                        {hasNotifications && (
                            <button
                                onClick={onClearAll}
                                className="text-[#94A3B8] hover:text-[#4500FF] leading-[100%] tracking-[1.5%] cursor-pointer transition-colors"
                            >
                                Clear
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="max-h-[626px] overflow-y-auto">
                {hasNotifications ? (
                    <div className="p-6">
                        {notifications.map((notification) => (
                            <motion.div
                                key={notification.id}
                                className="p-3 cursor-pointer border border-[#EFEDE9] rounded-xl mb-2"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex-shrink-0 mt-1">
                                        {getNotificationsIcon(
                                            notification.type
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <p className="font-medium text-sm leading-[140%]">
                                                    {notification.message}
                                                </p>
                                                {notification.details && (
                                                    <p className="font-medium text-sm leading-[140%]">
                                                        {notification.details.includes(
                                                            "denied"
                                                        ) ? (
                                                            <>
                                                                Reason:
                                                                insufficient
                                                                documentation
                                                            </>
                                                        ) : (
                                                            notification.details
                                                        )}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Circle
                                                    size={16}
                                                    className="bg-[#4500FF] text-[#4500FF] rounded-full"
                                                />
                                                <p className="text-xs text-[#94A3B8] font-medium leading-[100%] tracking-[1%]">
                                                    {notification.time}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-16 px-4">
                        <div className="flex items-center border border-[#EFEDE9] rounded-xl gap-6 p-3 mb-2">
                            <div className="bg-[#F1F5F9] p-2 rounded-full">
                                <div className="bg-[#F8FAFC] p-1 rounded-full">
                                    <Bell
                                        size={24}
                                        className="text-[#94A3B8]"
                                    />
                                </div>
                            </div>
                            {/* <p className="bg-black">hello</p> */}
                            <div>
                                <div className="bg-[#F7F7F7] h-6 w-[242px] rounded-lg mb-2" />
                                <div className="bg-[#F7F7F7] h-4 w-[242px] rounded-lg" />
                            </div>
                        </div>

                        <div className="flex items-center border border-[#EFEDE9] rounded-xl gap-6 p-3 mb-6 opacity-40">
                            <div className="bg-[#F1F5F9] p-2 rounded-full">
                                <div className="bg-[#F8FAFC] p-1 rounded-full">
                                    <Bell
                                        size={24}
                                        className="text-[#94A3B8]"
                                    />
                                </div>
                            </div>
                            {/* <p className="bg-black">hello</p> */}
                            <div>
                                <div className="bg-[#F7F7F7] h-6 w-[242px] rounded-lg mb-2" />
                                <div className="bg-[#F7F7F7] h-4 w-[242px] rounded-lg" />
                            </div>
                        </div>
                        <p className="font-medium leading-[150%] text-[#64748B]">
                            No updates yet
                        </p>
                    </div>
                )}
            </div>

            <div className="mb-8 text-center">
                <button
                    onClick={onClose}
                    className="border border-[#F1F5F9] px-8 py-4 cursor-pointer leading-[100%] font-semibold rounded-xl text-sm"
                >
                    Close
                </button>
            </div>
        </motion.div>
    );
};

export default NotificationsDropdown;
