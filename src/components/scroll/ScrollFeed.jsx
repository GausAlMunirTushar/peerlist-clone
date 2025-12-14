import React from "react";
import Post from "./Post";
import Discussion from "./Discussion";

const ScrollFeed = () => {
	return (
		<section className="w-full flex">
			<div className="w-2/3">
				<div className="py-3 border-b border-gray-200">
					<h1 className="text-xl">Scroll</h1>
				</div>
				<div>
					<Post />
				</div>
			</div>
			<div className="w-1/3 border-x border-gray-200">
				<div className="py-3.5 border-b border-gray-200 flex items-center gap-3 justify-center">
					<p className="w-3 h-3 bg-green-500 rounded-full border-2 border-green-400 animate-pulse"></p>
					<h1 className="text-md">Active Dicussions</h1>
				</div>
				<Discussion />
				<Discussion />
				<Discussion />
				<Discussion />
				<Discussion />
			</div>
		</section>
	);
};

export default ScrollFeed;
