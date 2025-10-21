import axios from 'axios'

const api = axios.create({
    baseURL:import.meta.env.VITE_API_URL
})

//Middleware -> interceptos

//1 - interceptos de requisição inclui o token em cada aquisição
api.interceptors.request.use((config)=>{
    const token = localStorage.getItem("token")
    if(token)
        config.headers.Authorization = `Bearer ${token}`
    return config
})

//Interceptos de resposta:
//quando o backend retornar 401 redireciona para o login
api.interceptors.response.use(
    (response)=>response,
    (error)=>{
        const status = error?.response?.status
        if(status===401&&!(error?.response?.config?.url.endWith("/login"))){
            localStorage.removeItem("token")
            window.location.href ="/login?mensagem=Token_expirado!"
        }
        return Promise.reject(error)
    }
)

export default api