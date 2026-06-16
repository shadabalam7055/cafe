export interface MenuItem {
  name: string;
  price: number;
}

export interface MenuCategory {
  id: string;
  title: string;
  image: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: "quick-bites",
    title: "Quick Bites",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/2dec28ee5e71d6596961e94f27d7ea86.jpg",
    items: [
      { name: "Simply French Fries", price: 80 },
      { name: "Peri Peri French Fries", price: 100 },
      { name: "Cheesy French Fries", price: 120 },
      { name: "Cheesy Garlic Bread", price: 90 },
      { name: "Premium Veg Garlic Bread", price: 110 },
      { name: "Butter Masala Sweetcorn", price: 80 }
    ]
  },
  {
    id: "burger",
    title: "Burger",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/722dbcff7648657f799e501dbef4e77e.jpg",
    items: [
      { name: "Spinach Aloo Tikki Burger", price: 90 },
      { name: "Veggies Burger", price: 120 },
      { name: "Spicy Tandoori Burger", price: 140 },
      { name: "HLC Spcl King Burger", price: 199 }
    ]
  },
  {
    id: "special",
    title: "Special",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/f2eb0cb49505d1956e3b0688fd35f636.jpg",
    items: [
      { name: "Spicy Tadka Maggi", price: 80 },
      { name: "Firangi Maggi", price: 120 },
      { name: "Creamy & Mix Sauce Pasta", price: 140 },
      { name: "Red Sauce Pasta", price: 130 }
    ]
  },
  {
    id: "pizza",
    title: "Pizza",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/e6850d8a3e7c1026c82e1d56b6cb1156.jpg",
    items: [
      { name: "Farm House Pizza", price: 179 },
      { name: "Cheesy Margherita", price: 130 },
      { name: "Jain Sp. Pizza", price: 199 },
      { name: "Mexican Pizza", price: 199 },
      { name: "Paneer Tikka Pizza", price: 199 },
      { name: "Double Cheese Corn Pizza(For Kids)", price: 149 },
      { name: "American Cheese Pizza", price: 230 },
      { name: "Buddy Blast Pizza", price: 250 },
      { name: "HLC Sp. Loaded Pizza(Large 10-Inch)", price: 299 }
    ]
  },
  {
    id: "sandwich",
    title: "Sandwich",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/6df9e297e03e8ce35649a71555066d5c.jpg",
    items: [
      { name: "Sp. Chocolate S/W(Toasted)", price: 120 },
      { name: "Junglee Tikka S/W", price: 140 },
      { name: "American Coleslaw S/W", price: 160 },
      { name: "Paneer Cheesy S/W", price: 140 },
      { name: "Veggies Club S/W", price: 150 },
      { name: "Boiled Potato S/W", price: 100 },
      { name: "Veggies S/W", price: 110 },
      { name: "Green Cheese Chilly S/W", price: 110 },
      { name: "Grilled Veg S/W", price: 80 },
      { name: "Veg. Mayo S/W", price: 90 },
      { name: "Bombay Street S/W (Non Grill)", price: 60 },
      { name: "HLC Sp. Loaded S/W", price: 250 }
    ]
  },
  {
    id: "chinese-soup",
    title: "Chinese Soup",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/fb163c978ac35729e8a61638a7dae4f0.jpg",
    items: [
      { name: "Veg. Machow Soup", price: 70 },
      { name: "Hot & Sour Soup", price: 70 },
      { name: "Cream of Tomato Soup", price: 70 }
    ]
  },
  {
    id: "chinese-starter",
    title: "Chinese Starter",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/c1eab2672625a741cc8f70f30ab9bc7c.jpg",
    items: [
      { name: "Manchurian Dry/Gravy", price: 90 },
      { name: "Schezwan Manchurian", price: 100 },
      { name: "Veg. Lollipop", price: 140 },
      { name: "Paneer Chilly Dry/Gravy", price: 140 },
      { name: "Potato Chilly", price: 130 }
    ]
  },
  {
    id: "noodles",
    title: "Noodles",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/484bacead74e233a22de81896e27f654.jpeg",
    items: [
      { name: "Veg. Hakka Noodles", price: 90 },
      { name: "Schezwan Noodles", price: 100 },
      { name: "Manchurian Noodles", price: 120 },
      { name: "Cheesy Noodles", price: 140 },
      { name: "Paneer Noodles", price: 130 }
    ]
  },
  {
    id: "chinese-rice",
    title: "Chinese Rice",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/af4d6144d875f3c79f2b64c9fdeaa41b.jpg",
    items: [
      { name: "Veg. Fried Rice", price: 90 },
      { name: "Schezwan Fried Rice", price: 100 },
      { name: "Manchurain Fried Rice", price: 120 },
      { name: "Paneer Chilly Rice", price: 130 }
    ]
  },
  {
    id: "momos",
    title: "Momos",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/49c8583608de42288fff89b4d69e05b6.png",
    items: [
      { name: "Steamed Momos", price: 90 },
      { name: "Fried Momos", price: 90 },
      { name: "Masala Momo(Steamed or Fried)", price: 100 },
      { name: "Fried Cheese Momos", price: 130 }
    ]
  },
  {
    id: "chinese-special-rolls",
    title: "Chinese Special & Rolls",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/996daa4a8aca5f6007adeb4dfa637704.jpg",
    items: [
      { name: "Chinese Bhel", price: 140 },
      { name: "HLC Spl Sizzler", price: 269 },
      { name: "Veggie Roll", price: 90 },
      { name: "Veg Paneer Roll", price: 120 }
    ]
  },
  {
    id: "mocktails",
    title: "Mocktails",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/b48e5ca454ac7edf0eca6c0c8306897d.jpg",
    items: [
      { name: "Mint Mojito", price: 80 },
      { name: "Pineapple Mojito", price: 80 },
      { name: "Orange Mojito", price: 80 },
      { name: "Blue Lagoon", price: 80 },
      { name: "Virjin Mojito", price: 100 },
      { name: "Water Melon Mocktail", price: 100 },
      { name: "Refreshing Mojito", price: 120 },
      { name: "Litchi Lemonade", price: 100 },
      { name: "Mango Mocktail", price: 160 }
    ]
  },
  {
    id: "desserts",
    title: "Desserts",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/f3f1ed8f5965ae5cc42c67ec172c0b6d.png",
    items: [
      { name: "Choco Truffle with Brownie", price: 120 },
      { name: "Hot Sizzler Brownie", price: 140 },
      { name: "HLC Spcl Ice Cream Bowl", price: 199 }
    ]
  },
  {
    id: "hot-beverages",
    title: "Hot Beverages",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/95b6a756c50fd234b8759467bf73d4d8.jpg",
    items: [
      { name: "Espresso", price: 70 },
      { name: "Americano", price: 60 },
      { name: "Cafe Latte", price: 80 },
      { name: "Cappuccino", price: 80 },
      { name: "Cafe Mocha", price: 90 },
      { name: "Hot Chocolate", price: 80 },
      { name: "Kulhad Coffee", price: 40 },
      { name: "Kulhad Chai", price: 25 },
      { name: "Green Tea", price: 60 }
    ]
  },
  {
    id: "cold-coffee",
    title: "Cold Coffee",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/1d054d819a838ae2e0bd1d34a5bdf0d7.jpg",
    items: [
      { name: "Iced Americano", price: 80 },
      { name: "Cold Coffee", price: 120 },
      { name: "Mocha Frappe", price: 150 },
      { name: "Hazelnut Frappe", price: 160 }
    ]
  },
  {
    id: "juice",
    title: "Juice",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/d2e944f3a7b58f0a573f92d9b18e6665.jpg",
    items: [
      { name: "Pineapple Juice", price: 70 },
      { name: "Pineapple Juice with Ice Cream", price: 80 },
      { name: "Anar Juice", price: 70 },
      { name: "Anar Juice with Ice Cream", price: 80 },
      { name: "Mango Shake", price: 100 },
      { name: "Mango Shake with Ice Cream", price: 120 },
      { name: "Sitafal Shake", price: 120 },
      { name: "Sitafal Shake with Ice Cream", price: 140 }
    ]
  },
  {
    id: "shakes",
    title: "Shakes",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/6cfa168a5c6f739512e29f63c64bd2c3.png",
    items: [
      { name: "Vanilla Shake", price: 80 },
      { name: "Strawberry Shake", price: 80 },
      { name: "Butterscotch Shake", price: 80 },
      { name: "Banana Shake", price: 80 },
      { name: "Paan Shake", price: 80 }
    ]
  },
  {
    id: "premium-shakes",
    title: "Premium Shakes",
    image: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/main_menu/e4b63ffeb961482f7f7063b7505aef0f.jpg",
    items: [
      { name: "Dairy Milk Shake", price: 90 },
      { name: "Nutella Blast Thick", price: 180 },
      { name: "Nutella Blast", price: 100 },
      { name: "Chocolate Brownie Thick", price: 130 },
      { name: "Chocolate Brownie", price: 100 },
      { name: "Oreo Shake Thick", price: 120 },
      { name: "Oreo Shake", price: 90 },
      { name: "Kitkat Shake Thick", price: 120 },
      { name: "Kitkat Shake", price: 90 },
      { name: "Dairy Milk Shake Thick", price: 120 },
      { name: "HLC Spcl Blasting Shake", price: 299 }
    ]
  }
];

export const allMenuItems = menuData.reduce<MenuItem[]>((acc, category) => {
  return [...acc, ...category.items];
}, []);
