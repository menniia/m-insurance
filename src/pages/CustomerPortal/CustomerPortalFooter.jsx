const CustomerPortalFooter = () => {
    return (
        <footer className="bg-[#FFFFFF] py-6 mt-56 mb-28 border-t-2 border-t-[#EFEDE9]">
            <div className="container mx-auto pt-20 px-4 sm:px-6 lg:px-8">
                <div className="flex items-center font-bold">
                    <span>Powered by</span>
                    <img
                        src="/images/mojoLogo.svg"
                        alt="mojo-logo"
                        className="w-[150px] h-[25px]"
                    />
                </div>
            </div>
        </footer>
    );
};

export default CustomerPortalFooter;
