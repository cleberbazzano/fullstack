import React, { createContext, useContext, useState } from 'react';
import { apiService } from '../services/api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [artistas, setArtistas] = useState([]);
    const [loading, setLoading] = useState(false);

    // PADRÃO FACADE: Abstraímos a complexidade da API para uma função simples
    const carregarDadosIniciais = async () => {
        setLoading(true);
        try {
            const data = await apiService.getArtistas();
            setArtistas(data.content || []);
        } catch (error) {
            console.error("Erro ao carregar artistas", error);
        } finally {
            setLoading(false);
        }
    };

    const loginAction = async (username, password) => {
        try {
            const data = await apiService.login(username, password);
            localStorage.setItem('token', data.token);
            setUser({ username });
            await carregarDadosIniciais();
        } catch (error) {
            alert("Falha no login. Verifique as credenciais.");
        }
    };

    return (
        <AppContext.Provider value={{ user, artistas, loading, loginAction, carregarDadosIniciais }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);