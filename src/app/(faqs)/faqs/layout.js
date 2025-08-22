
import Footer from "../../../components/Footer/Footer";
import Navbar from "../../../components/navbar/Navbar";



export default function RootLayout({ children }) {
  return (
    <>
      <Navbar hoverDrop={"hover:bg-[#EBEBEB66]"} mobilebg={"bg-white"} mobiletext={"text-black"} />
      {children}
      <Footer bgColor={"bg-[#f9f9f9]"}/>
    </>
  );
}
