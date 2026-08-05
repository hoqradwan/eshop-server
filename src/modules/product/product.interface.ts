export interface IProduct {
    _id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    brand?: string;
    thumbnail: string;
    image: string[];
    slug: string;
    sku: string;
    discountPrice?: number;
}