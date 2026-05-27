const API_URL = "http://localhost:3200/api/admin";

const handleResponse = async (response) => {
    const text = await response.text();
    let data;
    try {
        data = JSON.parse(text);
    } catch (e) {
        throw new Error("El servidor no pudo procesar la solicitud.");
    }
    if (!response.ok) throw new Error(data.message || "Error en la petición");
    return data;
};

export const getAllUsers = async () => {
    const response = await fetch(`${API_URL}/users`, {
        method: "GET",
        credentials: "include"
    });
    return await handleResponse(response);
};

export const deleteUser = async (id) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
        method: "DELETE",
        credentials: "include"
    });
    return await handleResponse(response);
};

export const updateUser = async (id, userData) => {
    const response = await fetch(`${API_URL}/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
        credentials: "include"
    });
    return await handleResponse(response);
};


export const updateUsuario = updateUser; 


export const createSede = async (sedeData) => {
    const response = await fetch(`${API_URL}/sedes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sedeData),
        credentials: "include"
    });
    return await handleResponse(response);
};

export const getAllSedes = async () => {
    const response = await fetch(`${API_URL}/sedes`, {
        method: "GET",
        credentials: "include"
    });
    return await handleResponse(response);
};