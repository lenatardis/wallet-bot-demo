import React from "react";
import {isRouteErrorResponse, useNavigate, useRouteError} from "react-router-dom";
import Button from "../Button";
import styles from "./ErrorPage.module.scss";

// Shown for unknown URLs and for render/chunk-loading errors
// (e.g. an old page's code no longer exists after a new deploy).
const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();
    const notFound = isRouteErrorResponse(error) && error.status === 404;

    return (
        <div className={styles.wrap}>
            <h1>{notFound ? "Page not found" : "Something went wrong"}</h1>
            <p>
                {notFound
                    ? "This page doesn't exist in the demo."
                    : "The page couldn't be loaded. Reloading usually fixes it."}
            </p>
            {notFound
                ? <Button text="Go to main" handleClick={() => navigate("/")}/>
                : <Button text="Reload" handleClick={() => window.location.reload()}/>}
        </div>
    );
};

export default ErrorPage;
