// O endereço da API fica no arquivo .env, não no código da aplicação.
const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export default API;
