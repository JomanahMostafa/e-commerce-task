// Types for products
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

// Fetch all products (for listing page)
export async function getProducts(): Promise<Product[]> {
  const response = await fetch('https://dummyjson.com/products', {
    next: { revalidate: 3600 }, // Revalidate every hour for SSG
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  const data: ProductsResponse = await response.json();
  // Return only first 8 products as per requirements
  return data.products.slice(0, 8);
}

// Fetch single product by ID (for product details page)
export async function getProductById(id: number): Promise<Product> {
  const response = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch product ${id}: ${response.status}`);
  }

  return response.json();
}

// Get all product IDs for generateStaticParams
export async function getAllProductIds(): Promise<number[]> {
  const products = await getProducts();
  return products.map((product) => product.id);
}
