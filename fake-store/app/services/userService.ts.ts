import axios from "axios";

export interface User {
    id: number,
    username: string,
    email: string,
    password: string
}

export function login({username, password} : {username: string, password: string}) {
    try {
        const credentials = {username: username, password: password}
        const response = axios.post('https://fakestoreapi.com/auth/login', credentials)
        .then((response) => {
            localStorage.setItem("FakeStoreUserLogin", response.data.token)
            console.log(response.data);
            return response.data;
        });
        return response;
    } catch(error) {
        console.error("Error logging in: ", error);
    }
}


export function logout() {
    localStorage.removeItem("FakeStoreUserLogin");
}