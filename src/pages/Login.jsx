import LoginForm from "../components/form/LoginForm";
import Header from "../components/layouts/Header";

const Login = () => {
	return (
		<section>
			<Header />
			<div className="max-w-xs h-[90vh] mx-auto py-10">
				<LoginForm />
			</div>
		</section>
	);
};

export default Login;
