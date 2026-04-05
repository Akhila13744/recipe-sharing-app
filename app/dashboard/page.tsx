"use client";

import React, { useState, useEffect } from "react";

const translations = {
  en: { 
    search: "Search recipes...", 
    order: "ORDER NOW", 
    review: "Write a review...", 
    post: "POST REVIEW",
    upload: "Share your Dish!", 
    recent: "Recently Viewed",
    back: "← BACK",
    steps: "Cooking Steps",
    rating: "Your Rating",
    feedback: "Community Feedback",
    orderSuccess: "Order Placed Successfully!",
    categories: ["All", "Veg", "Non-Veg", "Vegan", "Dessert"],
    profileTitle: "User Profile",
    logout: "Logout",
    stats: "Total Contributions",
    addRecipe: "Add New Recipe",
    save: "Save Recipe",
    titlePlace: "Recipe Title...",
    urlPlace: "Image URL..."
  },
  kn: { 
    search: "ಅಡುಗೆಯನ್ನು ಹುಡುಕಿ...", 
    order: "ಈಗಲೇ ಆರ್ಡರ್ ಮಾಡಿ", 
    review: "ವಿಮರ್ಶೆ ಬರೆಯಿರಿ...", 
    post: "ಸಲ್ಲಿಸು",
    upload: "ನಿಮ್ಮ ಅಡುಗೆಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ!", 
    recent: "ಇತ್ತೀಚೆಗೆ ವೀಕ್ಷಿಸಿದವು",
    back: "← ಹಿಂದೆ",
    steps: "ಅಡುಗೆ ಹಂತಗಳು",
    rating: "ನಿಮ್ಮ ರೇಟಿಂಗ್",
    feedback: "ಸಮುದಾಯದ ಪ್ರತಿಕ್ರಿಯೆ",
    orderSuccess: "ಆರ್ಡರ್ ಯಶಸ್ವಿಯಾಗಿದೆ!",
    categories: ["ಎಲ್ಲಾ", "ಸಸ್ಯಾಹಾರಿ", "ಮಾಂಸಾಹಾರಿ", "ವೇಗನ್", "ಸಿಹಿ ತಿಂಡಿ"],
    profileTitle: "ಬಳಕೆದಾರರ ಪ್ರೊಫೈಲ್",
    logout: "ನಿರ್ಗಮಿಸಿ",
    stats: "ಒಟ್ಟು ಕೊಡುಗೆಗಳು",
    addRecipe: "ಹೊಸ ಅಡುಗೆ ಸೇರಿಸಿ",
    save: "ಉಳಿಸಿ",
    titlePlace: "ಅಡುಗೆಯ ಹೆಸರು...",
    urlPlace: "ಚಿತ್ರದ ಲಿಂಕ್..."
  },
  hi: { 
    search: "नुस्खे खोजें...", 
    order: "अभी ऑर्डर करें", 
    review: "समीक्षा लिखें...", 
    post: "समीक्षा भेजें",
    upload: "अपनी डिश साझा करें!", 
    recent: "हाल ही में देखे गए",
    back: "← पीछे",
    steps: "बनाने की विधि",
    rating: "आपकी रेटिंग",
    feedback: "समुदाय की प्रतिक्रिया",
    orderSuccess: "ऑर्डर सफल रहा!",
    categories: ["सभी", "शाकाहारी", "मांसाहारी", "वीगन", "मिठाई"],
    profileTitle: "उपयोगकर्ता प्रोफ़ाइल",
    logout: "लॉग आउट",
    stats: "कुल योगदान",
    addRecipe: "नई रेसिपी जोड़ें",
    save: "रेसिपी सहेजें",
    titlePlace: "रेसिपी का नाम...",
    urlPlace: "इमेज URL..."
  }
};

