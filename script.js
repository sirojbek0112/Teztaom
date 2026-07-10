// ============================================================
// script.js — TezTaom (55 taom, har bir kategoriyada 5 tadan)
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => loader.classList.add('hidden'));

  // DARK MODE
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  const icon = themeToggle.querySelector('i');

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('theme', theme);
  }
  setTheme(localStorage.getItem('theme') || 'light');
  themeToggle.addEventListener('click', () => {
    setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  // ===== DATA: 11 kategoriya, har birida 5 ta = 55 taom =====
  const foodsData = [
    // PIZZA (5 ta)
    { id: 1, name: 'Margherita Pizza', price: 45, rating: 4.8, time: '20-30 min', calories: 850, ingredients: 'Pizza sousi, mozzarella, reyhan', desc: 'Klassik italyan pizzasi', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop', discount: '10%', category: 'Pizza' },
    { id: 2, name: 'Pepperoni Pizza', price: 52, rating: 4.9, time: '25-35 min', calories: 920, ingredients: 'Pizza sousi, pepperoni, pishloq', desc: 'Pepperoni pizzasi', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop', discount: '20%', category: 'Pizza' },
    { id: 3, name: 'Four Cheese Pizza', price: 48, rating: 4.7, time: '20-30 min', calories: 880, ingredients: 'Mozzarella, parmesan, gorgonzola, feta', desc: '4 xil pishloqli pizza', img: 'https://images.unsplash.com/photo-1541745537411-b2f3b339e1e0?w=400&h=300&fit=crop', discount: null, category: 'Pizza' },
    { id: 4, name: 'Vegetarian Pizza', price: 42, rating: 4.5, time: '20-25 min', calories: 720, ingredients: 'Pomidor, qo\'ziqorin, bolgar qalampiri', desc: 'Vegetarian pizzasi', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop', discount: '5%', category: 'Pizza' },
    { id: 5, name: 'Hawaiian Pizza', price: 47, rating: 4.4, time: '22-28 min', calories: 780, ingredients: 'Ananas, vetchina, pishloq', desc: 'Havayi pizzasi', img: 'https://images.unsplash.com/photo-1555180600-4eb1c5a43ca9?w=400&h=300&fit=crop', discount: null, category: 'Pizza' },

    // BURGER (5 ta)
    { id: 6, name: 'Double Cheeseburger', price: 38, rating: 4.7, time: '15-20 min', calories: 750, ingredients: 'Go\'sht, pishloq, salat, pomidor', desc: 'Ikkita go\'shtli burger', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop', discount: null, category: 'Burger' },
    { id: 7, name: 'Classic Burger', price: 34, rating: 4.4, time: '12-18 min', calories: 680, ingredients: 'Go\'sht, pishloq, salat', desc: 'Klassik burger', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop', discount: null, category: 'Burger' },
    { id: 8, name: 'Bacon Burger', price: 42, rating: 4.8, time: '15-20 min', calories: 820, ingredients: 'Go\'sht, bekon, pishloq, sous', desc: 'Bekonli burger', img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop', discount: '15%', category: 'Burger' },
    { id: 9, name: 'Chicken Burger', price: 36, rating: 4.5, time: '14-18 min', calories: 620, ingredients: 'Tovuq go\'shti, salat, sous', desc: 'Tovuqli burger', img: 'https://images.unsplash.com/photo-1513185158878-8d8c2a2a8da0?w=400&h=300&fit=crop', discount: '5%', category: 'Burger' },
    { id: 10, name: 'Mega Burger', price: 48, rating: 4.9, time: '18-22 min', calories: 980, ingredients: 'Ikki qavat go\'sht, pishloq, bekon', desc: 'Mega burger', img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop', discount: null, category: 'Burger' },

    // LAVASH (5 ta)
    { id: 11, name: 'Classic Lavash', price: 28, rating: 4.6, time: '10-15 min', calories: 450, ingredients: 'Lavash, go\'sht, sabzavotlar', desc: 'An\'anaviy lavash', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop', discount: '15%', category: 'Lavash' },
    { id: 12, name: 'Chicken Lavash', price: 30, rating: 4.5, time: '10-12 min', calories: 420, ingredients: 'Lavash, tovuq, sabzavotlar', desc: 'Tovuqli lavash', img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop', discount: null, category: 'Lavash' },
    { id: 13, name: 'Beef Lavash', price: 32, rating: 4.7, time: '12-15 min', calories: 480, ingredients: 'Lavash, mol go\'shti, sous', desc: 'Mol go\'shtli lavash', img: 'https://images.unsplash.com/photo-1593197484056-9a84e2c8adfe?w=400&h=300&fit=crop', discount: '5%', category: 'Lavash' },
    { id: 14, name: 'Cheese Lavash', price: 29, rating: 4.4, time: '10-12 min', calories: 400, ingredients: 'Lavash, pishloq, sabzavotlar', desc: 'Pishloqli lavash', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop', discount: '10%', category: 'Lavash' },
    { id: 15, name: 'Lamb Lavash', price: 34, rating: 4.8, time: '12-15 min', calories: 500, ingredients: 'Lavash, qo\'zi go\'shti, sous', desc: 'Qo\'zi go\'shtli lavash', img: 'https://images.unsplash.com/photo-1593197484056-9a84e2c8adfe?w=400&h=300&fit=crop', discount: null, category: 'Lavash' },

    // SUSHI (5 ta)
    { id: 16, name: 'Sushi Set', price: 65, rating: 4.9, time: '25-35 min', calories: 620, ingredients: 'Guruch, losos, avokado, nori', desc: 'Premium sushi to\'plami', img: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop', discount: null, category: 'Sushi' },
    { id: 17, name: 'California Roll', price: 28, rating: 4.6, time: '15-20 min', calories: 340, ingredients: 'Qisqichbaqa, avokado, bodring', desc: 'California roll', img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=300&fit=crop', discount: '10%', category: 'Sushi' },
    { id: 18, name: 'Nigiri Set', price: 45, rating: 4.8, time: '20-25 min', calories: 480, ingredients: 'Losos, tuna, qisqichbaqa', desc: 'Nigiri to\'plami', img: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=300&fit=crop', discount: null, category: 'Sushi' },
    { id: 19, name: 'Dragon Roll', price: 35, rating: 4.7, time: '20-25 min', calories: 420, ingredients: 'Losos, avokado, qisqichbaqa', desc: 'Dragon roll', img: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=400&h=300&fit=crop', discount: '5%', category: 'Sushi' },
    { id: 20, name: 'Tuna Sashimi', price: 38, rating: 4.9, time: '12-15 min', calories: 320, ingredients: 'Tuna balig\'i, ponzu sous', desc: 'Tuna sashimi', img: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=300&fit=crop', discount: null, category: 'Sushi' },

    // OSH (5 ta)
    { id: 21, name: 'Osh Ferganskiy', price: 32, rating: 4.5, time: '30-40 min', calories: 580, ingredients: 'Guruch, go\'sht, sabzi, piyoz', desc: 'Farg\'ona oshi', img: 'https://images.unsplash.com/photo-1591189863421-d3b3c4747f9e?w=400&h=300&fit=crop', discount: '5%', category: 'Osh' },
    { id: 22, name: 'Samarkand Osh', price: 35, rating: 4.6, time: '35-45 min', calories: 620, ingredients: 'Guruch, qo\'zi go\'shti, sabzi', desc: 'Samarqand oshi', img: 'https://images.unsplash.com/photo-1633945274405-b6cbf9049a0b?w=400&h=300&fit=crop', discount: null, category: 'Osh' },
    { id: 23, name: 'Toshkent Osh', price: 30, rating: 4.4, time: '30-35 min', calories: 550, ingredients: 'Guruch, mol go\'shti, sabzi', desc: 'Toshkent oshi', img: 'https://images.unsplash.com/photo-1591189863421-d3b3c4747f9e?w=400&h=300&fit=crop', discount: '10%', category: 'Osh' },
    { id: 24, name: 'Bukhara Osh', price: 38, rating: 4.7, time: '35-40 min', calories: 650, ingredients: 'Guruch, qo\'zi, sabzi, mayiz', desc: 'Buxoro oshi', img: 'https://images.unsplash.com/photo-1633945274405-b6cbf9049a0b?w=400&h=300&fit=crop', discount: null, category: 'Osh' },
    { id: 25, name: 'Deluxe Osh', price: 42, rating: 4.8, time: '35-45 min', calories: 700, ingredients: 'Guruch, mol, qo\'zi, sabzi, qazi', desc: 'Deluxe osh', img: 'https://images.unsplash.com/photo-1633945274405-b6cbf9049a0b?w=400&h=300&fit=crop', discount: '15%', category: 'Osh' },

    // SHASHLIK (5 ta)
    { id: 26, name: 'Shashlik Mix', price: 42, rating: 4.7, time: '20-25 min', calories: 520, ingredients: 'Qo\'zi, mol, tovuq go\'shti', desc: 'Turli xil shashliklar', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', discount: null, category: 'Shashlik' },
    { id: 27, name: 'Lamb Shashlik', price: 38, rating: 4.8, time: '20-25 min', calories: 480, ingredients: 'Qo\'zi go\'shti, piyoz, zira', desc: 'Qo\'zi shashlik', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', discount: '10%', category: 'Shashlik' },
    { id: 28, name: 'Beef Shashlik', price: 36, rating: 4.6, time: '18-22 min', calories: 460, ingredients: 'Mol go\'shti, piyoz', desc: 'Mol shashlik', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', discount: null, category: 'Shashlik' },
    { id: 29, name: 'Chicken Shashlik', price: 32, rating: 4.5, time: '15-20 min', calories: 400, ingredients: 'Tovuq go\'shti, ziravorlar', desc: 'Tovuq shashlik', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', discount: '5%', category: 'Shashlik' },
    { id: 30, name: 'Lula Kebab', price: 34, rating: 4.7, time: '18-22 min', calories: 440, ingredients: 'Go\'sht, piyoz, zira', desc: 'Lula kebab', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', discount: null, category: 'Shashlik' },

    // DRINKS (5 ta)
    { id: 31, name: 'Coca-Cola', price: 4, rating: 4.2, time: '2 min', calories: 140, ingredients: 'Suv, shakar, kofein', desc: 'Sovuq ichimlik', img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop', discount: null, category: 'Drinks' },
    { id: 32, name: 'Fanta', price: 3.5, rating: 4.0, time: '2 min', calories: 120, ingredients: 'Suv, shakar, apelsin ekstrakti', desc: 'Apelsinli ichimlik', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop', discount: null, category: 'Drinks' },
    { id: 33, name: 'Sprite', price: 3.5, rating: 4.1, time: '2 min', calories: 110, ingredients: 'Suv, shakar, limon', desc: 'Limonli ichimlik', img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop', discount: null, category: 'Drinks' },
    { id: 34, name: 'Pepsi', price: 4, rating: 4.0, time: '2 min', calories: 150, ingredients: 'Suv, shakar, kofein', desc: 'Pepsi ichimligi', img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop', discount: '10%', category: 'Drinks' },
    { id: 35, name: 'Lemonade', price: 5, rating: 4.3, time: '3 min', calories: 180, ingredients: 'Limon, suv, shakar', desc: 'Limonad', img: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=300&fit=crop', discount: null, category: 'Drinks' },

    // SOMSA (5 ta)
    { id: 36, name: 'Samsa', price: 12, rating: 4.5, time: '15-20 min', calories: 350, ingredients: 'Un, go\'sht, piyoz, zira', desc: 'An\'anaviy samsa', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop', discount: '10%', category: 'Somsa' },
    { id: 37, name: 'Chicken Samsa', price: 14, rating: 4.4, time: '15-18 min', calories: 320, ingredients: 'Un, tovuq, piyoz', desc: 'Tovuqli samsa', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop', discount: null, category: 'Somsa' },
    { id: 38, name: 'Lamb Samsa', price: 16, rating: 4.8, time: '18-22 min', calories: 380, ingredients: 'Un, qo\'zi, piyoz, zira', desc: 'Qo\'zi go\'shtli samsa', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop', discount: '5%', category: 'Somsa' },
    { id: 39, name: 'Pumpkin Samsa', price: 11, rating: 4.2, time: '12-15 min', calories: 280, ingredients: 'Un, qovoq, piyoz', desc: 'Qovoqli samsa', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop', discount: null, category: 'Somsa' },
    { id: 40, name: 'Potato Samsa', price: 10, rating: 4.3, time: '12-15 min', calories: 290, ingredients: 'Un, kartoshka, piyoz', desc: 'Kartoshkali samsa', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop', discount: '10%', category: 'Somsa' },

    // STEAK (5 ta)
    { id: 41, name: 'Classic Steak', price: 55, rating: 4.9, time: '20-25 min', calories: 650, ingredients: 'Mol go\'shti, tuz, murch', desc: 'Premium steak', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop', discount: null, category: 'Steak' },
    { id: 42, name: 'Ribeye Steak', price: 60, rating: 4.9, time: '22-28 min', calories: 700, ingredients: 'Ribeye go\'shti, saryog\'', desc: 'Ribeye steak', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop', discount: '10%', category: 'Steak' },
    { id: 43, name: 'T-Bone Steak', price: 65, rating: 4.8, time: '25-30 min', calories: 750, ingredients: 'T-bone go\'shti', desc: 'T-bone steak', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop', discount: null, category: 'Steak' },
    { id: 44, name: 'Sirloin Steak', price: 52, rating: 4.7, time: '20-25 min', calories: 620, ingredients: 'Sirloin go\'shti', desc: 'Sirloin steak', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop', discount: '5%', category: 'Steak' },
    { id: 45, name: 'Filet Mignon', price: 68, rating: 4.9, time: '22-28 min', calories: 680, ingredients: 'Filet go\'shti, sous', desc: 'Filet mignon', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop', discount: null, category: 'Steak' },

    // SALAD (5 ta)
    { id: 46, name: 'Caesar Salad', price: 18, rating: 4.3, time: '10-15 min', calories: 320, ingredients: 'Salat, parmesan, kurka, sous', desc: 'Klassik Caesar salat', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', discount: null, category: 'Salad' },
    { id: 47, name: 'Greek Salad', price: 16, rating: 4.4, time: '8-12 min', calories: 280, ingredients: 'Pomidor, bodring, feta, zaytun', desc: 'Yunon salati', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', discount: '10%', category: 'Salad' },
    { id: 48, name: 'Cobb Salad', price: 20, rating: 4.5, time: '12-15 min', calories: 380, ingredients: 'Salat, tovuq, tuxum, bekon', desc: 'Cobb salati', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', discount: null, category: 'Salad' },
    { id: 49, name: 'Fruit Salad', price: 14, rating: 4.3, time: '5-8 min', calories: 200, ingredients: 'Turli xil mevalar', desc: 'Mevali salat', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', discount: null, category: 'Salad' },
    { id: 50, name: 'Caprese Salad', price: 16, rating: 4.5, time: '8-10 min', calories: 260, ingredients: 'Pomidor, mozzarella, reyhan', desc: 'Caprese salati', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop', discount: '5%', category: 'Salad' },

    // DESSERT (5 ta)
    { id: 51, name: 'Chocolate Cake', price: 12, rating: 4.8, time: '5 min', calories: 450, ingredients: 'Shokolad, un, tuxum, saryog\'', desc: 'Shokoladli tort', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop', discount: '15%', category: 'Dessert' },
    { id: 52, name: 'Cheesecake', price: 14, rating: 4.7, time: '5 min', calories: 420, ingredients: 'Pishloq, qaymoq, shakar', desc: 'Cheesecake', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop', discount: null, category: 'Dessert' },
    { id: 53, name: 'Ice Cream', price: 8, rating: 4.5, time: '2 min', calories: 250, ingredients: 'Qaymoq, shakar, vanil', desc: 'Muzqaymoq', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop', discount: '10%', category: 'Dessert' },
    { id: 54, name: 'Brownie', price: 10, rating: 4.6, time: '3 min', calories: 350, ingredients: 'Shokolad, yong\'oq, un', desc: 'Brownie', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop', discount: null, category: 'Dessert' },
    { id: 55, name: 'Tiramisu', price: 15, rating: 4.9, time: '5 min', calories: 400, ingredients: 'Kofe, pishloq, krem', desc: 'Tiramisu', img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop', discount: null, category: 'Dessert' },
  ];

  // KATEGORIYALAR
  const categories = [
    { name: 'Pizza', icon: 'fa-pizza-slice', count: foodsData.filter(f => f.category === 'Pizza').length },
    { name: 'Burger', icon: 'fa-hamburger', count: foodsData.filter(f => f.category === 'Burger').length },
    { name: 'Lavash', icon: 'fa-bread-slice', count: foodsData.filter(f => f.category === 'Lavash').length },
    { name: 'Sushi', icon: 'fa-fish', count: foodsData.filter(f => f.category === 'Sushi').length },
    { name: 'Osh', icon: 'fa-utensils', count: foodsData.filter(f => f.category === 'Osh').length },
    { name: 'Shashlik', icon: 'fa-drumstick-bite', count: foodsData.filter(f => f.category === 'Shashlik').length },
    { name: 'Drinks', icon: 'fa-coffee', count: foodsData.filter(f => f.category === 'Drinks').length },
    { name: 'Somsa', icon: 'fa-dumpling', count: foodsData.filter(f => f.category === 'Somsa').length },
    { name: 'Steak', icon: 'fa-cow', count: foodsData.filter(f => f.category === 'Steak').length },
    { name: 'Salad', icon: 'fa-seedling', count: foodsData.filter(f => f.category === 'Salad').length },
    { name: 'Dessert', icon: 'fa-cake', count: foodsData.filter(f => f.category === 'Dessert').length },
  ];

  const recipes = [
    { id: 1, title: 'Pizza tayyorlash', time: '45 min', difficulty: 'Oʻrta', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=250&fit=crop' },
    { id: 2, title: 'Burger 3 qatlam', time: '30 min', difficulty: 'Oson', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=250&fit=crop' },
    { id: 3, title: 'Uy sushi', time: '60 min', difficulty: 'Murakkab', img: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&h=250&fit=crop' },
    { id: 4, title: 'Lavash tayyorlash', time: '25 min', difficulty: 'Oson', img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=250&fit=crop' },
  ];

  const restaurants = [
    { name: 'Pizza House', rating: 4.8, distance: '1.2 km', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=200&fit=crop' },
    { name: 'Burger King', rating: 4.6, distance: '0.8 km', img: 'https://images.unsplash.com/photo-1571091718760-0e3d8c3b3d3a?w=400&h=200&fit=crop' },
    { name: 'Sushi Master', rating: 4.9, distance: '2.0 km', img: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=200&fit=crop' },
    { name: 'Lavash Express', rating: 4.7, distance: '1.5 km', img: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=200&fit=crop' },
  ];

  const offers = [
    { title: 'Yangi mijozlarga 20%', code: 'TEZ20', desc: 'Birinchi buyurtmangizda chegirma' },
    { title: 'Pizza + Ichimlik', code: 'PIZZA15', desc: 'Istalgan pitssaga 15%' },
    { title: 'Yetkazib berish bepul', code: 'FREE24', desc: '24 soat davomida' },
    { title: '2 ta Sushi 1 ta bepul', code: 'SUSHI3', desc: '3 ta sushi buyurtma qiling' },
  ];

  // STATE
  let cart = [];
  let wishlist = [];
  let currentFoodId = null;

  // NAVIGATION
  function navigateTo(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const target = document.getElementById(pageId);
    if (target) target.classList.add('active');
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + pageId);
    });
    document.getElementById('navLinks').classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.navigateTo = navigateTo;

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(link.getAttribute('href').substring(1));
    });
  });

  document.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-page')));
  });

  // MODALS
  function openModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
  }
  window.openModal = openModal;
  window.closeModal = closeModal;

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.modal));
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  // SEARCH
  document.getElementById('searchToggle').addEventListener('click', () => openModal('searchModal'));
  const searchInput = document.getElementById('modalSearchInput');
  const searchResults = document.getElementById('modalSearchResults');

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase().trim();
    if (!q) { searchResults.innerHTML = ''; return; }
    const results = foodsData.filter(f => f.name.toLowerCase().includes(q));
    searchResults.innerHTML = results.map(f => `
      <div class="modal-search-item" data-id="${f.id}">
        <img src="${f.img}" alt="${f.name}" />
        <div class="info">
          <h4>${f.name}</h4>
          <small>$${f.price} • ⭐ ${f.rating} • ${f.category}</small>
        </div>
      </div>
    `).join('');
    searchResults.querySelectorAll('.modal-search-item').forEach(el => {
      el.addEventListener('click', () => {
        closeModal('searchModal');
        openFoodDetail(parseInt(el.dataset.id));
      });
    });
  });

  // CART
  function updateCartUI() {
    const badge = document.getElementById('cartBadge');
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = totalItems;
    
    const body = document.getElementById('cartBody');
    if (cart.length === 0) {
      body.innerHTML = '<div class="cart-empty">🛒 Savatcha bo\'sh</div>';
      return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = subtotal > 50 ? 0 : 5;
    const total = subtotal + deliveryFee;
    
    body.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="info">
          <h4>${item.name}</h4>
          <div class="price">$${item.price}</div>
          <div class="item-total">Jami: $${(item.price * item.qty).toFixed(2)}</div>
        </div>
        <div class="qty-control">
          <button onclick="updateCartQty(${index}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateCartQty(${index}, 1)">+</button>
        </div>
        <i class="fas fa-trash remove-btn" onclick="removeFromCart(${index})"></i>
      </div>
    `).join('') + `
      <div class="cart-summary">
        <div class="summary-row"><span class="label">Mahsulotlar narxi</span><span class="value">$${subtotal.toFixed(2)}</span></div>
        <div class="summary-row"><span class="label">Yetkazib berish</span><span class="value">${deliveryFee === 0 ? 'Bepul' : '$' + deliveryFee.toFixed(2)}</span></div>
        <div class="summary-row total"><span>Jami to'lov</span><span class="value accent">$${total.toFixed(2)}</span></div>
      </div>
      <button class="btn-primary" style="width:100%;justify-content:center;margin-top:16px;" onclick="checkout()">
        <i class="fas fa-check"></i> Buyurtma berish (${totalItems} ta)
      </button>
    `;
  }

  window.updateCartQty = function(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    updateCartUI();
  };
  window.removeFromCart = function(index) {
    cart.splice(index, 1);
    updateCartUI();
  };
  window.checkout = function() {
    if (cart.length === 0) { showToast('⚠️ Savatcha bo\'sh!'); return; }
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = total > 50 ? 0 : 5;
    showToast(`✅ Buyurtma qabul qilindi! Jami: $${(total + deliveryFee).toFixed(2)}`);
    cart = [];
    updateCartUI();
    closeModal('cartModal');
  };

  document.getElementById('cartToggle').addEventListener('click', () => { openModal('cartModal'); updateCartUI(); });

  // WISHLIST
  function updateWishlistUI() {
    const badge = document.getElementById('wishlistBadge');
    badge.textContent = wishlist.length;
    const body = document.getElementById('wishlistBody');
    if (wishlist.length === 0) {
      body.innerHTML = '<div class="wishlist-empty">❤️ Sevimlilar ro\'yxati bo\'sh</div>';
      return;
    }
    body.innerHTML = wishlist.map((item, index) => `
      <div class="wishlist-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="info">
          <h4>${item.name}</h4>
          <div class="price">$${item.price}</div>
        </div>
        <i class="fas fa-trash remove-wishlist" onclick="removeFromWishlist(${index})"></i>
      </div>
    `).join('');
  }
  window.removeFromWishlist = function(index) {
    wishlist.splice(index, 1);
    updateWishlistUI();
  };

  document.getElementById('wishlistToggle').addEventListener('click', () => { openModal('wishlistModal'); updateWishlistUI(); });

  // NOTIFICATIONS
  document.getElementById('notificationToggle').addEventListener('click', () => {
    document.getElementById('notifBadge').textContent = '0';
    openModal('notificationModal');
  });

  // PROFILE
  document.getElementById('profileToggle').addEventListener('click', () => openModal('profileModal'));
  document.querySelectorAll('.profile-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.profile-panel').forEach(p => p.classList.remove('active'));
      document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
    });
  });

  document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Tizimga kirdingiz!');
    closeModal('profileModal');
  });
  document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Ro\'yxatdan o\'tdingiz!');
    closeModal('profileModal');
  });

  // FOOD DETAIL
  function openFoodDetail(id) {
    const food = foodsData.find(f => f.id === id);
    if (!food) return;
    currentFoodId = id;
    document.getElementById('detailTitle').textContent = food.name;
    const body = document.getElementById('foodDetailBody');
    body.innerHTML = `
      <img src="${food.img}" alt="${food.name}" class="detail-img" />
      <div class="detail-row"><span class="label">Kategoriya</span><span class="value">${food.category}</span></div>
      <div class="detail-row"><span class="label">Narx</span><span class="value">$${food.price}</span></div>
      <div class="detail-row"><span class="label">Reyting</span><span class="value">⭐ ${food.rating}</span></div>
      <div class="detail-row"><span class="label">Kaloriya</span><span class="value">${food.calories} kcal</span></div>
      <div class="detail-row"><span class="label">Tayyorlash vaqti</span><span class="value">${food.time}</span></div>
      <div class="detail-row"><span class="label">Masalliqlar</span><span class="value">${food.ingredients}</span></div>
      <div class="detail-row"><span class="label">Tavsif</span><span class="value">${food.desc}</span></div>
      ${food.discount ? `<div class="detail-row"><span class="label">Chegirma</span><span class="value" style="color:#ef4444;">${food.discount}</span></div>` : ''}
      <div class="detail-actions">
        <button class="btn-primary" onclick="addToCartFromDetail()"><i class="fas fa-shopping-bag"></i> Savatchaga</button>
        <button class="btn-outline" onclick="toggleWishlistFromDetail()"><i class="fas fa-heart"></i> Sevimlilar</button>
      </div>
    `;
    openModal('foodDetailModal');
  }
  window.openFoodDetail = openFoodDetail;

  window.addToCartFromDetail = function() {
    const food = foodsData.find(f => f.id === currentFoodId);
    if (!food) return;
    const existing = cart.find(item => item.id === food.id);
    if (existing) { existing.qty++; } else { cart.push({ ...food, qty: 1 }); }
    updateCartUI();
    showToast(`✅ ${food.name} savatchaga qo'shildi!`);
    closeModal('foodDetailModal');
  };

  window.toggleWishlistFromDetail = function() {
    const food = foodsData.find(f => f.id === currentFoodId);
    if (!food) return;
    const idx = wishlist.findIndex(item => item.id === food.id);
    if (idx > -1) { wishlist.splice(idx, 1); showToast('❤️ Sevimlilardan o\'chirildi'); }
    else { wishlist.push(food); showToast('❤️ Sevimlilarga qo\'shildi'); }
    updateWishlistUI();
    closeModal('foodDetailModal');
  };

  // FILTER
  function filterFoods(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });
    const titleEl = document.getElementById('foodsPageTitle');
    const subEl = document.getElementById('foodsPageSub');
    if (category === 'all') {
      titleEl.textContent = `Barcha Taomlar (${foodsData.length})`;
      subEl.textContent = 'Eng mazali va sifatli taomlar';
    } else {
      const count = foodsData.filter(f => f.category === category).length;
      titleEl.textContent = `${category} taomlari (${count})`;
      subEl.textContent = `${category} kategoriyasidagi barcha taomlar`;
    }
    renderFoods(category);
  }

  // RENDER
  function renderCategories() {
    const grid = document.getElementById('categoryGridFull');
    grid.innerHTML = categories.map(c => `
      <div class="category-card" onclick="navigateToCategory('${c.name}')">
        <i class="fas ${c.icon}"></i>
        <span>${c.name}</span>
        <small>${c.count} taom</small>
      </div>
    `).join('');
  }

  window.navigateToCategory = function(category) {
    navigateTo('foods-page');
    setTimeout(() => filterFoods(category), 100);
  };

  function renderFoods(category = 'all') {
    const grid = document.getElementById('foodGridFull');
    const filtered = category === 'all' ? foodsData : foodsData.filter(f => f.category === category);
    
    if (filtered.length === 0) {
      grid.innerHTML = `<div style="text-align:center;padding:60px 0;opacity:0.5;font-size:1.2rem;">🍽️ Bu kategoriyada taomlar mavjud emas</div>`;
      return;
    }
    
    grid.innerHTML = filtered.map(f => `
      <div class="food-card" onclick="openFoodDetail(${f.id})">
        <div class="food-card-img">
          <img src="${f.img}" alt="${f.name}" loading="lazy" />
          ${f.discount ? `<span class="discount">${f.discount}</span>` : ''}
          <button class="fav-btn" onclick="event.stopPropagation();toggleWishlist(${f.id})"><i class="fas fa-heart"></i></button>
        </div>
        <div class="food-card-body">
          <h4>${f.name}</h4>
          <div class="price">$${f.price}</div>
          <div class="meta"><span>⭐ ${f.rating}</span><span>🕐 ${f.time}</span><span>${f.category}</span></div>
          <button class="add-cart" onclick="event.stopPropagation();addToCart(${f.id})"><i class="fas fa-shopping-bag"></i> Savatchaga</button>
        </div>
      </div>
    `).join('');
  }

  function renderCategoryFilters() {
    const container = document.getElementById('categoryFilter');
    const uniqueCategories = [...new Set(foodsData.map(f => f.category))];
    
    container.innerHTML = `
      <button class="filter-btn active" data-category="all" onclick="filterFoods('all')">Barchasi (${foodsData.length})</button>
      ${uniqueCategories.map(c => `
        <button class="filter-btn" data-category="${c}" onclick="filterFoods('${c}')">${c} (${foodsData.filter(f => f.category === c).length})</button>
      `).join('')}
    `;
  }

  window.addToCart = function(id) {
    const food = foodsData.find(f => f.id === id);
    if (!food) return;
    const existing = cart.find(item => item.id === food.id);
    if (existing) { existing.qty++; } else { cart.push({ ...food, qty: 1 }); }
    updateCartUI();
    showToast(`✅ ${food.name} savatchaga qo'shildi!`);
  };

  window.toggleWishlist = function(id) {
    const food = foodsData.find(f => f.id === id);
    if (!food) return;
    const idx = wishlist.findIndex(item => item.id === food.id);
    if (idx > -1) { wishlist.splice(idx, 1); showToast('❤️ O\'chirildi'); }
    else { wishlist.push(food); showToast('❤️ Sevimlilarga qo\'shildi'); }
    updateWishlistUI();
  };

  function renderRecipes() {
    const grid = document.getElementById('recipeGridFull');
    grid.innerHTML = recipes.map(r => `
      <div class="recipe-card">
        <img src="${r.img}" alt="${r.title}" loading="lazy" />
        <div class="recipe-card-body">
          <h4>${r.title}</h4>
          <div class="meta"><span>🕐 ${r.time}</span><span>${r.difficulty}</span></div>
          <button class="watch-btn" onclick="showToast('🎬 Video ochilmoqda...')"><i class="fas fa-play"></i> Ko‘rish</button>
        </div>
      </div>
    `).join('');
  }

  function renderRestaurants() {
    const grid = document.getElementById('restaurantGridFull');
    grid.innerHTML = restaurants.map(r => `
      <div class="restaurant-card">
        <img src="${r.img}" alt="${r.name}" loading="lazy" />
        <div class="restaurant-card-body">
          <h4>${r.name}</h4>
          <div class="info"><span>⭐ ${r.rating}</span><span>📍 ${r.distance}</span></div>
        </div>
      </div>
    `).join('');
  }

  function renderOffers() {
    const grid = document.getElementById('offerGridFull');
    grid.innerHTML = offers.map(o => `
      <div class="offer-card">
        <i class="fas fa-ticket-alt" style="font-size:2.5rem;color:var(--accent);"></i>
        <h3>${o.title}</h3>
        <span class="code">${o.code}</span>
        <p style="opacity:0.6;font-size:0.9rem;">${o.desc}</p>
        <button class="apply-btn" onclick="showToast('✅ Promo kod qo\'llandi!')">Qo‘llash</button>
      </div>
    `).join('');
  }

  // FLOATING IMAGES
  document.querySelectorAll('.float-img').forEach(el => {
    el.addEventListener('click', () => {
      const id = parseInt(el.dataset.food);
      if (id) openFoodDetail(id);
    });
  });

  // FOOTER CATEGORY LINKS
  document.querySelectorAll('.category-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const category = link.dataset.category;
      navigateTo('foods-page');
      setTimeout(() => filterFoods(category), 100);
    });
  });

  // TOAST
  window.showToast = function(msg) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3000);
  };

  // COUNTER
  const counters = document.querySelectorAll('.stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) { el.textContent = target; clearInterval(timer); }
          else el.textContent = Math.floor(current);
        }, 25);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => counterObserver.observe(c));

  // SCROLL TOP
  const scrollTopBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
  });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // HAMBURGER
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });

  // INIT
  renderCategories();
  renderCategoryFilters();
  renderFoods('all');
  renderRecipes();
  renderRestaurants();
  renderOffers();
  updateCartUI();
  updateWishlistUI();

  // RIPPLE EFFECT
  document.querySelectorAll('.btn-primary, .btn-outline, .apply-btn, .watch-btn, .add-cart, .icon-btn, .profile-tab, .filter-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      if (this.classList.contains('icon-btn') || this.classList.contains('theme-toggle') || this.classList.contains('profile-tab')) return;
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute; width: 40px; height: 40px;
        background: rgba(255,255,255,0.3); border-radius: 50%;
        left: ${x-20}px; top: ${y-20}px;
        transform: scale(0); animation: rippleAnim 0.6s ease-out;
        pointer-events: none;
      `;
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  if (!document.getElementById('rippleStyle')) {
    const style = document.createElement('style');
    style.id = 'rippleStyle';
    style.textContent = `@keyframes rippleAnim { to { transform: scale(4); opacity: 0; } }`;
    document.head.appendChild(style);
  }

  navigateTo('home');
});