import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="flex items-center  justify-between px-10 py-7 bg-gray-300 text-black">
      <Link to={"/"} className=" text-2xl  flex gap-10 items-center font-bold">
        Sheryians
      </Link>
      <div className="flex item-center gap-20 font-bold  underline">
        <Link to={"/"}>Home</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/contact"}>Contact</Link>
        <Link to={"/product"}>Product</Link>
      </div>
    </div>
  );
};

export default Header;
