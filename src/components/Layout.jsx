// components/Layout.js
import Header from "./Header";
import Footer from "./Footer";
import { Outlet, useLocation } from "react-router-dom";

export default function Layout() {
  const location = useLocation();
  // Hide footer on auth-style pages where the page already takes full viewport.
  const hideFooter = ["/", "/login", "/signup"].includes(location.pathname);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      {!hideFooter && <Footer />}
    </>
  );
}
