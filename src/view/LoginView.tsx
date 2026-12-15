import LoginForm from "@/components/login/LoginForm";
import "@/assets/LoginView.css";

const LoginView = () => {
    return (
        <>
            <section className="panel-left w-1/2 h-full bg-(--bg-dark) text-(--text) flex items-center justify-center"></section>
            <LoginForm />

            <section className="panel-right w-1/2 h-full bg-(--bg-dark) text-(--text) flex items-center justify-center"></section>
        </>
    );
};

export default LoginView;
