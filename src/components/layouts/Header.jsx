import { Link } from "react-router";
import Logo from "../ui/Logo";
import Menu from "./Menu";

const Header = () => {
	return (
		<header className="max-w-3xl mx-auto py-3 flex justify-between items-center">
			<Logo />
			<Menu />
			<div className="flex gap-3 items-center">
				<button className="border border-gray-300 px-3 py-1 rounded-xl">
					<Link to={"/login"}>Sign In</Link>
				</button>
				<button className="bg-green-500 text-white border border-green-500 px-3 py-1 rounded-xl">
					<Link to={"/register"}>Register</Link>
				</button>
			</div>
		</header>
	);
};

export default Header;
