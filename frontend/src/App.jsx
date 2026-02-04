import React, { useState, createContext, useContext, useEffect } from 'react';

// --- 1. CONTEXTO DE DADOS (Gestão de Estado Global / Padrão Facade) ---
const AppContext = createContext();

const AppProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [artistas, setArtistas] = useState([]);
    const [loading, setLoading] = useState(false);

    const loginAction = async (username, password) => {
        setLoading(true);
        setTimeout(() => {
            if (username && password) {
                setUser({ username, role: 'ADMIN' });
                localStorage.setItem('token', 'fake-jwt-token-seplag');
            }
            setLoading(false);
        }, 800);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
    };

    return (
        <AppContext.Provider value={{ user, artistas, setArtistas, loading, loginAction, logout }}>
            {children}
        </AppContext.Provider>
    );
};

const useApp = () => useContext(AppContext);

// --- 2. COMPONENTES DE INTERFACE (UI) ---

const ArtistaCard = ({ artista }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group">
        <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-50 p-3 rounded-xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
                </svg>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500 bg-blue-50 px-2 py-1 rounded">Sénior Cloud</span>
        </div>
        <h3 className="text-lg font-bold text-gray-800">{artista.nome}</h3>
        <p className="text-gray-500 text-sm">{artista.albunsCount} álbuns no catálogo</p>
        <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
            <button className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">Editar</button>
            <button className="text-sm font-semibold text-gray-300 hover:text-red-500 transition-colors">Remover</button>
        </div>
    </div>
);

// --- 3. TELAS (PAGES) ---

const Dashboard = () => {
    const { user, logout, artistas, setArtistas } = useApp();

    useEffect(() => {
        setArtistas([
            { id: 1, nome: "Linkin Park", albunsCount: 7 },
            { id: 2, nome: "Metallica", albunsCount: 11 },
            { id: 3, nome: "Iron Maiden", albunsCount: 17 },
            { id: 4, nome: "Imagine Dragons", albunsCount: 6 },
            { id: 5, nome: "Coldplay", albunsCount: 9 },
            { id: 6, nome: "AC/DC", albunsCount: 18 }
        ]);
    }, [setArtistas]);

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-inner">S</div>
                    <div>
                        <h1 className="text-lg font-black text-gray-900 leading-tight">SEPLAG</h1>
                        <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Gestão Musical</p>
                    </div>
                </div>
                
                <div className="flex items-center gap-5">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-gray-800">{user?.username}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Acesso Sénior</p>
                    </div>
                    <button 
                        onClick={logout}
                        className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-red-50 text-gray-400 hover:text-red-600 rounded-lg transition-all border border-transparent hover:border-red-100"
                    >
                        <span className="text-xs font-bold uppercase hidden md:inline">Sair</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                    </button>
                </div>
            </nav>

            <main className="p-6 max-w-7xl mx-auto">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Artistas</h2>
                        <p className="text-gray-500 font-medium">Controlo de discografia e integração regional.</p>
                    </div>
                    <button className="w-full md:w-auto bg-blue-700 text-white px-8 py-3.5 rounded-2xl font-black shadow-lg shadow-blue-200 hover:bg-blue-800 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                        <span className="text-2xl leading-none">+</span> 
                        <span>Novo Registo</span>
                    </button>
                </header>

                <div className="mb-10 relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input 
                        type="text" 
                        placeholder="Pesquisar por nome do artista..." 
                        className="w-full max-w-2xl pl-12 pr-6 py-4 rounded-2xl border-2 border-gray-100 focus:border-blue-600 focus:ring-0 outline-none transition-all shadow-sm bg-white text-gray-700 font-medium"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {artistas.map(art => (
                        <ArtistaCard key={art.id} artista={art} />
                    ))}
                </div>
            </main>
        </div>
    );
};

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { loginAction, loading } = useApp();

    const handleSubmit = (e) => {
        e.preventDefault();
        loginAction(username, password);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-tr from-slate-900 via-blue-950 to-slate-900 p-6">
            <div className="w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/10">
                <div className="p-8 sm:p-12">
                    <div className="mb-12 text-center">
                        <div className="w-20 h-20 bg-blue-700 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-2xl transform -rotate-6 border-4 border-blue-50">
                            <span className="text-white text-4xl font-black italic">S</span>
                        </div>
                        {/* Título dividido em duas linhas conforme solicitado */}
                        <h1 className="text-4xl font-black text-gray-900 tracking-tighter leading-none">PORTAL</h1>
                        <h2 className="text-2xl font-bold text-blue-700 tracking-widest mt-1">SÉNIOR</h2>
                        <p className="text-gray-400 mt-4 font-bold text-xs uppercase tracking-widest">Sistema de Gestão Seplag</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Utilizador</label>
                            <input 
                                type="text" 
                                required
                                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-blue-600 focus:bg-white transition-all text-gray-800 font-bold"
                                placeholder="Nome de utilizador"
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Palavra-passe</label>
                            <input 
                                type="password" 
                                required
                                className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl outline-none focus:border-blue-600 focus:bg-white transition-all text-gray-800 font-bold"
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>

                        <button 
                            type="submit"
                            disabled={loading}
                            className="w-full py-5 bg-blue-700 text-white rounded-2xl font-black text-lg hover:bg-blue-800 hover:shadow-2xl transition-all active:scale-[0.97] disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none mt-4 shadow-xl shadow-blue-100"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-3">
                                    <svg className="animate-spin h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    A PROCESSAR...
                                </span>
                            ) : 'ENTRAR NO SISTEMA'}
                        </button>
                    </form>
                </div>
                <div className="bg-gray-50/50 p-6 text-center border-t border-gray-100">
                    <p className="text-[10px] text-gray-400 font-black tracking-tighter uppercase italic">
                        Candidato Sénior • Processo Seletivo SEPLAG 2026
                    </p>
                </div>
            </div>
        </div>
    );
};

export default function App() {
    return (
        <AppProvider>
            <AuthWrapper />
        </AppProvider>
    );
}

const AuthWrapper = () => {
    const { user } = useApp();
    return user ? <Dashboard /> : <Login />;
}