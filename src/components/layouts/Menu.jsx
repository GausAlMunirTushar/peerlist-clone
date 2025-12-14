import { Link } from "react-router";

const Menu = () => {
	return (
		<ul className="flex gap-4">
			<li>
				<Link to={"/scroll"}>Scroll</Link>
			</li>
			<li>
				<Link to={"/jobs"}>Jobs</Link>
			</li>
			<li>
				<Link to={"/"}>Lunchpad</Link>
			</li>
		</ul>
	);
};

export default Menu;
