import Navbar from "../components/Navbar";
import CustomCursor from "../components/CustomCursor";

function PublicLayout({ children }) {
  return (
    <>
      <CustomCursor />
      <Navbar />
      {children}
    </>
  );
}

export default PublicLayout;