const images = {
    tv: 'https://waltonbd.com/image/magictoolbox_cache/cf3e6ec01aac7cb79461bcfe9d0d075e/7/3/7326_product/thumb500x500/4056007790/01.jpg',
    tv55: 'https://waltonbd.com/image/catalog/tv/w55g5y/_W55G5Y.1.jpg',
    tv32: 'https://waltonbd.com/image/catalog/tv/smart-tv/W32F110%20ID%20image%20/01.jpg',
    fridge230: 'https://waltonbd.com/image/catalog/refrigerator-and-freezer/direct-cool-refrigerator/wfb-2b3-gdel-sc/wfb-2b3-gdel-sc-id-2.jpg',
    mobileBudget: 'https://uploads.evaly.com.bd/listings/ebecf915b2508ef30af87d72b469be1c.webp',
    ac15: 'https://waltonbd.com/image/catalog/air-conditioner/split-ac/18000-btu/wsi-diamond-18f-smart/world-best-performance-1.5-ton-inverter-air-conditioner-wsi-diamond-18f-smart.jpg',
    microwave: 'https://waltonbd.com/image/catalog/microwave-oven/sde/sde.jpg',
    fridge: 'https://waltonbd.com/image/catalog/refrigerator-and-freezer/direct-cool-refrigerator/wfc-3d8-gdeh-xx-inverter/img-2.jpg',
    mobile: 'https://cdn.waltonplaza.com.bd/95990532-ad43-4dab-adae-8cfd247bed2a.jpeg',
    ac: 'https://cdn.waltonplaza.com.bd/73355d4a-ea65-42fc-bba8-46f80a0b4233.jpeg',
    washer: 'https://waltonbd.com/image/catalog/washing-machine/automatic-front-load/wwm-afb80/AFB80%2004.jpg',
    fan: 'https://waltonbd.com/image/magictoolbox_cache/cf3e6ec01aac7cb79461bcfe9d0d075e/1/3/1303_product/selector100x100/3054673769/wcf5601-wr.jpg',
};

export const demoCategories = [
    { _id: 'demo-tv', name: 'Televisions', slug: 'televisions', image: { url: images.tv } },
    { _id: 'demo-fridge', name: 'Refrigerators', slug: 'refrigerators', image: { url: images.fridge } },
    { _id: 'demo-mobile', name: 'Mobile Phones', slug: 'mobile-phones', image: { url: images.mobile } },
    { _id: 'demo-ac', name: 'Air Conditioners', slug: 'air-conditioners', image: { url: images.ac } },
    { _id: 'demo-home', name: 'Home Appliances', slug: 'home-appliances', image: { url: images.washer } },
];

const product = (id, name, category, sku, price, stock, image, description, featured = false) => ({
    _id: `demo-${id}`, name, slug: id, sku, category: { slug: category }, brand: 'Walton', description,
    shortDescription: description, price, stock, soldCount: 0, averageRating: 4.7 + (id.length % 3) / 10, reviewCount: 86 + id.length * 3,
    featured, isPublished: true, images: [{ url: image, alt: name }],
});

export const demoProducts = [
    product('wdg-smart-43-inch-tv', 'Walton 43-inch 4K Smart TV', 'televisions', 'WAL-TV-043', 48900, 12, images.tv, '43-inch 4K smart television. Confirm current specifications and warranty with Walton before purchase.', true),
    product('wdg-smart-55-inch-tv', 'Walton 55-inch 4K Google TV', 'televisions', 'WAL-TV-055', 78900, 8, images.tv55, '55-inch 4K television with smart TV features. Demo catalogue listing; verify exact model specifications.', true),
    product('wdg-32-inch-tv', 'Walton 32-inch HD Television', 'televisions', 'WAL-TV-032', 23900, 15, images.tv32, '32-inch HD television for everyday home viewing. Demo listing.', false),
    product('wdg-inverter-refrigerator', 'Walton 348L Inverter Refrigerator', 'refrigerators', 'WAL-REF-348', 65900, 7, images.fridge, '348L inverter refrigerator. Demo listing; confirm the exact model and energy rating.', true),
    product('wdg-direct-cool-refrigerator', 'Walton 223L Direct Cool Refrigerator', 'refrigerators', 'WAL-REF-223', 42900, 10, images.fridge230, '223L refrigerator for household storage. Demo listing.', false),
    product('wdg-flagship-mobile', 'Walton 8GB / 256GB Smartphone', 'mobile-phones', 'WAL-MOB-256', 28990, 20, images.mobile, 'Walton smartphone with 8GB RAM and 256GB storage. Demo listing; verify model specifications.', true),
    product('wdg-budget-mobile', 'Walton 4GB / 64GB Smartphone', 'mobile-phones', 'WAL-MOB-064', 11990, 25, images.mobileBudget, 'Walton smartphone with 4GB RAM and 64GB storage. Demo listing.', false),
    product('wdg-1-ton-inverter-ac', 'Walton 1 Ton Inverter Air Conditioner', 'air-conditioners', 'WAL-AC-1T', 58900, 6, images.ac, '1 ton inverter air conditioner. Demo listing; confirm installation, warranty, and energy rating.', true),
    product('wdg-1-5-ton-inverter-ac', 'Walton 1.5 Ton Inverter Air Conditioner', 'air-conditioners', 'WAL-AC-15T', 73900, 5, images.ac15, '1.5 ton inverter air conditioner. Demo listing; confirm installation and delivery terms.', false),
    product('wdg-front-load-washer', 'Walton 8kg Front Load Washing Machine', 'home-appliances', 'WAL-WM-08', 54900, 4, images.washer, '8kg front load washing machine. Demo listing; verify exact model specifications.', true),
    product('wdg-ceiling-fan', 'Walton 56-inch Ceiling Fan', 'home-appliances', 'WAL-FAN-56', 5990, 30, images.fan, '56-inch ceiling fan. Demo listing; verify warranty and available finish.', false),
    product('wdg-microwave-oven', 'Walton 25L Microwave Oven', 'home-appliances', 'WAL-MWO-25', 12900, 9, images.microwave, '25L microwave oven. Demo listing; confirm product details before publishing.', false),
];