const initialRecipes = [
  { id: "1", title: "Butter Chicken", category: "Non-Veg", img: "https://static.toiimg.com/thumb/74654861.cms?width=573&height=430", steps: ["Marinate chicken in spices and yogurt.", "Sauté onions and tomatoes for base.", "Add cream and butter to create gravy.", "Simmer chicken until tender."], cost: 100 },
  { id: "2", title: "Paneer Tikka", category: "Veg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgyeu6pzzp1ny2NDhWB2qDdAs5m0erB2RgOA&s", steps: ["Dice paneer and veggies into cubes.", "Coat in spiced yogurt marinade.", "Skewer and grill until charred.", "Serve with mint chutney."], cost: 100 },
  { id: "3", title: "Masala Dosa", category: "Vegan", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrPhZFMnmnCwPOJBM0jUUcr2qLF1q10-o3RQ&s", steps: ["Prepare fermented rice batter.", "Make potato masala filling.", "Spread batter thinly on tawa.", "Add filling and fold when crisp."], cost: 100 },
  { id: "4", title: "Veg Biryani", category: "Veg", img: "https://www.indianhealthyrecipes.com/wp-content/uploads/2019/04/veg-biryani-recipe.jpg", steps: ["Parboil basmati rice with spices.", "Cook veggies in biryani masala.", "Layer rice and veg in a pot.", "Dum cook for 20 mins on low heat."], cost: 100 },
  { id: "5", title: "Chole Bhature", category: "Veg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnv8nOd0cc9Nemr_y1JLV41wTUUBg3vYAq2w&s", steps: ["Soak and pressure cook chickpeas.", "Make spicy onion-tomato masala.", "Knead bhatura dough with yogurt.", "Deep fry bhature until puffed."], cost: 100 },
  { id: "6", title: "Gulab Jamun", category: "Dessert", img: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?q=80&w=500", steps: ["Make dough with khoya and flour.", "Roll into small smooth balls.", "Deep fry on low heat until brown.", "Soak in warm sugar syrup."], cost: 100 },
  { id: "7", title: "Hyd Biryani", category: "Non-Veg", img: "https://media-assets.swiggy.com/swiggy/image/upload/f_auto,q_auto,fl_lossy/RX_THUMBNAIL/IMAGES/VENDOR/2024/11/8/85574bb2-3966-4c8e-9de4-ced12e408a2c_960488.jpg", steps: ["Marinate meat with ginger-garlic.", "Layer raw meat with half-cooked rice.", "Add saffron milk and fried onions.", "Cook in 'Dum' style for 1 hour."], cost: 100 },
  { id: "8", title: "Palak Paneer", category: "Veg", img: "https://www.indianveggiedelight.com/wp-content/uploads/2017/10/palak-paneer-recipe-featured.jpg", steps: ["Blanch and puree spinach leaves.", "Sauté paneer cubes until golden.", "Cook spinach with garlic and cream.", "Mix paneer and simmer for 5 mins."], cost: 100 },
  { id: "9", title: "Margherita Pizza", category: "Veg", img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=500", steps: ["Roll out fresh pizza dough.", "Spread tomato sauce and basil.", "Top with fresh mozzarella slices.", "Bake at 250°C until crust is crisp."], cost: 100},
  { id: "10", title: "Sushi Platter", category: "Non-Veg", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=500", steps: ["Season sushi rice with vinegar.", "Place nori on a bamboo mat.", "Layer rice, fish, and cucumber.", "Roll tightly and slice with wet knife."], cost: 100},
  { id: "11", title: "Pasta Alfredo", category: "Veg", img: "https://www.vanillabeancuisine.com/wp-content/uploads/2024/12/Spaghetti-Alfredo-FEAT-IMAGE.jpg", steps: ["Boil fettuccine until al dente.", "Melt butter with heavy cream.", "Stir in parmesan until smooth.", "Toss pasta in the creamy sauce."], cost: 100 },
  { id: "12", title: "Rogan Josh", category: "Non-Veg", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Rogan_Josh_Kashmiri.jpg/330px-Rogan_Josh_Kashmiri.jpg", steps: ["Brown meat in hot oil.", "Add Kashmiri red chili and ginger.", "Simmer with yogurt and spices.", "Cook until meat falls off the bone."], cost: 100 },
  { id: "13", title: "Thai Green Curry", category: "Vegan", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZjhB18Y1oSwEfLhhXqEASmUWlEWrPH416sw&s", steps: ["Sauté green curry paste.", "Add coconut milk and lemongrass.", "Mix in veggies and protein.", "Season with fish sauce and basil."], cost: 100 },
  { id: "14", title: "Masala Chai", category: "Veg", img: "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?q=80&w=500", steps: ["Boil water with ginger and cloves.", "Add tea leaves and sugar.", "Pour in milk and bring to boil.", "Strain into a cup and serve."], cost: 100 },
  { id: "15", title: "Dal Makhani", category: "Veg", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=500", steps: ["Soak black lentils overnight.", "Pressure cook until very soft.", "Slow cook with butter and cream.", "Temper with garlic and kashmiri mirch."], cost: 100 },
  { id: "16", title: "Chicken Tacos", category: "Non-Veg", img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=500", steps: ["Season chicken strips with cumin.", "Char-grill tortillas on open flame.", "Fill with chicken, salsa, and lime.", "Top with cilantro and onion."], cost: 100 },
  { id: "17", title: "Samosa Chaat", category: "Veg", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlqVZuk--r2_lu7D5VhGix4N-7Ne54GuTdQg&s", steps: ["Crush fresh samosas in a bowl.", "Top with spiced chickpea curry.", "Add yogurt, tamarind, and mint chutney.", "Garnish with sev and pomegranate."], cost: 100 },
  { id: "18", title: "Mutton Korma", category: "Non-Veg", img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=500", steps: ["Sauté onions until golden brown.", "Add meat and nut-based paste.", "Simmer with cardamoms and cream.", "Cook until oil separates from gravy."], cost: 100 },
  { id: "19", title: "Lava Cake", category: "Dessert", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlKAX5GotGxg7muFfy1QgJum-y25TryzlWFg&s", steps: ["Melt chocolate with butter.", "Whisk in eggs, sugar, and flour.", "Bake at 200°C for exactly 10 mins.", "Serve warm for a gooey center."], cost: 100 },
  { id: "20", title: "Avocado Toast", category: "Vegan", img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=500", steps: ["Toast sourdough bread slices.", "Mash avocado with salt and lemon.", "Spread thick layer on the toast.", "Top with chili flakes and seeds."], cost: 100 },
  { id: "21", title: "Chicken Ramen", category: "Non-Veg", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=500", steps: ["Simmer chicken stock with ginger.", "Boil ramen noodles until soft.", "Top with sliced pork and egg.", "Add seaweed and green onions."], cost: 100 },
  { id: "22", title: "Fruit Parfait", category: "Dessert", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=500", steps: ["Layer Greek yogurt in a glass.", "Add fresh berries and honey.", "Top with crunchy granola.", "Repeat layers and chill."], cost: 100 },
  { id: "23", title: "Tandoori Fish", category: "Non-Veg", img: "https://www.licious.in/blog/wp-content/uploads/2020/12/Tandoori-Fish.jpg", steps: ["Marinate fish in tandoori masala.", "Let it sit for 30 minutes.", "Grill in tandoor or oven.", "Garnish with lemon and onion."], cost: 100 },
  { id: "24", title: "Greek Salad", category: "Veg", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=500", steps: ["Chop cucumbers, tomatoes, onions.", "Add olives and feta cheese cubes.", "Drizzle olive oil and oregano.", "Toss gently and serve cold."], cost: 100 },
  { id: "25", title: "Falafel Wrap", category: "Vegan", img: "https://gourmandelle.com/wp-content/uploads/2018/02/falafel-wrap-falafel-la-lipie-reteta-1.jpg", steps: ["Fry chickpea falafel balls.", "Warm up pita bread or tortilla.", "Spread hummus and add veggies.", "Wrap tightly with tahini sauce."], cost: 100 },
  { id: "26", title: "Pancakes", category: "Veg", img: "https://www.inspiredtaste.net/wp-content/uploads/2025/07/Pancake-Recipe-1.jpg", steps: ["Mix flour, milk, and eggs.", "Pour batter onto hot griddle.", "Flip when bubbles appear.", "Serve with maple syrup."], cost: 100 },
  { id: "27", title: "Beef Burger", category: "Non-Veg", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500", steps: ["Season and grill beef patty.", "Toast burger buns with butter.", "Add cheese, lettuce, and tomato.", "Spread secret sauce and assemble."], cost: 100 },
  { id: "28", title: "Mango Sticky Rice", category: "Vegan", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN35wnHmrY5h14DChWbV-aPYvwBoS0jfvp-w&s", steps: ["Steam glutinous rice.", "Stir in sweetened coconut milk.", "Slice fresh ripe mangoes.", "Serve rice warm with mangoes."], cost: 100 },
  { id: "29", title: "Aloo Gobi", category: "Vegan", img: "https://shwetainthekitchen.com/wp-content/uploads/2024/01/aloo-gobi.jpg", steps: ["Sauté cumin and turmeric in oil.", "Add potatoes and cauliflower.", "Cook on low heat until tender.", "Garnish with fresh coriander."], cost: 100 },
  { id: "30", title: "Shrimp Scampi", category: "Non-Veg", img: "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?q=80&w=500", steps: ["Sauté shrimp in garlic and butter.", "Add white wine and lemon juice.", "Toss with boiled linguine pasta.", "Finish with parsley and pepper."], cost: 100 },
  { id: "31", title: "Blueberry Muffin", category: "Dessert", img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?q=80&w=500", steps: ["Whisk batter with fresh blueberries.", "Fill muffin liners to the top.", "Bake at 190°C for 20 minutes.", "Cool on a wire rack before serving."], cost: 100 },
  { id: "32", title: "Mushroom Risotto", category: "Veg", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=500", steps: ["Sauté mushrooms and arborio rice.", "Add warm broth one ladle at a time.", "Stir continuously until creamy.", "Fold in parmesan and butter."], cost: 100 },
  { id: "33", title: "Egg Fried Rice", category: "Non-Veg", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=500", steps: ["Scramble eggs in a hot wok.", "Add day-old rice and veggies.", "Season with soy sauce and sesame oil.", "Toss on high heat until fragrant."], cost: 100 },
  { id: "34", title: "Gazpacho", category: "Vegan", img: "https://www.inspiredtaste.net/wp-content/uploads/2023/08/Roasted-Tomato-Gazpacho-1200.jpg", steps: ["Blend raw tomatoes and peppers.", "Add cucumber, garlic, and vinegar.", "Strain for a smooth texture.", "Chill for 2 hours before serving."],cost: 100 },
  { id: "35", title: "Cheese Quesadilla", category: "Veg", img: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?q=80&w=500", steps: ["Place cheese on half a tortilla.", "Fold and grill until melted.", "Serve with salsa and sour cream.", "Cut into triangles."], cost: 100 },
  { id: "36", title: "Baklava", category: "Dessert", img: "https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=500", steps: ["Layer phyllo pastry with butter.", "Fill with crushed nuts and cinnamon.", "Bake until golden and crisp.", "Pour honey syrup over warm pastry."], cost: 100 },
  { id: "37", title: "Pad Thai", category: "Non-Veg", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=500", steps: ["Soak flat rice noodles.", "Stir fry with shrimp and tofu.", "Add tamarind paste and peanuts.", "Garnish with bean sprouts and lime."], cost: 100 },
  { id: "38", title: "Hummus Plate", category: "Vegan", img: "https://reluctantentertainer.com/wp-content/uploads/2025/05/Hummus-Plates.jpg", steps: ["Blend chickpeas, tahini, and lemon.", "Spread in a shallow bowl.", "Top with olive oil and paprika.", "Serve with warm pita and olives."], cost: 100 },
  { id: "39", title: "Chicken Caesar", category: "Non-Veg", img: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=500", steps: ["Grill chicken breast until juicy.", "Toss romaine lettuce with dressing.", "Add croutons and parmesan cheese.", "Top with sliced chicken strips."], cost: 100 },
  { id: "40", title: "Churros", category: "Dessert", img: "https://images.unsplash.com/photo-1583064313642-a7c149480c7e?q=80&w=500", steps: ["Pipe dough into hot frying oil.", "Fry until golden and crunchy.", "Roll in cinnamon sugar mix.", "Serve with chocolate dipping sauce."], cost: 100 }
];

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [isDark, setIsDark] = useState(false);
  const [lang, setLang] = useState<"en" | "kn" | "hi">("en");
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);
  const [category, setCategory] = useState("All");
  const [showProfile, setShowProfile] = useState(false);
  const [orderState, setOrderState] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  // --- PERSISTENT STATES ---
  const [userRecipes, setUserRecipes] = useState<any[]>([]);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [recentViewed, setRecentViewed] = useState<any[]>([]);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [reviews, setReviews] = useState<Record<string, any[]>>({});
  
  // Form State
  const [newRecipe, setNewRecipe] = useState({ title: "", img: "", category: "Veg" });
  const [reviewInput, setReviewInput] = useState("");

  useEffect(() => {
    const savedRecipes = localStorage.getItem("user_recipes");
    const savedLiked = localStorage.getItem("recipe_liked");
    const savedRecent = localStorage.getItem("recipe_recent");
    const savedRatings = localStorage.getItem("recipe_ratings");
    const savedReviews = localStorage.getItem("recipe_reviews");

    if (savedRecipes) setUserRecipes(JSON.parse(savedRecipes));
    if (savedLiked) setLiked(JSON.parse(savedLiked));
    if (savedRecent) setRecentViewed(JSON.parse(savedRecent));
    if (savedRatings) setRatings(JSON.parse(savedRatings));
    if (savedReviews) setReviews(JSON.parse(savedReviews));
  }, []);

  useEffect(() => { localStorage.setItem("user_recipes", JSON.stringify(userRecipes)); }, [userRecipes]);
  useEffect(() => { localStorage.setItem("recipe_liked", JSON.stringify(liked)); }, [liked]);
  useEffect(() => { localStorage.setItem("recipe_recent", JSON.stringify(recentViewed)); }, [recentViewed]);
  useEffect(() => { localStorage.setItem("recipe_ratings", JSON.stringify(ratings)); }, [ratings]);
  useEffect(() => { localStorage.setItem("recipe_reviews", JSON.stringify(reviews)); }, [reviews]);

  const allRecipes = [...initialRecipes, ...userRecipes];
  const t = translations[lang];

  const handleOpenRecipe = (recipe: any) => {
    setSelectedRecipe(recipe);
    setOrderState(false);
    setRecentViewed(prev => {
      const filtered = prev.filter(r => r.id !== recipe.id);
      return [recipe, ...filtered].slice(0, 6);
    });
  };

  const handleSaveRecipe = () => {
    if (!newRecipe.title || !newRecipe.img) return;
    const recipeToAdd = {
      ...newRecipe,
      id: Date.now().toString(),
      steps: ["Prepare ingredients.", "Cook as per preference.", "Serve hot!"] 
    };
    setUserRecipes([recipeToAdd, ...userRecipes]);
    setNewRecipe({ title: "", img: "", category: "Veg" });
    setShowAddModal(false);
  };

  const handlePostReview = () => {
    if (!reviewInput.trim()) return;
    const newReview = { text: reviewInput, date: new Date().toLocaleDateString(), user: "Rekha T" };
    setReviews(prev => ({ ...prev, [selectedRecipe.id]: [newReview, ...(prev[selectedRecipe.id] || [])] }));
    setReviewInput("");
  };

  return (
    <div className={`min-h-screen relative transition-all duration-700 ${isDark ? "text-white bg-zinc-950" : "text-stone-900 bg-stone-50"}`}>
      
      {/* Background Image Layer */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <img src="https://images.unsplash.com/photo-1506368249639-73a05d6f6488?q=80&w=2000" className="w-full h-full object-cover" alt="bg" />
      </div>

      <div className="relative z-10">
        <nav className={`flex justify-between items-center p-6 sticky top-0 z-50 px-10 border-b backdrop-blur-2xl ${isDark ? "bg-black/50 border-white/10" : "bg-white/60 border-black/5"}`}>
          <h1 className="text-2xl font-black text-orange-600 tracking-tighter cursor-pointer" onClick={() => setSelectedRecipe(null)}>RecipeShare</h1>
          
          <div className="flex items-center gap-4">
            <button onClick={() => setShowAddModal(true)} className="hidden md:block bg-orange-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all">
              + {t.addRecipe}
            </button>
            <select value={lang} onChange={(e) => setLang(e.target.value as any)} className={`bg-transparent font-bold text-xs border rounded-xl p-2 outline-none ${isDark ? "border-white/20" : "border-black/10"}`}>
              <option value="en">EN</option>
              <option value="kn">ಕನ್ನಡ</option>
              <option value="hi">हिन्दी</option>
            </select>
            <button onClick={() => setIsDark(!isDark)} className="p-2 border rounded-xl transition-colors">{isDark ? "☀️" : "🌙"}</button>
            <button onClick={() => setShowProfile(true)} className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center text-white font-black hover:scale-110 active:scale-95 transition-all shadow-lg">R</button>
          </div>
        </nav>

        {/* --- PROFILE MODAL --- */}
        {showProfile && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md transition-opacity" onClick={() => setShowProfile(false)}>
             <div className={`w-full max-w-sm p-10 rounded-[3rem] border shadow-2xl text-center relative overflow-hidden ${isDark ? "bg-zinc-900 border-white/10" : "bg-white border-stone-200"}`} onClick={e => e.stopPropagation()}>
                <button onClick={() => setShowProfile(false)} className="absolute top-6 right-8 text-xl font-bold opacity-40 hover:opacity-100">×</button>
                <div className="w-24 h-24 bg-orange-600 rounded-full flex items-center justify-center text-white text-4xl font-black mx-auto mb-6 shadow-xl">A</div>
                <h2 className="text-2xl font-black uppercase tracking-tighter mb-2">{t.profileTitle}</h2>
                <div className="mb-8">
                  <p className="text-sm font-bold opacity-80">Akhila M</p>
                  <p className="text-[10px] opacity-40 uppercase tracking-widest">mailID: aakila0000ak@gmail.com</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className={`p-4 rounded-3xl ${isDark ? "bg-white/5" : "bg-stone-50"}`}>
                    <p className="text-[10px] font-bold uppercase opacity-40 leading-tight">{t.stats}</p>
                    <p className="text-2xl font-black text-orange-600">{userRecipes.length}</p>
                  </div>
                  <div className={`p-4 rounded-3xl ${isDark ? "bg-white/5" : "bg-stone-50"}`}>
                    <p className="text-[10px] font-bold uppercase opacity-40 leading-tight">Reviews</p>
                    <p className="text-2xl font-black text-orange-600">{Object.keys(reviews).reduce((acc, key) => acc + reviews[key].length, 0)}</p>
                  </div>
                </div>

                <button onClick={() => setShowProfile(false)} className="w-full py-4 bg-orange-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-orange-700 transition-colors">{t.logout}</button>
             </div>
          </div>
        )}

        {/* ADD RECIPE MODAL */}
        {showAddModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md" onClick={() => setShowAddModal(false)}>
            <div className={`w-full max-w-md p-8 rounded-[3rem] border shadow-2xl ${isDark ? "bg-zinc-900 border-white/10" : "bg-white border-stone-200"}`} onClick={e => e.stopPropagation()}>
              <h2 className="text-2xl font-black mb-6 uppercase tracking-tighter">{t.addRecipe}</h2>
              <div className="space-y-4">
                <input 
                  className={`w-full p-4 rounded-2xl border bg-transparent ${isDark ? "border-white/10" : "border-stone-200"}`}
                  placeholder={t.titlePlace} 
                  value={newRecipe.title} 
                  onChange={e => setNewRecipe({...newRecipe, title: e.target.value})}
                />
                <input 
                  className={`w-full p-4 rounded-2xl border bg-transparent ${isDark ? "border-white/10" : "border-stone-200"}`}
                  placeholder={t.urlPlace} 
                  value={newRecipe.img} 
                  onChange={e => setNewRecipe({...newRecipe, img: e.target.value})}
                />
                <select 
                  className={`w-full p-4 rounded-2xl border bg-transparent ${isDark ? "border-white/10" : "border-stone-200"}`}
                  value={newRecipe.category}
                  onChange={e => setNewRecipe({...newRecipe, category: e.target.value})}
                >
                  {t.categories.filter(c => c !== "All").map((c, i) => (
                    <option key={i} value={["Veg", "Non-Veg", "Vegan", "Dessert"][i]} className="text-black">{c}</option>
                  ))}
                </select>
                <button onClick={handleSaveRecipe} className="w-full py-4 bg-orange-600 text-white rounded-2xl font-black uppercase tracking-widest">{t.save}</button>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Main Content (Toggle between Grid and Recipe Detail) */}
          {!selectedRecipe ? (
            <>
              {/* Categories Filter */}
              <div className="flex gap-4 overflow-x-auto pb-8 mb-4 no-scrollbar">
                {t.categories.map((c, i) => (
                  <button 
                    key={i} 
                    onClick={() => setCategory(i === 0 ? "All" : ["Veg", "Non-Veg", "Vegan", "Dessert"][i-1])}
                    className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border transition-all ${
                      (category === "All" && i === 0) || (category === ["Veg", "Non-Veg", "Vegan", "Dessert"][i-1]) 
                      ? "bg-orange-600 text-white border-orange-600" 
                      : "border-orange-600/20 text-orange-600 hover:bg-orange-600/5"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {/* Recently Viewed */}
              {recentViewed.length > 0 && (
                <div className="mb-12">
                  <h4 className="text-xs font-black uppercase tracking-widest text-orange-600 mb-6">{t.recent}</h4>
                  <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                    {recentViewed.map((r) => (
                      <div key={r.id} onClick={() => handleOpenRecipe(r)} className="min-w-[120px] cursor-pointer group">
                        <img src={r.img} className="h-20 w-full object-cover rounded-2xl mb-2 grayscale group-hover:grayscale-0 transition-all duration-500" alt="recent" />
                        <p className="text-[10px] font-bold text-center truncate">{r.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Search Bar */}
              <div className="mb-12">
                <input 
                  className={`w-full p-6 rounded-[2rem] border bg-transparent text-xl font-black uppercase tracking-tighter placeholder:opacity-20 outline-none ${isDark ? "border-white/10" : "border-stone-200 shadow-sm"}`}
                  placeholder={t.search} 
                  value={search} 
                  onChange={(e) => setSearch(e.target.value)} 
                />
              </div>

              {/* Recipe Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {allRecipes.filter(r => (category === "All" || r.category === category) && r.title.toLowerCase().includes(search.toLowerCase())).map((r) => (
                  <div key={r.id} className={`group relative rounded-[2.5rem] overflow-hidden border transition-all hover:translate-y-[-5px] ${isDark ? "bg-black/40 border-white/10" : "bg-white border-stone-200 shadow-md"}`}>
                    <div className="h-48 overflow-hidden relative">
                      <img src={r.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={r.title} />
                      <div className="absolute top-4 right-4 bg-orange-600 text-white text-[8px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{r.category}</div>
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="font-black mb-4 uppercase tracking-tighter truncate">{r.title}</h3>
                      <button onClick={() => handleOpenRecipe(r)} className="w-full bg-orange-600 text-white py-3 rounded-2xl font-black text-[10px] tracking-widest uppercase hover:bg-orange-700 transition-colors">OPEN RECIPE</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* DETAILED VIEW */
            <div className="max-w-3xl mx-auto pb-20">
              <button onClick={() => setSelectedRecipe(null)} className="mb-6 font-bold text-orange-600 uppercase text-xs tracking-widest flex items-center gap-2 hover:translate-x-[-4px] transition-transform">{t.back}</button>
              <div className={`p-10 rounded-[3rem] border ${isDark ? "bg-black border-white/10" : "bg-white border-stone-200 shadow-xl"}`}>
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">{selectedRecipe.title}</h2>
                    <span className="text-[10px] font-black uppercase text-orange-600 border border-orange-600/30 px-3 py-1 rounded-full">{selectedRecipe.category}</span>
                  </div>
                  <button onClick={() => setOrderState(true)} className="px-6 py-3 bg-orange-600 text-white rounded-2xl font-black text-[10px] tracking-widest uppercase active:scale-95 transition-all shadow-lg hover:bg-orange-700">
                    {orderState ? t.orderSuccess : t.order}
                  </button>
                </div>

                <div className="mb-10">
                  <h4 className="text-orange-600 font-black text-xs uppercase mb-6 tracking-widest">{t.steps}</h4>
                  <div className="space-y-12">
                    {selectedRecipe.steps.map((s: string, i: number) => (
                      <div key={i} className="flex flex-col gap-6">
                        <div className="flex gap-6 items-start">
                          <span className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-black flex-shrink-0 shadow-lg">{i + 1}</span>
                          <p className="text-xl font-medium opacity-80 leading-relaxed pt-1">{s}</p>
                        </div>
                        <div className={`w-full h-48 rounded-[2rem] border-2 border-dashed flex items-center justify-center relative overflow-hidden ${isDark ? "border-white/10 bg-white/5" : "border-stone-200 bg-stone-50"}`}>
                           <img src={selectedRecipe.img} className="w-full h-full object-cover opacity-10 absolute inset-0 grayscale" alt="step-bg" />
                           <p className="text-[10px] font-black uppercase opacity-20 relative z-10">Step {i+1} Illustration</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-10 border-orange-600/10">
                  <h4 className="text-xs font-black uppercase mb-6 tracking-widest text-orange-600">{t.feedback}</h4>
                  <div className="flex gap-4 mb-8">
                    <input 
                      value={reviewInput} 
                      onChange={(e) => setReviewInput(e.target.value)} 
                      placeholder={t.review} 
                      className={`flex-1 p-5 rounded-[1.5rem] border bg-transparent outline-none transition-all focus:border-orange-600 ${isDark ? "border-white/10" : "border-stone-200"}`} 
                    />
                    <button onClick={handlePostReview} className="px-8 bg-orange-600 text-white rounded-[1.5rem] font-black text-[10px] uppercase shadow-md hover:bg-orange-700 transition-colors">{t.post}</button>
                  </div>
                  <div className="space-y-4">
                    {(reviews[selectedRecipe.id] || []).map((rev, idx) => (
                      <div key={idx} className={`p-6 rounded-[2rem] ${isDark ? "bg-white/5 border border-white/5" : "bg-stone-50 border border-stone-100"}`}>
                        <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-orange-600/20 text-orange-600 flex items-center justify-center text-[8px] font-black uppercase">{rev.user[0]}</div>
                            <span className="text-[10px] font-black uppercase text-orange-600">{rev.user}</span>
                          </div>
                          <span className="text-[10px] opacity-40 font-bold">{rev.date}</span>
                        </div>
                        <p className="text-sm opacity-80 leading-relaxed italic">"{rev.text}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <style jsx>{`.no-scrollbar::-webkit-scrollbar { display: none; }`}</style>
    </div>
  );
}