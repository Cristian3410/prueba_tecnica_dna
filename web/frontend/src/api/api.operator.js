const API_URL = "http://localhost:3200/api/operator";

const handleResponse = async (response) => {
    const text = await response.text();
    let data;
    try {
        data = JSON.parse(text);
    } catch (e) {
        throw new Error("El servidor no respondió con datos válidos.");
    }
    if (!response.ok) throw new Error(data.message || "Error en la petición");
    return data;
};


export const getEstudiantes = async () => {
    const response = await fetch(`${API_URL}/estudiantes`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include"
    });
    return await handleResponse(response);
};

export const createEstudiante = async (estudianteData) => {
    const response = await fetch(`${API_URL}/estudiantes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(estudianteData),
        credentials: "include"
    });
    return await handleResponse(response);
};

export const updateEstudiante = async (id, estudianteData) => {
    const response = await fetch(`${API_URL}/estudiantes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(estudianteData),
        credentials: "include"
    });
    return await handleResponse(response);
};

export const deleteEstudiante = async (id) => {
    const response = await fetch(`${API_URL}/estudiantes/${id}`, {
        method: "DELETE",
        credentials: "include"
    });
    return await handleResponse(response);
};

export const getMiSede = async () => {
    const response = await fetch(`${API_URL}/mi-sede`, {
        method: "GET",
        credentials: "include"
    });
    return await handleResponse(response);
};