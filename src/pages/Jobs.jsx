import Sidebar from "../components/layouts/Sidebar";

const JobsPage = () => {
	return (
		<main className="w-full flex">
			<section className="min-w-60 border-r border-gray-200 py-4 min-h-screen">
				<Sidebar />
			</section>
		</main>
	);
};

export default JobsPage;
