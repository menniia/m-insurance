import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import InsurancePage from "./pages/InsurancePage";
import BlogPage from "./pages/BlogPage";
import Login from "./pages/loginPage";
import SignUp from "./pages/signupPage";
// import Getquote from "./pages/getaquotePage";
import Forgot from "./pages/forgetpasswordPage";
import ChangePass from "./pages/changepassword";
import CheckPolicy from "./pages/CheckPolicy";
import ProcessQuote from "./pages/processquotePage";
import MomoPaymentForm from "./pages/momoPayment/MomoPaymentForm";
import OTPConfirmation from "./pages/momoPayment/OTPConfirmation";
import PaymentCheckOut from "./pages/momoPayment/PaymentCheckOut";
import PaymentMessage from "./pages/momoPayment/PaymentMessage";
import PaymentError from "./pages/momoPayment/PaymentError";
// import Home from "./pages/homepage";
import Error from "./pages/404";
import QuotePage from "./pages/GetAQuote/QuotePage";
import TermsAndConditions from "./pages/TermsandConditions";
import ScrollToTop from "./components/ScrollToTop";
import ClaimsCenter from "./pages/CustomerPortal/Claims/ClaimsCenter";
import Home from "./pages/CustomerPortal/Home/Home";
import PaymentsCenter from "./pages/CustomerPortal/PaymentsCenter/PaymentsCenter";
import Documents from "./pages/CustomerPortal/DocumentsPage/Documents";
import Settings from "./pages/CustomerPortal/Settings";

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<InsurancePage />} />
                <Route path="/blog-page" element={<BlogPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />
                {/* <Route path="/getquote" element={<Getquote />} /> */}
                <Route path="/forgetpass" element={<Forgot />} />
                <Route path="/changepass" element={<ChangePass />} />
                <Route path="/check-policy" element={<CheckPolicy />} />
                <Route path="/process-quote" element={<ProcessQuote />} />
                <Route path="/momo-payment" element={<MomoPaymentForm />} />
                <Route path="/otp-confirmation" element={<OTPConfirmation />} />
                <Route path="/payment-checkout" element={<PaymentCheckOut />} />
                <Route path="/payment-message" element={<PaymentMessage />} />
                <Route path="/payment-error" element={<PaymentError />} />
                <Route path="/settings" element={<Settings />} />
                {/* <Route path="/home" element={<Home />} /> */}

                {/* try new get quote */}
                <Route path="/get-a-quote" element={<QuotePage />} />

                <Route
                    path="/terms-and-conditions"
                    element={<TermsAndConditions />}
                />

                <Route
                    path="/customer-portal/claims-center"
                    element={<ClaimsCenter />}
                />
                <Route
                    path="/customer-portal/payments-center"
                    element={<PaymentsCenter />}
                />

                <Route
                    path="/customer-portal/documents"
                    element={<Documents />}
                />
                <Route path="/customer-portal" element={<Home />} />

                <Route path="/404" element={<Error />} />

                {/* 404 Page for undefined routes */}
                <Route path="*" element={<Error />} />
            </Routes>
        </Router>
    );
}

export default App;
