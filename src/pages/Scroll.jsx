import Sidebar from "../components/layouts/Sidebar";
import SidebarNav from "../components/layouts/SidebarNav";

const ScrollPage = () => {
	return (
		<main className="">
			<section className="max-w-60 border-r border-gray-300 py-4 min-h-screen mx-4">
				<Sidebar />
				<SidebarNav />
			</section>
		</main>
	);
};

export default ScrollPage;
