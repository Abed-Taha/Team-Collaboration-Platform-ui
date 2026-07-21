import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { routes } from "../routes";
import Register from "../view/forms/Register";


export default function AuthenticatedRoutes({isAuth}: {isAuth: boolean}) {
    const navigate = useNavigate();

    useEffect(() => {
        if(!isAuth && location.pathname !== routes.login && location.pathname !== routes.register) {
            navigate(routes.login);
        }
    }, [isAuth, navigate])

    return (
        <Routes>

            <Route 
                path={routes.dashboard}
                element={<h1>Dashboard</h1>} 
            />
            <Route 
                path={routes.login} 
                element={<h1>Login</h1>} 
            />
            <Route 
                path={routes.register}
                element={<Register />} 
            />
            <Route 
                path={routes.notFound}
                element={<div>404 Not Found</div>} 
            />

        </Routes>
    );
}