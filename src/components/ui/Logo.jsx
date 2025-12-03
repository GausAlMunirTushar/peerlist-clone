import { Link } from "react-router";

const Logo = () => {
	return (
		<Link to="/">
			<img src="./images/peerlist.svg" alt="Logo" className="h-8 w-38" />
		</Link>
	);
};

export default Logo;
