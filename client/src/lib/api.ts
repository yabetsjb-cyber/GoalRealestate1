import axios from 'axios';

let baseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').trim().replace(/\/$/, '');
if (baseUrl.includes('//:')) {
    baseUrl = baseUrl.replace('//:', '://');
}

const api = axios.create({
    baseURL: `${baseUrl}/api`,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default api;
