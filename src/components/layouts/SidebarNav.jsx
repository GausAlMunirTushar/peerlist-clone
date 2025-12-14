import { Link } from "react-router";
import { TbSmartHome } from "react-icons/tb";
import { IoRocketOutline } from "react-icons/io5";
import { HiOutlinePencilSquare } from "react-icons/hi2";
import { BsBagCheck } from "react-icons/bs";
import { CiSearch } from "react-icons/ci";

const navItems = [
	{
		name: "Home",
		path: "/",
		icon: <TbSmartHome size={24} />,
	},
	{
		name: "Lunchpad",
		path: "/lunchpad",
		icon: <IoRocketOutline size={24} />,
	},
	{
		name: "Articles",
		path: "/articles",
		icon: <HiOutlinePencilSquare size={24} />,
	},
	{
		name: "Jobs",
		path: "/jobs",
		icon: <BsBagCheck size={24} />,
	},
	{
		name: "Search",
		path: "/search",
		icon: <CiSearch size={24} />,
	},
];

const SidebarNav = () => {
	return (
		<nav className="my-4 ml-2">
			{navItems.map((item) => (
				<Link
					to={item.path}
					key={item.name}
					className="flex items-center gap-3 p-2 mb-2 text-gray-700 hover:bg-gray-200 rounded"
				>
					<span className="">{item.icon}</span>
					<span className="text-xl">{item.name}</span>
				</Link>
			))}
		</nav>
	);
};

export default SidebarNav;
