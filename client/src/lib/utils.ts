export const getFullImageUrl = (url: string) => {
    if (!url) return '/placeholder-property.jpg';
    if (url.startsWith('http')) return url;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:8000';
    return `${baseUrl}${url}`;
};

export const formatPrice = (price: number | string) => {
    if (typeof price === 'number') {
        return `ETB ${price.toLocaleString()}`;
    }
    // Check if string contains only digits (allowing for potential existing commas if user entered them)
    // If it's purely digits, we treat it as a number and format it.
    // If it's something like "Negotiable", return as is.
    const cleanPrice = price.toString().replace(/,/g, '');
    if (!isNaN(Number(cleanPrice)) && cleanPrice.trim() !== '') {
        return `ETB ${Number(cleanPrice).toLocaleString()}`;
    }
    return price;
};

export const formatArea = (area: number | string) => {
    if (typeof area === 'number') {
        return `${area.toLocaleString()} sqft`;
    }
    // If numeric string, format with commas and append sqft
    const cleanArea = area.toString().replace(/,/g, '');
    if (!isNaN(Number(cleanArea)) && cleanArea.trim() !== '') {
        return `${Number(cleanArea).toLocaleString()} sqft`;
    }
    // Non-numeric (e.g. "500 m²" or "Negotiable") — return as-is
    return area;
};
