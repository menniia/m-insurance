import CustomerPortalHeader from "../CustomerPortalHeader";
import Navigation from "../Navigation";

const Documents = () => {
    return (
        <div className="min-h-screen flex flex-col bg-[#FFFFFF]">
            <CustomerPortalHeader />
            <main>
                <Navigation activeTab="documents" />
            </main>
        </div>
    );
};

export default Documents;
