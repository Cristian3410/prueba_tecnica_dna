const handleResponse = async (response) => {
    const text = await response.text();
    let data;
    try {
        data = JSON.parse(text);
    } catch (e) {
        throw new Error("Error de conexión: El servidor no respondió con datos válidos.");
    }

    if (!response.ok) {
        throw new Error(data.message || "Error en la petición");
    }
    return data;
};

export const registerUser = async (userData) => {
    const response = await fetch("http://localhost:3200/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData)
    });
    return await handleResponse(response);
};

export const getSedes = async () => {
    const response = await fetch("http://localhost:3200/api/sedes", {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });
    return await handleResponse(response);
};

export const loginUser = async (userCheck) => {
    const response = await fetch("http://localhost:3200/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userCheck),
        credentials: "include" 
    });
    return await handleResponse(response);
};

export const logoutUser = async () => {
    const response = await fetch("http://localhost:3200/api/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include" 
    });
    return await handleResponse(response);
};

export const verifyAuth = async () => {
    const response = await fetch("http://localhost:3200/api/me", {
        method: "GET",
        credentials: "include"
    });
    return await handleResponse(response);
};