const Button = ({ children }) => {
	return (
		<button className="bg-green-500 text-white w-full px-4 py-1 rounded-lg text-md font-semibold">
			{children}
		</button>
	);
};

export default Button;
