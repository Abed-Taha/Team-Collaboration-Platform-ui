import api from "./servicesProvider";

export const isLoggedIn = async () => {
    try {
        const resp = await api.get("/users/is_authenticated");
        return resp.data.is_authenticated;
    } catch (error) {
        return false;
    }
}

export interface RegisterPayload {
    name: string;
    age: number;
    email: string;
    password: string;
    company_name: string;
    region: string;
}

export const register = async (payload: RegisterPayload) => {
    const resp = await api.post("/user/register", payload);
    return resp.data;
}