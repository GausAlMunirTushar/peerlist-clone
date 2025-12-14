import Sidebar from "../components/layouts/Sidebar";
import SidebarNav from "../components/layouts/SidebarNav";
import ScrollFeed from "../components/scroll/ScrollFeed";

const ScrollPage = () => {
	return (
		<main className="w-full flex">
			<section className="min-w-60 border-r border-gray-200 py-4 min-h-screen">
				<Sidebar />
				<SidebarNav />
			</section>
			<section className="flex-1">
				<ScrollFeed />
			</section>
		</main>
	);
};

export default ScrollPage;
