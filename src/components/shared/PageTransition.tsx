import { ViewTransition } from "react";

const PageTransition = ({ children }: { children: React.ReactNode }) => {
    return (
        <ViewTransition
            enter={{ "nav-forward": "page-from-right", "nav-back": "page-from-left", default: "page-in" }}
            exit={{ "nav-forward": "page-to-left", "nav-back": "page-to-right", default: "page-out" }}
            default="none"
        >
            {children}
        </ViewTransition>
    );
};

export default PageTransition;
