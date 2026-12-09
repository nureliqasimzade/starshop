export interface Product {
    id: number;
    name: string;
    price: number;
    oldPrice: number;
    category: string;
    icon: string;
    description: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "Basic T-Shirt",
        price: 19,
        oldPrice: 29,
        category: "Clothes",
        icon: "👕",
        description: "Soft cotton t-shirt for every day.",
    },
    {
        id: 2,
        name: "Denim Jacket",
        price: 79,
        oldPrice: 99,
        category: "Clothes",
        icon: "🧥",
        description: "Classic blue denim jacket for spring and autumn.",
    },
    {
        id: 3,
        name: "Running Sneakers",
        price: 89,
        oldPrice: 120,
        category: "Shoes",
        icon: "👟",
        description: "Light and comfortable shoes for running.",
    },
    {
        id: 4,
        name: "Women Heels",
        price: 65,
        oldPrice: 80,
        category: "Shoes",
        icon: "👠",
        description: "Elegant heels for special days.",
    },
    {
        id: 5,
        name: "Wireless Headphones",
        price: 149,
        oldPrice: 199,
        category: "Electronics",
        icon: "🎧",
        description: "Headphones with good sound and long battery life.",
    },
    {
        id: 6,
        name: "Smartphone",
        price: 699,
        oldPrice: 799,
        category: "Electronics",
        icon: "📱",
        description: "Fast smartphone with a great camera.",
    },
    {
        id: 7,
        name: "Table Lamp",
        price: 35,
        oldPrice: 45,
        category: "Home",
        icon: "💡",
        description: "Small lamp for your desk or bedroom.",
    },
    {
        id: 8,
        name: "Coffee Mug Set",
        price: 25,
        oldPrice: 25,
        category: "Home",
        icon: "☕",
        description: "Set of 4 ceramic mugs for coffee and tea.",
    },
];

export function getProductById(id: string) {
    return products.find(
        product => String(product.id) === id
    );
}
