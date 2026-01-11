import React from "react";
import MainLayout from "./MainLayout";

const Footer = () => {
  return (
    <MainLayout>
     <footer className="fixed bottom-0 left-0 w-full h-[56px] bg-sky-500 flex items-center justify-center text-sm text-black-1000">
      ทุกการเดินทาง คือความทรงจำที่สวยงาม <br />
      ทิตยา มณีโชติ
    </footer>
    </MainLayout>

  );
};

export default Footer;