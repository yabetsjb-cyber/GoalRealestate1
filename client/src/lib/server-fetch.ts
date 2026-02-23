export interface ServerFetchOptions extends RequestInit {
    timeout?: number;
}

export async function serverFetch(path: string, options: ServerFetchOptions = {}) {
    const { timeout = 10000, ...fetchOptions } = options;
    let apiBase = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').trim().replace(/\/$/, '');
    if (apiBase.includes('//:')) apiBase = apiBase.replace('//:', '://');
    const url = `${apiBase}${path.startsWith('/') ? '' : '/'}${path}`;

    // Log the URL for remote debugging (visible in Vercel logs)
    console.log(`[serverFetch] Fetching from: ${url}`);

    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, {
            ...fetchOptions,
            signal: controller.signal,
            headers: {
                'Content-Type': 'application/json',
                ...fetchOptions.headers,
            },
        });

        clearTimeout(id);

        if (!response.ok) {
            console.error(`Server fetch failed for ${url}: ${response.status} ${response.statusText}`);
            return null;
        }

        return await response.json();
    } catch (error: any) {
        clearTimeout(id);
        if (error.name === 'AbortError') {
            console.error(`Fetch request timed out for ${url} after ${timeout}ms`);
        } else {
            console.error(`Network error fetching ${url}:`, error);
        }
        return null;
    }
}
