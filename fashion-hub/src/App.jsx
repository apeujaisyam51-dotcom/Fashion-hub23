import { useState, useMemo } from 'react';
import './App.css';

const CATEGORIES = ['All Outfits', 'Party Wear', 'Cocktail Wear', 'Evening Wear', 'Streetwear', 'Casual Wear'];

// 80 Completely Unique Products (40 Women + 40 Men, 8 per category)
const PRODUCTS_DATA = [
  // ==================== WOMEN (40 DRESSES) ====================
  // Women - Party Wear (8)
  { id: 'wp-1', gender: 'Women', category: 'Party Wear', title: 'Glitter Sequin Party Mini', price: 210, chest: '32-35 Inches', fabric: 'Sequin Satin', image: 'https://katekasin.com/cdn/shop/files/04_-_7_ca027b8c-f2b2-4f5e-ae6c-9ba3371531e2.jpg?v=1689330278&width=320', desc: 'Sparkling designer party dress made for high-energy celebrations.' },
  { id: 'wp-2', gender: 'Women', category: 'Party Wear', title: 'Metallic Shimmer Party Dress', price: 235, chest: '33-36 Inches', fabric: 'Metallic Lurex', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvvme53MM-qyFEeYyabQpdtG4C8azxowH-FuHx-NP4QDA3u8lFw2ofjxI&s=10', desc: 'Glittering metallic outfit for night clubbing and parties.' },
  { id: 'wp-3', gender: 'Women', category: 'Party Wear', title: 'Feather Trim Party Bodycon', price: 250, chest: '32-34 Inches', fabric: 'Stretch Velvet & Feathers', image: 'https://m.media-amazon.com/images/I/61yASqN0-cL._AC_UY1000_.jpg', desc: 'Statement party bodycon dress adorned with delicate plume feathers.' },
  { id: 'wp-4', gender: 'Women', category: 'Party Wear', title: 'Red Cutout Night Party Dress', price: 225, chest: '34-37 Inches', fabric: 'Crepe Silk', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&q=80&w=800', desc: 'Vibrant red festive dress designed with modern sleek side cutouts.' },
  { id: 'wp-5', gender: 'Women', category: 'Party Wear', title: 'Silver Sparkle Sheath Dress', price: 240, chest: '32-36 Inches', fabric: 'Embellished Mesh', image: 'https://img.kwcdn.com/product/fancy/a323e219-37fa-4ce6-a0bf-477cd834f08e.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp', desc: 'Eye-catching party attire glistening under evening lights.' },
  { id: 'wp-6', gender: 'Women', category: 'Party Wear', title: 'Velvet Off-Shoulder Mini', price: 215, chest: '33-35 Inches', fabric: 'Royal Italian Velvet', image: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&q=80&w=800', desc: 'Plush velvet party fit with alluring off-shoulder tailoring.' },
  { id: 'wp-7', gender: 'Women', category: 'Party Wear', title: 'Golden Slip Party Dress', price: 260, chest: '32-35 Inches', fabric: 'Pure Gold Silk Satin', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd4ceRTg-V5a7MREeWEjWXIoHaHXq5J9VH6LrX7xcwOpUKuGu8YUbNLew&s=10', desc: 'Elegant golden slip dress crafted for VIP birthday bash and events.' },
  { id: 'wp-8', gender: 'Women', category: 'Party Wear', title: 'Tiered Fringe Party Outfit', price: 230, chest: '34-36 Inches', fabric: 'Beaded Fringe & Mesh', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdIpORKjKZ-wDa2F851l1ZPTXW4WOhwJFMTSVH_OAMWua2fPEwEke7xnQ&s=10', desc: 'Playful swing fringe dress designed for dance parties.' },

  // Women - Cocktail Wear (8)
  { id: 'wc-1', gender: 'Women', category: 'Cocktail Wear', title: 'Emerald Satin Cocktail Gown', price: 270, chest: '32-35 Inches', fabric: 'Heavy Duchess Satin', image: 'https://i.pinimg.com/736x/55/f0/88/55f0888307ab2e1a5dfb26469c32ba42.jpg', desc: 'Sophisticated cocktail dress tailored for high-end soirees.' },
  { id: 'wc-2', gender: 'Women', category: 'Cocktail Wear', title: 'Black Lace Cocktail Sheath', price: 245, chest: '34-37 Inches', fabric: 'French Chantilly Lace', image: 'https://static.cilory.com/735518-thickbox_default/black-lace-sheath-dress-by-adorify.jpg.webp', desc: 'Classic black lace dress featuring tailored illusion necklines.' },
  { id: 'wc-3', gender: 'Women', category: 'Cocktail Wear', title: 'Burgundy Wrap Cocktail Midi', price: 255, chest: '32-36 Inches', fabric: 'Silk Georgette', image: 'https://www.runwayskirts.com/cdn/shop/files/DA93EB47-9F9C-40DF-BB53-DDAB038B92AF.png?v=1779231608', desc: 'Flowy burgundy wrap style for elegant cocktail receptions.' },
  { id: 'wc-4', gender: 'Women', category: 'Cocktail Wear', title: 'One-Shoulder Drape Cocktail Fit', price: 280, chest: '33-36 Inches', fabric: 'Stretch Silk Crepe', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXtsxprazTh2T-H34NUGC29PpdMuTdx-8DQwN-J7O_Yg&s', desc: 'Sculpted single-shoulder silhouette designed in London.' },
  { id: 'wc-5', gender: 'Women', category: 'Cocktail Wear', title: 'Pleated Floral Cocktail Dress', price: 230, chest: '32-35 Inches', fabric: 'Printed Chiffon', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiipB2kMUcFGBwNWDOQcjtWt2G_gDJosaGiJF-LMQOoy26D3IeMyMGUCw&s=10', desc: 'Charming pleated cocktail ensemble suitable for afternoon gardens.' },
  { id: 'wc-6', gender: 'Women', category: 'Cocktail Wear', title: 'Corset Structure Midi Dress', price: 295, chest: '31-34 Inches', fabric: 'Boned Satin Corset', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHZRYlKaDvqKrQjrkGqOn9WON0huV05MYs4pozx9cXeNJw4GxmaVsP85SV&s=10', desc: 'Victorian-inspired boned corset cocktail dress.' },
  { id: 'wc-7', gender: 'Women', category: 'Cocktail Wear', title: 'Asymmetric Hemline Satin Dress', price: 265, chest: '33-36 Inches', fabric: 'Weighted Italian Satin', image: 'https://boiilife.com/cdn/shop/files/2_3b8db665-dcf2-4764-949b-c13fc4f1be1d.webp?v=1727193874&width=1080', desc: 'Modern high-low hem line tailored for evening events.' },
  { id: 'wc-8', gender: 'Women', category: 'Cocktail Wear', title: 'Blush Pink Silk Midi', price: 240, chest: '32-35 Inches', fabric: '100% Mulberry Silk', image: 'https://madaboutstyle.ca/cdn/shop/files/IMG_6533.jpg?v=1778101051&width=1080', desc: 'Delicate soft blush tone cocktail attire.' },

  // Women - Evening Wear (8)
  { id: 'we-1', gender: 'Women', category: 'Evening Wear', title: 'Royal Black-Tie Gala Gown', price: 380, chest: '32-35 Inches', fabric: 'Heavyweight Taffeta', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4LXfGPTBZTe4ogMKDhyhWG_WbwzCLkeCFDXKySmNAnObX7iMJLeHvHsES&s=10', desc: 'Dramatic floor-length gown for premier red carpet evenings.' },
  { id: 'we-2', gender: 'Women', category: 'Evening Wear', title: 'Plunging V-Neck Evening Silk', price: 350, chest: '33-36 Inches', fabric: 'Silk Satin', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4Z1VOtFoLMCwfNDpZic3yJ5CM1zCjzBJm1jO6KTJbbUdn_w7nNOdM0XJ8&s=10', desc: 'Sensual deep V-neck evening silhouette handcrafted in Britain.' },
  { id: 'we-3', gender: 'Women', category: 'Evening Wear', title: 'Lace-Appliqued Ball Gown', price: 420, chest: '32-34 Inches', fabric: 'Tulle & Hand Lace', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa4zxc4KJwcLTqgh0EmEraLaKAvvZnriQRiPxiabffhGShOKMOfpncGK3D&s=10', desc: 'Exquisite ball gown featuring hand-sewn lace motifs.' },
  { id: 'we-4', gender: 'Women', category: 'Evening Wear', title: 'Navy Blue Velvet Evening Dress', price: 365, chest: '34-37 Inches', fabric: 'Cotton Silk Velvet', image: 'https://i.pinimg.com/474x/b1/65/32/b16532e3029e5f650de65c2645bb224e.jpg', desc: 'Regal navy blue gown with tailored train finish.' },
  { id: 'we-5', gender: 'Women', category: 'Evening Wear', title: 'High-Slit Chiffon Gown', price: 330, chest: '32-35 Inches', fabric: 'Layered Silk Chiffon', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT03vNWzPMqs-n5KD9wKLXITMg0swBTpT387RUDgeZjlg&s', desc: 'Graceful flowy chiffon dress featuring a stylish leg slit.' },
  { id: 'we-6', gender: 'Women', category: 'Evening Wear', title: 'Strapless Satin Column Gown', price: 390, chest: '31-34 Inches', fabric: 'Duchess Satin', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1kicX-jsENpcv7QsPJyzrZkfAGpLvC2Ux2AeJTc5yHihImUIeMzbLvtk&s=10', desc: 'Sleek strapless minimalist luxury gown.' },
  { id: 'we-7', gender: 'Women', category: 'Evening Wear', title: 'Embellished Mermaid Evening Suit', price: 410, chest: '33-36 Inches', fabric: 'Beaded Net & Organza', image: 'https://img.kwcdn.com/product/fancy/455ce3ec-42b0-4ea0-ac15-3828b56d6b3a.jpg?imageMogr2/auto-orient%7CimageView2/2/w/800/q/70/format/webp', desc: 'Fitted mermaid gown contouring modern curves.' },
  { id: 'we-8', gender: 'Women', category: 'Evening Wear', title: 'Halter Neck Pleated Maxidress', price: 315, chest: '32-36 Inches', fabric: 'Silk Satin Pleats', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQycLta7oykIOt8GjGlOWxEQFt4t9aOaexHYoefOVZrBBRboEa9lQYwmG4v&s=10', desc: 'Elegant pleated evening piece with a neck drape.' },

  // Women - Streetwear (8)
  { id: 'ws-1', gender: 'Women', category: 'Streetwear', title: 'Oversized Trench & Denim Outfit', price: 190, chest: '34-40 Inches', fabric: 'Cotton Gabardine', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTycdDy0Ide05SiqYwsWzxl6Nb0JkH-wRlBZCLms4O1YMGkvXftdpqPSKo&s=10', desc: 'Iconic London streetwear trench pairing with wide trousers.' },
  { id: 'ws-2', gender: 'Women', category: 'Streetwear', title: 'Cropped Biker Leather Ensemble', price: 230, chest: '32-36 Inches', fabric: 'Soft Lambskin Leather', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_jFwvOASf67u3mw6E_Xs414-f0juJHEhAHkRqMQ7mKy8r7kh7a0dKqI2w&s=10', desc: 'Edgy street style featuring leather outerwear.' },
  { id: 'ws-3', gender: 'Women', category: 'Streetwear', title: 'Pinstripe Blazer & Cargo Pants', price: 175, chest: '34-38 Inches', fabric: 'Wool Blend', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRMr6BOONLY-epPdYtlVxfS3jWolgWwF8igtexBZsPCe7qTXq6pOT5AQEC&s=10', desc: 'Contemporary fusion of smart blazer and relaxed cargo.' },
  { id: 'ws-4', gender: 'Women', category: 'Streetwear', title: 'Denim-on-Denim Street Fit', price: 160, chest: '33-37 Inches', fabric: 'Raw Heavy Denim', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUfeyULQ3UGldD-puVc52_INcu7SMWflwj2APR_T3FGhxc9IV9W5ijhgZl&s=10', desc: 'Vintage British street denim combination.' },
  { id: 'ws-5', gender: 'Women', category: 'Streetwear', title: 'Utility Vest & Jogger Outfit', price: 150, chest: '34-39 Inches', fabric: 'Ripstop Canvas', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800', desc: 'Functional urban streetwear designed for comfort.' },
  { id: 'ws-6', gender: 'Women', category: 'Streetwear', title: 'Graphic Hoodie & Leather Pants', price: 145, chest: '34-40 Inches', fabric: 'Fleece Cotton & Faux Leather', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfbGantxRDyM04iXGcQw71fAlu_FmjkuVtLIu27BbhZ4mZ4Wp1QCuzHQw&s=10', desc: 'Bold urban style layer for everyday city life.' },
  { id: 'ws-7', gender: 'Women', category: 'Streetwear', title: 'Plaid Wool Shacket Ensemble', price: 180, chest: '34-38 Inches', fabric: 'British Wool Tweed', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3hlt_F8f7_1tZxGzfznK_JBqXbkTo_sJUaT1l_ck9jDlntBnWQ8kCmbjs&s=10', desc: 'Warm wool jacket shirt styled for autumn streets.' },
  { id: 'ws-8', gender: 'Women', category: 'Streetwear', title: 'Athleisure Monochrome Street Set', price: 135, chest: '32-37 Inches', fabric: 'Ribbed Cotton', image: 'https://cdn.mos.cms.futurecdn.net/w3vHi7bAXJRoRkp58KL4dR.jpg', desc: 'Clean monochrome street look with sporty finish.' },

  // Women - Casual Wear (8)
  { id: 'wca-1', gender: 'Women', category: 'Casual Wear', title: 'Cashmere Knit Sweater & Skirt', price: 170, chest: '32-37 Inches', fabric: '100% Scottish Cashmere', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=800', desc: 'Cozy cashmere knit set perfect for casual days.' },
  { id: 'wca-2', gender: 'Women', category: 'Casual Wear', title: 'Linen Button-Down Summer Outfit', price: 135, chest: '34-38 Inches', fabric: 'Pure Linen', image: 'https://i.pinimg.com/736x/1f/72/69/1f7269d1e15c568a55f976c9f4710b3f.jpg', desc: 'Breezy light linen attire for warm weekend strolls.' },
  { id: 'wca-3', gender: 'Women', category: 'Casual Wear', title: 'Cotton Sundress with Belt', price: 125, chest: '32-36 Inches', fabric: 'Organic Cotton', image: 'https://img.theloom.in/live/media/catalog/product/cache/101a419f04e4161b4f9f2458eaa9a195/h/o/hos2509_1_.jpg', desc: 'Casual everyday dress tailored for sunlit afternoons.' },
  { id: 'wca-4', gender: 'Women', category: 'Casual Wear', title: 'Ribbed Midi Knit Dress', price: 140, chest: '33-37 Inches', fabric: 'Ribbed Knit Cotton', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLzvuyG9aCFOtHY6asB4mJ4Ncx3XE4GJtSZT-WQCgFPEsLqMCPA7piI6w&s=10', desc: 'Comfortable stretch midi outfit for everyday wear.' },
  { id: 'wca-5', gender: 'Women', category: 'Casual Wear', title: 'Floral Print Casual Wrap Dress', price: 130, chest: '32-35 Inches', fabric: 'Viscose Rayon', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkiBerW1BC96Z_lCkL-P1AkW1poxPDBDIKGISCSqUgt7YLn5yisWopSMk&s=10', desc: 'Soft printed floral wrap dress for relaxed outings.' },
  { id: 'wca-6', gender: 'Women', category: 'Casual Wear', title: 'Oversized Linen Shirt & Shorts', price: 115, chest: '34-39 Inches', fabric: '100% Washed Linen', image: 'https://i.pinimg.com/736x/d7/2c/a8/d72ca88a042f680631d4c8921d2694b5.jpg', desc: 'Chic lounge and casual beachside outfit set.' },
  { id: 'wca-7', gender: 'Women', category: 'Casual Wear', title: 'Chunky Knit Cardigan Set', price: 155, chest: '34-40 Inches', fabric: 'Merino Wool Blend', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU2z1M_k838_VdJWtK62LsuUTe1u7QU25FjmvOQ_2e-jHQd12XDAS3dleZ&s=10', desc: 'Warm chunky cardigan paired with casual trousers.' },
  { id: 'wca-8', gender: 'Women', category: 'Casual Wear', title: 'Classic Stripe Shirt Dress', price: 145, chest: '33-37 Inches', fabric: 'Egyptian Cotton', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9Vb9y_i79NDPJ3Ln5kXIyDjjpe2URaKjW07fBgpLqow&s', desc: 'Timeless tailored shirt dress for casual meetings.' },

  // ==================== MEN (40 DRESSES / SUITS) ====================
  // Men - Party Wear (8)
  { id: 'mp-1', gender: 'Men', category: 'Party Wear', title: 'Bespoke Velvet Party Tuxedo', price: 390, chest: '38-44 Inches', fabric: 'Silk Velvet & Satin Lapels', image: 'https://uomoattire.com/cdn/shop/files/ChatGPTImageJun17_2026_11_08_53AM_1200x1200.png?v=1781676610', desc: 'Dashing velvet tux designed for high-end party celebrations.' },
  { id: 'mp-2', gender: 'Men', category: 'Party Wear', title: 'Burgundy Dinner Party Blazer', price: 340, chest: '40-44 Inches', fabric: 'Cotton Velvet', image: 'https://i.pinimg.com/736x/d5/48/7c/d5487cfef0438abc50e86922a1ffd0cb.jpg', desc: 'Rich burgundy tuxedo jacket tailored for gala parties.' },
  { id: 'mp-3', gender: 'Men', category: 'Party Wear', title: 'Patterned Jacquard Party Suit', price: 375, chest: '38-42 Inches', fabric: 'Silk Jacquard Blend', image: 'https://i5.walmartimages.com/seo/Xdegoge-Boys-2-Piece-Suit-Set-Elegant-Double-Breasted-Floral-Jacquard-Tuxedo-Jacket-Dress-Pants-formal-Outfit-Wedding-Party-Ring-Bearer-Prom-Pageant_77da4f95-94e2-4a2e-a954-a6b9d141eda1.71faca65edfe607c0b19a3d6d8faad70.jpeg', desc: 'Intricate jacquard motif party suit for red carpets.' },
  { id: 'mp-4', gender: 'Men', category: 'Party Wear', title: 'Midnight Navy Shawl Lapel Tux', price: 395, chest: '40-46 Inches', fabric: 'Super 130s British Wool', image: 'https://www.charlestyrwhitt.com/on/demandware.static/-/Sites-ctshirts-master/default/dw54eefa8e/hi-res/TAILORING/CT/SUD0043DNY_JACKET_FRONT.jpg', desc: 'Midnight navy party suit with sleek black shawl lapel.' },
  { id: 'mp-5', gender: 'Men', category: 'Party Wear', title: 'Gold Embroidered Velvet Jacket', price: 410, chest: '38-44 Inches', fabric: 'Hand Embroidered Velvet', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2OkP2m17NE9hLaEpCaxUhjhTnXgWLCYrIGNyhUyavZyvKwbicgvwOSiDy&s=10', desc: 'Opulent gold embroidery blazer for premier celebration nights.' },
  { id: 'mp-6', gender: 'Men', category: 'Party Wear', title: 'Satin Trim Party Suit', price: 330, chest: '40-44 Inches', fabric: 'Fine Wool Satin', image: 'https://ae-pic-a1.aliexpress-media.com/kf/S87f1bdaf620a419da321a9f512500756p.jpg', desc: 'Contemporary fitted suit with subtle satin piping.' },
  { id: 'mp-7', gender: 'Men', category: 'Party Wear', title: 'Double Breasted Party Blazer', price: 350, chest: '38-42 Inches', fabric: 'Italian Wool Blend', image: 'https://edge.pk/cdn/shop/files/Adobe_Express_20221107_1717100_1_aa9c3d90-cf52-4722-875c-a8c2c571f6bb.png?v=1756561337', desc: 'Sharp double-breasted party jacket with brass buttons.' },
  { id: 'mp-8', gender: 'Men', category: 'Party Wear', title: 'Emerald Green Velvet Tuxedo', price: 385, chest: '40-45 Inches', fabric: 'Deep Emerald Velvet', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiN40hfYYltGiZSnfcMxsyucW0iDDgbG7h9AJ43BQzZ0_tuAafKd87QKA&s=10', desc: 'Luxurious dark green tuxedo jacket for exclusive evening bashes.' },

  // Men - Cocktail Wear (8)
  { id: 'mc-1', gender: 'Men', category: 'Cocktail Wear', title: 'Charcoal Slim Cocktail Suit', price: 310, chest: '38-42 Inches', fabric: 'Super 120s Wool', image: 'https://uomoattire.com/cdn/shop/files/ChatGPTImageMay9_2026_01_32_53PM_1000x.png?v=1778315657', desc: 'Refined charcoal tailored suit ideal for evening cocktail events.' },
  { id: 'mc-2', gender: 'Men', category: 'Cocktail Wear', title: 'Houndstooth Tailored Cocktail Blazer', price: 295, chest: '40-44 Inches', fabric: 'Tweed & Wool Blend', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYzodE892QbHzEotWQ8-pXnL-O20ryq_FYxhkNawrLuE3z2-VqVb-c2q6j&s=10', desc: 'Classic British houndstooth weave for cocktail receptions.' },
  { id: 'mc-3', gender: 'Men', category: 'Cocktail Wear', title: 'Royal Blue Cocktail Suit', price: 325, chest: '38-44 Inches', fabric: 'Merino Wool', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800', desc: 'Vibrant blue modern suit tailored in London.' },
  { id: 'mc-4', gender: 'Men', category: 'Cocktail Wear', title: 'Pinstripe Cocktail Suit Ensemble', price: 340, chest: '40-46 Inches', fabric: 'English Worsted Wool', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWfo6wTPY8rBOMjGVo8fQulsbtjubAcXJWr8h_hepxXmz-hwGP3CBcfKw&s=10', desc: 'Subtle pinstripe detailing for sophisticated soirees.' },
  { id: 'mc-5', gender: 'Men', category: 'Cocktail Wear', title: 'Silk-Lapel Cocktail Blazer', price: 315, chest: '38-43 Inches', fabric: 'Wool & Silk Mix', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNs040sDkO_8_e8fF3AYzihX9hI7ggM1bzeCAQDVhQpPmsID6dSbyNTtwP&s=10', desc: 'Sleek dark blazer accented with satin lapel trims.' },
  { id: 'mc-6', gender: 'Men', category: 'Cocktail Wear', title: 'Classic Beige Linen-Wool Cocktail Suit', price: 285, chest: '39-44 Inches', fabric: 'Linen Wool Blend', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRskHlleqF3lCy4wmf8VTVBGa9cVbi5bhZTsVPbnMIsWA04pquO-5taQXjy&s=10', desc: 'Lightweight summer cocktail suit.' },
  { id: 'mc-7', gender: 'Men', category: 'Cocktail Wear', title: 'Teal Blue Tailored Jacket', price: 300, chest: '40-44 Inches', fabric: 'Brushed Wool', image: 'https://i.pinimg.com/474x/87/fa/d1/87fad1fd4ef17af221bb520fa650524e.jpg', desc: 'Unique teal colored blazer for cocktail gatherings.' },
  { id: 'mc-8', gender: 'Men', category: 'Cocktail Wear', title: 'Single-Button Black Cocktail Fit', price: 335, chest: '38-42 Inches', fabric: 'Pure Italian Wool', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHWNklRBItMPDXz2q_SMo_18JQz7J4nqhayJMwVb1btlvMxtCxqNGm8OY&s=10', desc: 'Sleek single-button tailored black suit.' },

  // Men - Evening Wear (8)
  { id: 'me-1', gender: 'Men', category: 'Evening Wear', title: 'Classic Black Evening Tailcoat', price: 440, chest: '38-44 Inches', fabric: '100% Worsted Wool', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=800', desc: 'Formal British black-tie tailcoat crafted for royal banquets.' },
  { id: 'me-2', gender: 'Men', category: 'Evening Wear', title: '3-Piece Heritage Tweed Suit', price: 370, chest: '40-45 Inches', fabric: 'Authentic Harris Tweed', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrQnJZLBqs6B7BfGjmrS83XHG3gNPBM-Dxek-TYTRohLQtQSWXk7dgi8DC&s=10', desc: 'Traditional 3-piece heavy tweed suit.' },
  { id: 'me-3', gender: 'Men', category: 'Evening Wear', title: 'Savile Row Double Breasted Suit', price: 420, chest: '38-44 Inches', fabric: 'Savile Row British Wool', image: 'https://uomoattire.com/cdn/shop/files/ChatGPTImageMay8_2026_08_59_44PM_1200x1200.png?v=1778256050', desc: 'Bespoke hand-cut double breasted formal suit.' },
  { id: 'me-4', gender: 'Men', category: 'Evening Wear', title: 'Slim Fit Black Evening Suit', price: 360, chest: '38-42 Inches', fabric: 'Fine Wool & Silk', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIUljIRurBvyUL2BdEQIzbRaPnWEcxbVtE2bm5ZGK_wUEDCJMWuIMOlac&s=10', desc: 'Sharp black formal suit for evening opera and dinners.' },
  { id: 'me-5', gender: 'Men', category: 'Evening Wear', title: 'Plum 3-Piece Waistcoat Suit', price: 395, chest: '40-44 Inches', fabric: 'Rich Wool Mix', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=800', desc: 'Distinguished plum color three-piece evening tuxedo.' },
  { id: 'me-6', gender: 'Men', category: 'Evening Wear', title: 'Peak Lapel Formal Evening Tux', price: 410, chest: '38-43 Inches', fabric: 'Super 140s Wool', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHuIUbklKRg0LEhaNu91ZSlZe0Wg83-AqASXjnHGtKaFrcCFDhn-ikb10&s=10', desc: 'Formal tuxedo featuring satin peak lapels.' },
  { id: 'me-7', gender: 'Men', category: 'Evening Wear', title: 'Textured Charcoal Evening Suit', price: 350, chest: '40-46 Inches', fabric: 'Textured Flannel Wool', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXKhcEOe_CoXWeo4V8f3A8RdXdmYgy7l1JFCMMW36ey3f8AROT_C5eMfo&s=10', desc: 'Sophisticated textured suit for cold winter galas.' },
  { id: 'me-8', gender: 'Men', category: 'Evening Wear', title: 'Satin Faced Shawl Evening Jacket', price: 380, chest: '38-42 Inches', fabric: 'Fine British Wool', image: 'https://i5.walmartimages.com/seo/Mens-Adolfo-Velvet-Dinner-Jacket-Shawl-Satin-Stage-singer-3016J-Christmas-Red_2280face-d39d-407e-8c1d-4943ca5a0d34.832da19036e593bac58f235e1f1b0563.jpeg', desc: 'Classic gentleman evening jacket.' },

  // Men - Streetwear (8)
  { id: 'ms-1', gender: 'Men', category: 'Streetwear', title: 'Urban Utility Jacket & Cargo Fit', price: 195, chest: '38-44 Inches', fabric: 'Cotton Canvas', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdoAxBHb10FznjnXrnQJmwcUNb54hucvVucW2N6Sel_nSqqKR-X_zUrnFr&s=10', desc: 'Rugged urban street style ensemble.' },
  { id: 'ms-2', gender: 'Men', category: 'Streetwear', title: 'Minimalist Wool Overcoat & Denim', price: 235, chest: '40-45 Inches', fabric: 'Wool Blend & Raw Denim', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHxNgMrdAJbNXQzMw5qB1R0bkrlkE0vmj52tEpYmWWKpAhqfOz-dO8r18&s=10', desc: 'Sleek layered street look with tailored overcoat.' },
  { id: 'ms-3', gender: 'Men', category: 'Streetwear', title: 'Biker Leather Jacket & Ripped Denim', price: 250, chest: '38-42 Inches', fabric: 'Genuine Cowhide Leather', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-yzs_ssdkYca-2DffAA8_hw8G9b2n3uwZ51BIc7weMFQtJ4tUIyE8d5ai&s=10', desc: 'Classic British street leather jacket fit.' },
  { id: 'ms-4', gender: 'Men', category: 'Streetwear', title: 'Oversized Hoodie & Track Pants', price: 140, chest: '40-46 Inches', fabric: 'Heavy Fleece Cotton', image: 'https://image.made-in-china.com/202f0j00ngNbLIerLcoC/Custom-Oversized-Plain-Printing-Hoody-Track-Suits-Heavy-Cotton-Fleece-Plus-Size-Hoodie-Set-Winter-Sports-Thick-Tracksuit-Unisex.webp', desc: 'Relaxed modern street style combo.' },
  { id: 'ms-5', gender: 'Men', category: 'Streetwear', title: 'Padded Bomber & Chino Outfit', price: 185, chest: '38-44 Inches', fabric: 'Nylon & Cotton Chino', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUg94dK7IWJvDaT3zSVBXQpVe2AwUUavLkyoz9JAsnsGwTuqWPnVY1z1OJ&s=10', desc: 'Street bomber jacket paired with modern chinos.' },
  { id: 'ms-6', gender: 'Men', category: 'Streetwear', title: 'Plaid Flannel & Layered Tee Set', price: 130, chest: '38-43 Inches', fabric: 'Heavyweight Flannel Cotton', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMTc-lUF7F8mwElErGzjq0aQ8DzhYUiFU5XFQ5dRIsAg&s', desc: 'Casual street grunge look.' },
  { id: 'ms-7', gender: 'Men', category: 'Streetwear', title: 'Corduroy Jacket & Wide Trousers', price: 175, chest: '40-45 Inches', fabric: 'Ribbed Cotton Corduroy', image: 'https://www.shopneighbour.com/cdn/shop/files/nbrmenmarch252026ecommkim-299_02d9de15-a63e-4926-bc22-898afe0d5b54_900x.jpg?v=1775195638', desc: 'Retro-inspired British corduroy street wear.' },
  { id: 'ms-8', gender: 'Men', category: 'Streetwear', title: 'Denim Trucker & Graphic Tee', price: 160, chest: '38-42 Inches', fabric: 'Washed Blue Denim', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFj1cpJNqaI3nxJAGruCAPODxE4yLKSyhLYXtECp8nfYiKw5d63HnYPTm5&s=10', desc: 'Essential street trucker jacket outfit.' },

  // Men - Casual Wear (8)
  { id: 'mca-1', gender: 'Men', category: 'Casual Wear', title: 'Merino Wool Zip Sweater & Chinos', price: 165, chest: '40-44 Inches', fabric: '100% Fine Merino Wool', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROsQwMLwHawtROPY2_-q_4kFRrnEJwe81K-8Wbh3_YXg&s=10', desc: 'Refined merino wool quarter-zip sweater tailored for men.' },
  { id: 'mca-2', gender: 'Men', category: 'Casual Wear', title: 'Pima Cotton Polo & Trousers', price: 130, chest: '38-42 Inches', fabric: 'Pima Organic Cotton', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYq-YgwQzWpdpH6_f6FtUpILWmP0agSyQp9yOIaciIVw&s', desc: 'Classic smart casual polo shirt outfit.' },
  { id: 'mca-3', gender: 'Men', category: 'Casual Wear', title: 'Linen Button-Down Shirt & Shorts', price: 120, chest: '39-44 Inches', fabric: '100% Pure Linen', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMgS9w2eIm4Y9d5wgtHdn466LOBogPryqUQotwbSoVXg&s', desc: 'Breezy casual linen set for summer weekends.' },
  { id: 'mca-4', gender: 'Men', category: 'Casual Wear', title: 'Crewneck Cashmere Jumper', price: 180, chest: '38-43 Inches', fabric: 'Scottish Cashmere', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG8zH-F2B2srQlI8NU8ATf_7nBNEzgtki4MRCCDr7oMA&s=10', desc: 'Ultra-soft cashmere casual sweater.' },
  { id: 'mca-5', gender: 'Men', category: 'Casual Wear', title: 'Casual Chambray Shirt & Khakis', price: 125, chest: '40-45 Inches', fabric: 'Chambray Cotton', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbCGcsu2CJrrzy0HWvacefG_q0ENDlrjK5qwQ2864DwQ&s=10', desc: 'Relaxed chambray outfit for daily wear.' },
  { id: 'mca-6', gender: 'Men', category: 'Casual Wear', title: 'Knit Polo & Tailored Shorts', price: 140, chest: '38-42 Inches', fabric: 'Cotton Knit', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtofdLo-W6fsve5UUm6i6enjtfc3fFodcAoH8aTQAmiA&s=10', desc: 'Resort style casual knit outfit.' },
  { id: 'mca-7', gender: 'Men', category: 'Casual Wear', title: 'Waffle Knit Long Sleeve & Jeans', price: 115, chest: '39-44 Inches', fabric: 'Waffle Cotton', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxgk9JlPiluMvTzIUpBOqCoXGSKiJbbofPodM6Zzm6mg&s=10', desc: 'Comfortable textured waffle casual set.' },
  { id: 'mca-8', gender: 'Men', category: 'Casual Wear', title: 'Suede Overshirt & Casual Pants', price: 210, chest: '40-44 Inches', fabric: 'Faux Suede Leather', image: 'https://assets.digitalcontent.marksandspencer.app/images/w_2560,q_auto,f_auto/SD_03_T16_5024A_NP_X_EC_4/Lightweight-Suede-Overshirt-Jacket', desc: 'Premium suede overshirt layer for everyday style.' }
];

export default function App() {
  const [gender, setGender] = useState('Women');
  const [category, setCategory] = useState('All Outfits');
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedLengthIdx, setSelectedLengthIdx] = useState(0);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((item) => {
      const matchGender = item.gender === gender;
      const matchCat = category === 'All Outfits' || item.category === category;
      const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
      return matchGender && matchCat && matchSearch;
    });
  }, [gender, category, search]);

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setSelectedLengthIdx(0);
  };

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    const lengths = [
      { label: 'Standard Length', addPrice: 0 },
      { label: 'Medium Length', addPrice: 15 },
      { label: 'Long Fit', addPrice: 30 }
    ];
    const lengthObj = lengths[selectedLengthIdx];
    const finalPrice = selectedProduct.price + lengthObj.addPrice;

    setCart((prev) => [
      ...prev,
      {
        cartId: Date.now(),
        title: selectedProduct.title,
        price: finalPrice,
        size: lengthObj.label,
        image: selectedProduct.image
      }
    ]);

    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      {/* Top Bar */}
      <div className="top-bar">
        <span>✈ WORLDWIDE EXPRESS SHIPPING | BRITISH MADE CLOTHING</span>
        <span>FREE 30-DAY RETURNS WORLDWIDE</span>
      </div>

      {/* Main Header */}
      <header className="main-header">
        <div className="header-container">
          <a href="#" className="brand-logo" onClick={() => { setGender('Women'); setCategory('All Outfits'); }}>
            FASHION <span>HUB</span>
          </a>

          <nav className="nav-menu">
            <ul className="nav-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCategory('All Outfits'); window.scrollTo({top: 0, behavior: 'smooth'}); }}>Home</a></li>
              <li><a href="#brand-story" onClick={(e) => { e.preventDefault(); scrollToSection('brand-story'); }}>About & Heritage</a></li>
              <li><a href="#contact-footer" onClick={(e) => { e.preventDefault(); scrollToSection('contact-footer'); }}>Contact</a></li>
            </ul>
          </nav>

          <div className="header-actions">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search collection..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="cart-trigger-btn" onClick={() => setIsCartOpen(true)}>
              🛍 BAG ({cart.length})
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner Section */}
      <section className="hero-banner">
        <img
          src={
            gender === 'Women'
              ? 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1600'
              : 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1600'
          }
          alt="British Collection"
        />
        <div className="hero-overlay">
          <h1>{gender === 'Women' ? "BRITISH MADE WOMEN'S COUTURE" : "HANDCRAFTED BRITISH MENSWEAR"}</h1>
          <p>EXPLORE LUXURY CLOTHING DESIGNED & MADE IN BRITAIN</p>
        </div>
      </section>

      {/* Gender Switcher */}
      <div className="gender-bar-wrapper">
        <div className="gender-switch-container">
          <button
            className={`gender-tab-btn ${gender === 'Women' ? 'active' : ''}`}
            onClick={() => { setGender('Women'); setCategory('All Outfits'); }}
          >
            WOMEN'S COLLECTION ({PRODUCTS_DATA.filter(p=>p.gender==='Women').length})
          </button>
          <button
            className={`gender-tab-btn ${gender === 'Men' ? 'active' : ''}`}
            onClick={() => { setGender('Men'); setCategory('All Outfits'); }}
          >
            MEN'S COLLECTION ({PRODUCTS_DATA.filter(p=>p.gender==='Men').length})
          </button>
        </div>
      </div>

      {/* Category Filters */}
      <div className="filter-wrapper">
        <div className="filter-chips">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`chip ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Catalog Grid (NOW 2 PICS PER ROW) */}
      <main className="catalog-container">
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="card">
              <div>
                <div className="card-image-wrap" onClick={() => handleOpenModal(product)}>
                  <img src={product.image} alt={product.title} />
                  <span className="card-badge">{product.category}</span>
                </div>
                <div className="card-body">
                  <div className="card-sub">{product.fabric}</div>
                  <div className="card-title">{product.title}</div>
                  <div className="card-price">£{product.price}</div>
                </div>
              </div>
              <button className="card-btn" onClick={() => handleOpenModal(product)}>
                Quick View
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* BRAND STORY & HERITAGE (All About Us, Lookbook, Craftsmanship in 1 Elegant Box) */}
      <section id="brand-story" className="brand-story-section">
        <div className="story-container">
          <h2>THE HOUSE OF FASHION HUB</h2>
          <p className="story-text">
            Founded in London, FASHION HUB combines historic Savile Row craftsmanship with contemporary high-street silhouettes. Every single outfit is designed, cut, and finished in Great Britain using organic wools and silks.
          </p>

          <div className="story-highlights">
            <div className="highlight-box">
              <h3>🇬🇧 British Craftsmanship</h3>
              <p>Hand-woven in local UK mills using 100% natural British wool and Scottish cashmere.</p>
            </div>
            <div className="highlight-box">
              <h3>📖 2026 Editorial Lookbook</h3>
              <p>Curated seasonal silhouettes inspired by premier London Fashion Week runways.</p>
            </div>
            <div className="highlight-box">
              <h3>✨ Sustainable Luxury</h3>
              <p>Ethical slow-fashion production guaranteeing bespoke durability and timeless fit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER - ONLY CONTACT US IN BOTTOM BAR */}
      <footer id="contact-footer" className="footer-contact-bar">
        <div className="footer-content">
          <h2>📍 Contact Us</h2>
          <p>Have questions about sizing, custom tailoring, or worldwide shipping? Reach out to our concierge team:</p>
          
          <div className="contact-details-grid">
            <div><strong>📍 Address:</strong> 14 Savile Row, Mayfair, London, UK</div>
            <div><strong>✉️ Email:</strong> concierge@fashionhub.co.uk</div>
            <div><strong>📞 Phone:</strong> +44 20 7946 0912</div>
            <div><strong>⏰ Hours:</strong> Mon - Sat: 9:00 AM - 6:00 PM GMT</div>
          </div>

          <div className="copyright-bar">
            © 2026 FASHION HUB LTD. All Rights Reserved. British Luxury Couture.
          </div>
        </div>
      </footer>

      {/* Quick View Product Modal */}
      {selectedProduct && (
        <div className="modal-overlay open" onClick={() => setSelectedProduct(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProduct(null)}>&times;</button>
            <div className="modal-left">
              <img src={selectedProduct.image} alt={selectedProduct.title} />
            </div>
            <div className="modal-right">
              <div>
                <span className="modal-tag">{selectedProduct.category}</span>
                <h2 className="modal-title">{selectedProduct.title}</h2>
                <div className="modal-price">
                  £{selectedProduct.price + (selectedLengthIdx * 15)}
                </div>
                <p className="modal-desc">{selectedProduct.desc}</p>

                <div className="option-label">SELECT FIT LENGTH:</div>
                <div className="length-options">
                  {['Standard Fit', 'Medium Length (+£15)', 'Long Fit (+£30)'].map((label, idx) => (
                    <button
                      key={idx}
                      className={`length-chip ${selectedLengthIdx === idx ? 'selected' : ''}`}
                      onClick={() => setSelectedLengthIdx(idx)}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <table className="spec-table">
                  <tbody>
                    <tr>
                      <td className="spec-title">Craftsmanship:</td>
                      <td className="spec-val">100% Handcrafted in Britain</td>
                    </tr>
                    <tr>
                      <td className="spec-title">Chest Size:</td>
                      <td className="spec-val">{selectedProduct.chest}</td>
                    </tr>
                    <tr>
                      <td className="spec-title">Fabric Type:</td>
                      <td className="spec-val">{selectedProduct.fabric}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <button className="add-to-bag-btn" onClick={handleAddToCart}>
                ADD TO SHOPPING BAG
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>YOUR SHOPPING BAG</h3>
          <button className="cart-close-btn" onClick={() => setIsCartOpen(false)}>&times;</button>
        </div>
        <div className="cart-items-body">
          {cart.length === 0 ? (
            <p className="empty-cart-text">Your shopping bag is empty.</p>
          ) : (
            cart.map((item) => (
              <div key={item.cartId} className="cart-row">
                <img src={item.image} alt="" />
                <div className="cart-info">
                  <div className="cart-title">{item.title}</div>
                  <div className="cart-sub">Length: {item.size}</div>
                  <div className="cart-price">£{item.price}</div>
                </div>
                <button className="cart-remove" onClick={() => setCart(cart.filter(i => i.cartId !== item.cartId))}>
                  &times;
                </button>
              </div>
            ))
          )}
        </div>
        <div className="cart-footer">
          <div className="cart-total-row">
            <span>TOTAL:</span>
            <span>£{cart.reduce((sum, item) => sum + item.price, 0)}</span>
          </div>
          <button className="checkout-btn" onClick={() => alert('Proceeding to Checkout...')}>
            CHECKOUT NOW
          </button>
        </div>
      </div>
    </div>
  );
}