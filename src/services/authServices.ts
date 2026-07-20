import api from "./servicesProvider";

export const isLoggedIn = async () => {
    try {
        const resp = await api.get("/users/is_authenticated");
        return resp.data.is_authenticated;
    } catch (error) {
        return false;
    }
}