// Endereço central da API. Em produção, configure VITE_API_URL no ambiente de build.
const API = (import.meta.env.VITE_API_URL || 'https://bookish-parakeet-7vqxpxxvp6p9hpw6q-3000.app.github.dev').replace(/\/$/, '');

export default API;
