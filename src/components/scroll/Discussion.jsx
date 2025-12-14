import Avatar from "../ui/Avatar";

const Discussion = () => {
	return (
		<section className="p-4">
			<div className="flex items-center gap-2">
				<Avatar />
				<span>Al Munir </span>
			</div>
			<div className="pl-8">
				<div>
					<p className="text-sm">How to learn React in 2024?</p>
				</div>
				<div className="text-xs text-gray-500">2 hours ago</div>
			</div>
		</section>
	);
};

export default Discussion;
