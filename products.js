// ===== ده الملف الوحيد اللي هتعدّل فيه =====
const SHOP = { whatsapp:'201026247422', vodafone:'01026247422', instapay:'mo2menipa@instapay' };

// لكل عطر سطر: الاسم، السعر، الصورة (جوه فولدر images)، والوصف (اختياري)
const PRODUCTS = [
  { name:'Valentino Uomo',   price:1700, img:'Valentino Uomo Born in Roma EDP Intense For Men.jpg',type:'men', desc:'Born in Roma EDP Intense For Men - 100ml' },
  { name:' JEAN PAUL',  price:2000, img:'JEAN PAUL Gaultier LA BELLE EDP 100ml.jpg',type:'women', desc:'Gaultier LA BELLE EDP - 100ml ' },
  { name:'CREED ', price:1800, img:'CREED Avantus 100ml.jpg',type:'men', desc:'Avantus - 100ml ' },
  { name:'JEAN PAUL ', price:1800, img:'JEAN PAUL Gaultiet Scandal Le Parfum.jpg',type:'women', desc:'Gaultiet Scandal Le Parfum - 100ml    ' },
  { name:'Assaf Arrogate',   price:1700, img:'Assaf Arrogate Pink Set 200ml.jpg',type:'boxes', desc:'Pink Set - 200ml' },
  { name:' ASSAF',  price:2800, img:'ASSAF.jpg',type:'boxes', desc:' LA BELLE EDP - 100ml ' },
  { name:'Stronger With You ', price:1800, img:'Armani Stronger With You Intensely EDP 100ml.jpg',type:'men', desc:'Armani Stronger With You Intensely EDP - 100ml ' },
  { name:'TOM FORD ', price:1800, img:'TOM FORD.jpg',type:'men', desc:'Gaultiet Scandal Le Parfum - 100ml    ' }, 
  { name:'Louis Vuitton',   price:2000, img:'Louis Vuitton Imagination 100 ml.jpg',type:'men', desc:'Louis Vuitton Imagination - 100 ml' },
  { name:' Louis Vuitton',  price:2000, img:'Louis Vuitton Les Sables Roses EDP - 75 ml.jpg',type:'men', desc:'Les Sables Roses EDP - 75 ml ' },
  { name:'IBRAQ EMERALD ', price:1800, img:'IBRAQ EMERALD SOUL DIAMOND EAU de Parfum - 150ml.jpg',type:'men', desc:'IBRAQ EMERALD SOUL DIAMOND EAU de Parfum - 150ml ' },
  { name:'Ibrahim Al Qurashi ', price:1800, img:'Ibrahim Al Qurashi Nude Coral Diamond - 200ml.jpg',type:'both', desc:'Ibrahim Al Qurashi Nude Coral Diamond - 200ml    ' },
  { name:'Viktor&Rolf',   price:1700, img:'Viktor&Rolf SpiceBomb Extreme Eau de Parfum - 90ml.jpg',type:'men', desc:'Viktor&Rolf SpiceBomb Extreme Eau de Parfum - 90ml' },
  { name:' Ysl',  price:1800, img:'Ysl Supreme Bouquet - 75 ml.jpg',type:'men', desc:'Ysl Supreme Bouquet - 75 ml ' },
  { name:'Yves Saint Libre ', price:1800, img:'Yves Saint Libre Le Parfum For Women - 90 ml.jpg',type:'women', desc:'Yves Saint Libre Le Parfum For Women - 90 ml ' },
  { name:'JEAN PAUL ', price:2000, img:'Jean Paul Gaultier Le Male Le Parfum - 125ml.jpg',type:'men', desc:'Jean Paul Gaultier Le Male Le Parfum - 125ml   ' },
  { name:'Hersh Rouge',   price:1700, img:'Hersh Rouge Perfume For Women - 100ml.jpg',type:'women', desc:'Hersh Rouge Perfume For Women - 100ml' },
  { name:' Ibraheem Al Qurashi',  price:1800, img:'Ibraheem Al Qurashi Pink Diamond Sakura - 150ml.jpg',type:'women', desc:'Ibraheem Al Qurashi Pink Diamond Sakura - 150ml ' },
  { name:'KayaliVanilla Candy ', price:1800, img:'KayaliVanilla Candy Rock Suger Eau De Parfum - 100ml.jpg',type:'women', desc:'KayaliVanilla Candy Rock Suger Eau De Parfum - 100ml ' },
  { name:' Kilian Angels ', price:1800, img:'Kilian Angels Share Edp -  100ml.jpg',type:'women', desc:'Kilian Angels Share Edp -  50ml.jpg    ' },
  { name:' Marly Althair',  price:1800, img:'Parfume de Marly Althair Eau de parfum For men.jpg',type:'men', desc:'Parfume de Marly Althair Eau de parfum For men - 100ml ' },
  { name:'Billie Eilish Perfume ', price:2500, img:'Billie Eilish Perfume for women - 30 ml.jpg',type:'boxes', desc:'Billie Eilish Perfume for women - 30 ml ' },
  { name:' Gucci Guilty ', price:1800, img:'Gucci Guilty Eau de Parfum Intense - 90ml.jpg',type:'men', desc:'Gucci Guilty Eau de Parfum Intense - 90ml    ' },
  { name:'Chanel Bleu ' , price: 1800, img:'Chanel Bleu De Chanel Edp - 100 ml.jpg',type:'men',desc:'Chanel Bleu De Chanel Edp - 100 ml' },
  { name:'KAYALI ' , price: 1800, img:'KAYALI Vanilla 28 Eau De Parfum - 100ml.jpg',type:'women',desc:'KAYALI Vanilla 28 Eau De Parfum - 100ml' },
  { name:'Jean Paul Gaultier Divine ' , price: 2000, img:'Jean Paul Gaultier Divine Le Parfum - 100ml.jpg',type:'women',desc:'Jean Paul Gaultier Divine Le Parfum - 100ml' },
  { name:'ASSAF Arrogate Collection ' , price: 2700, img:'ASSAF Arrogate Collection Set - 50 ml.jpg',type:'women',desc:'ASSAF Arrogate Collection Set - 50 ml' },
  { name:'Yves Saint Laurent ' , price: 1800, img:'Yves Saint Laurent Y Eau de Parfum For Men - 100 ml.jpg',type:'men',desc:'Yves Saint Laurent Y Eau de Parfum For Men - 100 ml' },
  { name:'Valentino Donna  ' , price: 1800, img:'Valentino Donna Pink Pp - 100 ml.jpg',type:'women',desc:'Valentino Donna Pink Pp - 100 ml' },
  { name:'IBRAQ Moon Collection ' , price: 2500, img:'The Moon Collection  Perfume Set By IBRAQ.jpg',type:'boxes',desc:'The Moon Collection  Perfume Set By IBRAQ' },
  { name:'Miss Dior Rose' , price: 1800, img:'Miss Dior Rose N-Roses Eau de Toilette.jpg',type:'women',desc:'Miss Dior Rose N-Roses Eau de Toilette - 100ml' },
  { name:'Mancera Roses Vanille ' , price: 1800, img:'Mancera Roses Vanille For Men Eau de Parfum - 120 ml.jpg',type:'men',desc:'Mancera Roses Vanille For Men Eau de Parfum - 120 ml' },
  { name:'Mancera Red Tobacco  ' , price: 1800, img:'Mancera Red Tobacco Eau de Parfum - 120 ml.jpg',type:'both',desc:'Mancera Red Tobacco Eau de Parfum - 120 ml' },
  { name:'Libre Vanille Couture ' , price: 1800, img:'Libre Vanille Couture Eau de Parfum by Yves Saint Laurent.jpg',type:'both',desc:'Libre Vanille Couture Eau de Parfum by Yves Saint Laurent - 100ml' },
  { name:'Lattafa Raghba ' , price: 1800, img:'Lattafa Raghba Eau de Parfum - 100 ml.jpg',type:'women',desc:'Lattafa Raghba Eau de Parfum - 100 ml' },
  { name:'Lattafa His Confession ' , price: 1800, img:'Lattafa His Confession Eau De Parfum For Men - 100 ml.jpg',type:'men',desc:'Lattafa His Confession Eau De Parfum For Men - 100 ml' },
  { name:'Lattafa Eclaire Collection ' , price: 2700, img:'Lattafa Eclaire Collection Banoffi - 30ml.jpg',type:'boxes',desc:'Lattafa Eclaire Collection Banoffi - 30ml' },
  { name:'Kayali Eden  ' , price: 1800, img:'Kayali Eden Juicy Apple 01 Eau de Parfum - 100 ml.jpg',type:'both',desc:'Kayali Eden Juicy Apple 01 Eau de Parfum - 100 ml' },
  { name:'Jean Paul La Belle Paradise ' , price: 2000, img:'Jean Paul La Belle Paradise Eau De Parfum W Perfume - 100ml.jpg',type:'women',desc:'Jean Paul La Belle Paradise Eau De Parfum W Perfume - 100ml' },
  { name:'Jean Paul Elixir ' , price: 2000, img:'Jean Paul Gaultier Le Male Elixir - 100ml.jpg',type:'men',desc:'Jean Paul Gaultier Le Male Elixir - 100ml' },
  { name:'Jean Paul Gaultier La Belle ' , price: 2000, img:'Jean Paul Gaultier La Belle Le Parfum - 100 ml.jpg',type:'women',desc:'Jean Paul Gaultier La Belle Le Parfum - 100 ml' },
  { name:'Jean Paul Gaultier Divine  ' , price: 2000, img:'Jean Paul Gaultier Divine Le Parfum - 100ml.jpg',type:'women',desc:'Jean Paul Gaultier Divine Le Parfum - 100ml' },
  { name:'IBRAQ MUSK Collection ' , price: 2700, img:'IBRAQ MUSK Collection Round 6 - 20 ml.jpg',type:'boxes',desc:'IBRAQ MUSK Collection Round 6 For Unisex- 20 ml' },
  { name:'IBRAQ DIAMOND Purple Heart  ' , price: 1800, img:'IBRAQ DIAMOND Ibrahim Al Qurashi Purple Heart - 100ml.jpg',type:'both',desc:'IBRAQ DIAMOND Ibrahim Al Qurashi Purple Heart - 100ml' },
  { name:'IBRAQ Blue Diamond Aqua ' , price: 1800, img:'IBRAQ Blue Diamond Aqua for Unisex- 150 ml.jpg',type:'both',desc:'IBRAQ Blue Diamond Aqua for Unisex- 150 ml' },
  { name:'IBRAQ Balas Rose ' , price: 1800, img:'Ibraheem Alqurashi IBRAQ Balas Rose - 150 ml.jpg',type:'both',desc:'Ibraheem Alqurashi IBRAQ Balas Rose For Unisex - 150 ml' },
  { name:'Billie Eilish No 3 ' , price: 1800, img:'Eilish No 3 Eau de Parfum - 100 ml.jpg',type:'women',desc:'Eilish No 3 Eau de Parfum - 100 ml' },
  { name:'Dior Homme Intense ' , price: 1800, img:'Dior Homme Intense Eau de Parfum - 100ml.jpg',type:'men',desc:'Dior Homme Intense Eau de Parfum - 100ml' },
  { name:'Carolina Herrera ' , price: 1800, img:'Carolina Herrera Good Girl Dazzling Garden.jpg',type:'women',desc:'Carolina Herrera Good Girl Dazzling Garden - 100 ml' },
  { name:'Nasomatto Black Afgano ' , price: 1800, img:'Black Afgano Extrait de Parfum by Nasomatto - 30 ml.jpg',type:'men',desc:'Black Afgano Extrait de Parfum by Nasomatto - 30 ml' },
  { name:'Assaf Arrogate Pink ' , price: 1800, img:'Assaf Arrogate Pink Eau de parfum - 200ml.jpg',type:'women',desc:'Assaf Arrogate Pink Eau de parfum - 200ml' },
  





];
