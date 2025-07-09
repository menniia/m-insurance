import { useState } from "react";
import QuickActionsModal from "./QuickActionsModal";
import ClaimsModal from "./ClaimsModal";

const ModalsManager = ({ isQuickActionsOpen, setIsQuickActionsOpen }) => {
    const [isClaimsModalOpen, setIsClaimsModalOpen] = useState(false);

    const handleMakeAClaim = () => {
        // to close the quick actions modal, then open the claims modal to avoid overlay
        setIsQuickActionsOpen(false);
        setIsClaimsModalOpen(true);
    };

    return (
        <>
            <QuickActionsModal
                isOpen={isQuickActionsOpen}
                onClose={() => setIsQuickActionsOpen(false)}
                onMakeAClaim={handleMakeAClaim}
            />
            <ClaimsModal
                isOpen={isClaimsModalOpen}
                onClose={() => setIsClaimsModalOpen(false)}
            />
        </>
    );
};

export default ModalsManager;
