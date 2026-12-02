// Файлы из public/ лежат в корне сборки; на GitHub Pages корень — /matvey_do/.
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
