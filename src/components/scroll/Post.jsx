import { PiUserCircleDashedThin } from "react-icons/pi";
import {
	CiVideoOn,
	CiBoxList,
	CiImageOn,
	CiBookmarkCheck,
} from "react-icons/ci";

const Post = () => {
	return (
		<section className="w-full flex flex-col p-4 border-b border-gray-200">
			<div className="flex items-center gap-4">
				<PiUserCircleDashedThin size={30} />
				<span>What are you reading?</span>
			</div>
			<div className=" flex items-center justify-between px-4">
				<div className="flex items-center gap-3 my-4">
					<CiImageOn size={22} />
					<CiVideoOn size={22} />
					<CiBoxList size={22} />
					<CiBookmarkCheck size={22} />
				</div>
				<div>
					<button className="bg-green-600 text-white px-4 py-1 rounded-full">
						Post
					</button>
				</div>
			</div>
		</section>
	);
};

export default Post;
