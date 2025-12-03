import RegisterForm from "../components/form/RegisterForm";
import Header from "../components/layouts/Header";

const Register = () => {
	return (
		<div>
			<Header />
			<div className="max-w-xs h-[90vh] mx-auto py-10">
				<RegisterForm />
			</div>
		</div>
	);
};

export default Register;
