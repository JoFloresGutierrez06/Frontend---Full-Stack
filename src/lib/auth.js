export function getToken() {
    if (typeof window === 'undefined') { return null; }
    return localStorage.getItem('token')
}

export function setToken(token) {
    if (typeof window === 'undefined') return null;
    localStorage.setItem('token', token)
}
export function clearToken(token) {
    if (typeof window === 'undefined') return null;
    localStorage.removeItem('token') // el método es del local storage
}
