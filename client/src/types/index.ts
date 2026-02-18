export interface Listing {
    id: number;
    title: string;
    slug: string;
    address: string;
    city: string;
    state: string;
    zipcode: string;
    description: string;
    sale_type: 'For Sale' | 'For Rent';
    price: number | string;
    bedrooms: number | string;
    bathrooms: number | string;
    home_type: 'House' | 'Apartment' | 'Condo' | 'Townhouse' | 'Land';
    sqft: number | string;
    open_house: boolean;
    photo_main: string;
    photo_1?: string;
    photo_2?: string;
    photo_3?: string;
    photo_4?: string;
    photo_5?: string;
    photo_6?: string;
    photo_7?: string;
    photo_8?: string;
    photo_9?: string;
    photo_10?: string;
    is_published: boolean;
    list_date: string;
}

export interface ContactData {
    name: string;
    email: string;
    phone: string;
    message: string;
    listing_id: number;
    listing: string;
    user_id?: number;
}

export interface BlogPost {
    id: number;
    title: string;
    slug: string;
    thumbnail: string;
    content: string;
    author: string;
    date_created: string;
    is_published: boolean;
}

export interface Testimonial {
    id: number;
    name: string;
    role: string;
    comment: string;
    photo: string;
    is_published: boolean;
}
