const BASE_URL = 'http://localhost:8080/v1';

export const apiService = {
    // Busca token de autenticação
    login: async (username, password) => {
        const response = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        if (!response.ok) throw new Error('Falha na autenticação');
        return response.json();
    },

    // Lista artistas com paginação e busca
    getArtistas: async (nome = '', page = 0, size = 10) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${BASE_URL}/artistas?nome=${nome}&page=${page}&size=${size}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    },

    // Lista álbuns de um artista
    getAlbunsPorArtista: async (artistaId) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${BASE_URL}/albuns/artista/${artistaId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    }
};