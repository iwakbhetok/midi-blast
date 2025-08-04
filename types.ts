
export interface Message {
  id: number;
  sender: 'user' | 'ai';
  type: 'text' | 'image' | 'recipe';
  content: string;
  image?: string;
  recipe?: Recipe;
}

export interface Recipe {
  recipeName: string;
  description: string;
  requiredIngredients: string[];
  missingIngredients: string[];
}

export interface Product {
    name: string;
    price: number;
    quantity: number;
    image: string;
}