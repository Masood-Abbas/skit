
import Footer from "../../../components/Footer/Footer";
import Navbar from "../../../components/navbar/Navbar";



export default function RootLayout({ children }) {
  return (
    <>
      <Navbar
        bgColor={"bg-black"}
        textColor={"text-white"}
        dropdownColor={"bg-[#1a1b1e]"}
        bgbtn={"bg-white"}
        btntxt={"text-black"}
        rightbgcolor={"bg-[#0e0f1166]"}
        hoverDrop={"hover:bg-[#0E0F11]"}
      />
      {children}
      <Footer
        bgColor={"bg-black"}
        textColor={"text-white"}
        bgbtn={"bg-white"}
        btntxt={"text-black"}
      />
    </>
  );
}
