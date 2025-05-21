import Navbar from "../components/Navbar";

const Error = () => {
    return (
        <div>
            <Navbar />
            <section className="min-h-screen max-w-[1440px] mx-auto">
                <div className="max-w-[752px] flex flex-col text-center gap-12 mx-auto p-[62px]">
                    <div className="max-w-[500px] mx-auto">
                        <img src="/images/Empty.svg" alt="Error Image" />
                    </div>
                    <div>
                        <p className="font-display text-base sm:text-[22px] leading-7 text-[#334155]">
                            You encountered a missing page, please go back or
                            try again
                        </p>
                    </div>
                    <div>
                        <button
                            onClick={() => window.history.back()}
                            className="font-display text-lg py-2 px-5 leading-7 text-[#212121] cursor-pointer bg-[#F3EEFF] font-semibold rounded-lg hover:bg-indigo-200 transition-colors duration-300"
                            aria-label="Inaccessible page, go back"
                        >
                            Go back
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Error;
