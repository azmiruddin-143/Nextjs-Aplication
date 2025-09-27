
import Image from "next/image";
import nextImage from "./../../assets/nextjs-logo.png"

const HomePage = () => {
  return (
    <div className="bg-red-600 py-40">
      <h1 className="flex text-5xl pb-4 justify-center align-middle mx-auto">Next JS Home Page </h1>

      <div className="flex justify-center">
        <Image src={nextImage}></Image>
      </div>
    </div>
  );
};

export default HomePage;