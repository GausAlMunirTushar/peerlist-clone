import { FcGoogle } from "react-icons/fc";
import Input from "../ui/Input";
import Button from "../ui/Button";

const RegisterForm = () => {
	return (
		<form className="max-w-xs border border-gray-300 rounded-lg px-4 py-8 ">
			<button className="w-full border border-gray-300 rounded-lg px-4 py-1 mb-2 flex items-center gap-4 ">
				<FcGoogle />
				<p>Continue with Google</p>
			</button>
			<div className="space-y-4">
				<Input
					label={"Email"}
					type="email"
					placeholder={"admin@admin.com"}
				/>
				<Input
					label={"Password"}
					type="password"
					placeholder={"********"}
				/>
			</div>
			<p className="py-1 text-end hover:underline text-sm mb-2 text-gray-400">
				Forgot Password?
			</p>
			<Button>Login</Button>
		</form>
	);
};

export default RegisterForm;
