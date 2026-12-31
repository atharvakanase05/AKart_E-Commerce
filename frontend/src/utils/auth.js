// Save Token
export const saveToken = (tokens) => {
    localStorage.setItem("access_token", tokens.access);
    localStorage.setItem("refresh_token", tokens.refresh);
};

// Clear Token
export const clearToken = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
};

// Get Token
export const getAccessToken = () => {
    return localStorage.getItem("access_token");
};

// Common logic for api auth fetch 
export const authFetch = (url, options ={}) => {
    const token = getAccessToken();
    const headers = options.headers ? {...options.headers} : {};
    if(token) headers["Authorization"] = `Bearer ${token}`;  // Example: ThunderClient
    headers["Content-Type"] = "application/json";

    return fetch(url, {...options,headers});
}