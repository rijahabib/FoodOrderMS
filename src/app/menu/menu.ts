import {
  Component,
  ElementRef,
  QueryList,
  ViewChildren
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cart } from '../services/cart';

// FOOD INTERFACE
interface FoodItem {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
}

// CATEGORY INTERFACE
interface FoodCategory {
  name: string;
  icon: string;
  items: FoodItem[];
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})

export class Menu {

  // CATEGORY SECTIONS
  @ViewChildren('categorySection', { read: ElementRef })
  categorySections!: QueryList<ElementRef>;

  // VARIABLES
  activeCategory = 'Zinger Burger';
  cartSidebarOpen = false;
  searchText = '';

  constructor(public cartService: Cart) {}


  // FOOD CATEGORIES
  categories: FoodCategory[] = [

    // ZINGER BURGER
    {
      name: 'Zinger Burger',
      icon: 'bi bi-egg-fried',
      items: [
        {
          id: 1,
          title: 'Classic Zinger Burger',
          price: 550,
          image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
          description: 'Crispy chicken, fresh lettuce and special sauce.'
        },
        {
          id: 2,
          title: 'Double Cheese Burger',
          price: 750,
          image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600',
          description: 'Double chicken patty with melted cheese.'
        },
        {
          id: 3,
          title: 'Spicy Zinger Burger',
          price: 650,
          image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600',
          description: 'Spicy crispy chicken with signature sauce.'
        },
        {
          id: 4,
          title: 'BBQ Chicken Burger',
          price: 700,
          image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600',
          description: 'Smoky BBQ chicken with fresh vegetables.'
        }
      ]
    },

    // PIZZA
    {
      name: 'Pizza',
      icon: 'bi bi-circle-fill',
      items: [
        {
          id: 5,
          title: 'Pepperoni Pizza',
          price: 1200,
          image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600',
          description: 'Classic pepperoni with mozzarella cheese.'
        },
        {
          id: 6,
          title: 'Margherita Pizza',
          price: 1000,
          image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600',
          description: 'Fresh tomato, mozzarella and basil.'
        },
        {
          id: 7,
          title: 'Chicken Tikka Pizza',
          price: 1350,
          image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
          description: 'Chicken tikka with spicy sauce and cheese.'
        },
        {
          id: 8,
          title: 'Fajita Pizza',
          price: 1300,
          image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600',
          description: 'Chicken fajita, capsicum and mozzarella.'
        }
      ]
    },

    // SANDWICH
    {
      name: 'Sandwich',
      icon: 'bi bi-layers-fill',
      items: [
        {
          id: 9,
          title: 'Club Sandwich',
          price: 450,
          image: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=600',
          description: 'Triple-layer sandwich with fresh chicken.'
        },
        {
          id: 10,
          title: 'Grilled Chicken Sandwich',
          price: 500,
          image: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=600',
          description: 'Grilled chicken with creamy mayonnaise.'
        },
        {
          id: 11,
          title: 'Cheese Sandwich',
          price: 400,
          image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600',
          description: 'Melted cheese with fresh vegetables.'
        },
        {
          id: 12,
          title: 'Crispy Chicken Sandwich',
          price: 550,
          image: 'https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=600',
          description: 'Crunchy chicken with special house sauce.'
        }
      ]
    },

    // FRENCH FRIES
    {
      name: 'French Fries',
      icon: 'bi bi-stars',
      items: [
        {
          id: 13,
          title: 'Classic French Fries',
          price: 250,
          image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600',
          description: 'Golden crispy fries with sea salt.'
        },
        {
          id: 14,
          title: 'Loaded Cheese Fries',
          price: 450,
          image: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=600',
          description: 'Crispy fries topped with creamy cheese.'
        },
        {
          id: 15,
          title: 'Masala Fries',
          price: 300,
          image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=600',
          description: 'Spicy masala seasoning and fresh herbs.'
        },
        {
          id: 16,
          title: 'Peri Peri Fries',
          price: 350,
          image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=600',
          description: 'Delicious fries with peri peri seasoning.'
        }
      ]
    }

  ];


  // SEARCH FILTER
  getFilteredItems(category: FoodCategory): FoodItem[] {

    const search = this.searchText.trim().toLowerCase();

    if (!search) {
      return category.items;
    }

    return category.items.filter(item =>
      item.title.toLowerCase().includes(search) ||
      item.description.toLowerCase().includes(search) ||
      category.name.toLowerCase().includes(search)
    );

  }


  // CHECK SEARCH RESULTS
  hasSearchResults(): boolean {

    return this.categories.some(category =>
      this.getFilteredItems(category).length > 0
    );

  }


  // ADD PRODUCT TO CART
  addToCart(item: FoodItem): void {

    this.cartService.addToCart(item);

    console.log('Product Added:', item.title);

    console.log('Cart Items:', this.cartService.cartItems);

    console.log('Total Quantity:', this.cartService.getTotalItems());

    console.log('Total Price:', this.cartService.getTotalPrice());

  }


  // REMOVE SEARCH
  clearSearch(): void {
    this.searchText = '';
  }


  // SCROLL TO CATEGORY
  scrollToCategory(categoryName: string, index: number): void {

    this.activeCategory = categoryName;

    const sections = this.categorySections.toArray();

    if (sections[index]) {

      sections[index].nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    }

  }


  // CART COUNT
  get cartCount(): number {
    return this.cartService.getTotalItems();
  }


  // CART TOTAL
  get cartTotal(): number {
    return this.cartService.getTotalPrice();
  }

}
