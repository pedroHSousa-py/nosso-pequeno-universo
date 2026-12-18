/** Resolve um caminho de public/ respeitando o "base" do Vite (funciona em subpastas, ex.: GitHub Pages). */
export function asset(path = '') {
  if (/^(https?:|data:|blob:)/.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\/+/, '').replace(/^public\//, '')
}
