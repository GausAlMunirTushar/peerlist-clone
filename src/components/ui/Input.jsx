import React from "react";

const Input = ({ label, type, placeholder }) => {
	return (
		<div>
			<label className="block mb-1 font-medium">{label}</label>
			<input
				type={type}
				className="border border-gray-300 w-full px-2 py-1 rounded-lg focus:outline-none"
				placeholder={placeholder}
			/>
		</div>
	);
};

export default Input;
