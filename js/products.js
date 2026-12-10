const inventory = [
  {
    id: 1,
    name: "Legion Laptop",
    category: "laptops",
    description: "Core i9 ultra, 8GB RAM, 512GB SSD",
    memory:"32 GB RAM",
    storage:" 1 TB NVMe",
    processor:"Intel core i9 ultra",
    coolingSystem:"Lian Li fans",
    graphicsCard:"Nvidia Geforce 5060 TI",
    price: 165000,
    currency: "KSh",
    formattedPrice: "KSh 165,000",
    stockStatus: "In Stock",
    stockQuantity:"10 units",
    isLowStock: false,
    image: "images/legion.png",
    alt: "Legion Laptop"
  },
  {
    id: 2,
    name: "Samsung s26",
    category: "phones",
    description: "128GB Storage, 8GB RAM",
    memory:"16 GB RAM",
    storage:"1 TB",
    processor:"Snapdragon gen8 ",
    resistanceRating:"IP 68",
    color:"midnight black, navy, grey",
    price: 125000,
    currency: "KSh",
    formattedPrice: "KSh 125,000",
    stockStatus: "In Stock",
    stockQuantity:"7 units",
    isLowStock: false,
    image: "images/s26.jpg",
    alt: "Samsung s26 Smartphone"
  },
  {
    id: 3,
    name: "Headphones",
    category: "accessories",
    description: "Wireless Bluetooth Headphones",
    connectivity:"bluetooth",
    colors:"blue, black, pink, grey, navy",
    price: 3500,
    currency: "KSh",
    formattedPrice: "KSh 3,500",
    stockStatus: "In Stock",
    stockQuantity:"6 units",
    isLowStock: false,
    image: "images/headset.jpg",
    alt: "Headphones"
  },
  {
    id: 4,
    name: "headphones",
    category: "accessories",
    description: "Wireless Bluetooth Headphones",
    connectivity:"aux jack",
    color:"black,grey,white",
    accessories:"microphone",
    price: 2000,
    currency: "KSh",
    formattedPrice: "KSh 2,000",
    stockStatus: "Low Stock",
    stockQuantity:"2 units",
    isLowStock: true,
    image: "images/logitech.jpg",
    alt: "Headphones"
  },
  {
    id: 5,
    name: "redmagic 12 pro",
    category: "phones",
    description: "High-performance smartphone",
    memory:"12 GB RAM",
    storage:"1 TB",
    processor:"Snapdragon gen 7 elite",
    resistanceRating:"IP 68",
    coolingSystem:"liquid cooling",
    price: 150000,
    currency: "KSh",
    formattedPrice: "KSh 150,000",
    stockStatus: "In Stock",
    stockQuantity:"10 units",
    isLowStock: false,
    image: "images/12 p.jpg",
    alt: "redmagic 12 pro"
  },
  {
    id: 6,
    name: "RTX 5080 Graphics Card",
    category: "graphics cards",
    description: "High-performance graphics card",
    memory:"12 GB VRAM",
    price: 270000,
    currency: "KSh",
    formattedPrice: "KSh 270,000",
    stockStatus: "In Stock",
    stockQuantity:"5 units",
    isLowStock: false,
    image: "images/5080.jpg",
    alt: "RTX 5080 Graphics Card"
  },
  {
    id: 7,
    name: "Laptop Adapter",
    category: "accessories",
    description: "High-quality laptop adapter",
    length:"2 metres",
    price: 1000,
    currency: "KSh",
    formattedPrice: "KSh 1,000",
    stockStatus: "Low Stock",
    stockQuantity:"3 units",
    isLowStock: true,
    image: "images/adapter.jpg",
    alt: "Laptop Adapter"
  },
  {
    id: 8,
    name: "AUX Cable",
    category: "cables",
    description: "High-quality AUX cable",
    length:"1 metre",
    price: 150,
    currency: "KSh",
    formattedPrice: "KSh 150",
    stockStatus: "In Stock",
    stockQuantity:"120 units",
    isLowStock: false,
    image: "images/AUX_image.jpg",
    alt: "AUX Cable"
  },
  {
    id: 9,
    name: "AV Cable",
    category: "cables",
    description: "High-quality AV cable",
    length:"1 metre",
    price: 200,
    currency: "KSh",
    formattedPrice: "KSh 200",
    stockStatus: "In Stock",
    stockQuantity:"50 units",
    isLowStock: false,
    image: "images/AV.jpg",
    alt: "AV Cable"
  },
  {
    id: 10,
    name: "Beko Induction Cooker",
    category: "kitchen appliances",
    description: "High-quality Beko kitchen appliance",
    price: 100000,
    currency: "KSh",
    formattedPrice: "KSh 100,000",
    stockStatus: "In Stock",
    stockQuantity:"7 units",
    isLowStock: false,
    image: "images/beko.jpg",
    alt: "Beko Kitchen Appliance"
  },
  {
    id: 11,
    name: "charging brick 45w",
    category: "accessories",
    description: "High-quality charging brick",
    rated:"45W",
    price: 2000,
    currency: "KSh",
    formattedPrice: "KSh 2,000",
    stockStatus: "In Stock",
    stockQuantity:"12 units",
    isLowStock: false,
    image: "images/brick 45.jpg",
    alt: "charging brick 45w"
  },
  {
    id: 12,
    name: "charging brick 140w",
    category: "accessories",
    description: "High-quality charging brick",
    rated:"140W",
    price: 4000,
    currency: "KSh",
    formattedPrice: "KSh 4,000",
    stockStatus: "In Stock",
    stockQuantity:"30 units",
    isLowStock: false,
    image: "images/brick 140.jpg",
    alt: "charging brick 140w"
  },
  {
    id: 13,
    name: "JBL Bar",
    category: "sound systems",
    description: "High-quality JBL bar",
    rated:"600W",
    connectivity:"bluetooth supported",
    price: 30000,
    currency: "KSh",
    formattedPrice: "KSh 30,000",
    stockStatus: "In Stock",
    stockQuantity:"5 units",
    isLowStock: false,
    image: "images/JBL bar.jpg",
    alt: "JBL Bar"
  },
  {
    id: 14,
    name: "LED Long Bulb",
    category: "lighting",
    description: "High-quality LED long bulb",
    length:"2ft, 5 ft",
    color:"white",
    rating:"10W",
    price: 700,
    currency: "KSh",
    formattedPrice: "KSh 700",
    stockStatus: "In Stock",
    stockQuantity:"5 units",
    isLowStock: false,
    image: "images/long.jpg",
    alt: "LED long bulb"
  },
  {
    id: 15,
    name: "Car Modulator",
    category: "accessories",
    description: "High-quality car modulator and charger",
    connectivity:"bluetooth",
    chargeRate:"20W",
    multimedia:"SD Card, USB Drive",
    price: 1500,
    currency: "KSh",
    formattedPrice: "KSh 1,500",
    stockStatus: "In Stock",
    stockQuantity:"13 units",
    isLowStock: false,
    image: "images/modulator.jpg",
    alt: "Car Modulator"
  },
  {
    id: 16,
    name: "Oraimo Space Buds Neo",
    category: "accessories",
    description: "High-quality wireless earbuds",
    connectivity:"bluetooth",
    bandwith:"2.4GHz",
    accessories:"charging pod",
    color:"black",
    price: 5000,
    currency: "KSh",
    formattedPrice: "KSh 5,000",
    stockStatus: "In Stock",
    stockQuantity:"20 units",
    isLowStock: false,
    image: "images/osn.webp",
    alt: "oraimo space buds neo"
  },
  {
    id: 17,
    name: "Phillips Smoother",
    category: "personal care",
    description: "High-performance hair smoother",
    power:"AC/DC",
    batteryType:"rechargable",
    color:"maroon",
    price: 3000,
    currency: "KSh",
    formattedPrice: "KSh 3,000",
    stockStatus: "In Stock",
    stockQuantity:"12 units",
    isLowStock: false,
    image: "images/phillips.jpg",
    alt: "Phillips Smoother"
  },
  {
    id: 18,
    name: "Razer Router",
    category: "Routers",
    description: "High-performance router",
    bandwith:"5.0GHz",
    color:"black",
    price: 12000,
    currency: "KSh",
    formattedPrice: "KSh 12,000",
    stockStatus: "In Stock",
    stockQuantity:"21 units",
    isLowStock: false,
    image: "images/razer.jpg",
    alt: "Razer router"
  },
  {
    id: 19,
    name: "RJ45 Cable",
    category: "cables",
    description: "High-quality network cable 5 M long",
    length:"5 metres",
    price: 750,
    currency: "KSh",
    formattedPrice: "KSh 750",
    stockStatus: "In Stock",
    stockQuantity:"70 units",
    isLowStock: false,
    image: "images/RJ45.jpg",
    alt: "RJ45 Cable"
  },
  {
    id: 20,
    name: "Gaming pc",
    category: "Desktops",
    description: "high perfomance custom built computer for gaming and heavy tasks with RGB and liguid cooling",
    memory:"64 GB DDR5",
    storage:"2 TB NVMe",
    processor:"AMD Ryzen 9 radeon vega ",
    psu:"800W",
    coolingSystem:"Corsair AIO Liquid cooling",
    colors:"all white",
    price: 987999,
    currency: "KSh",
    formattedPrice: "KSh 987,999",
    stockStatus: "In Stock",
    stockQuantity:"5 units",
    isLowStock: false,
    image: "images/ROG.webp",
    alt: "Gaming pc"
  },
  {
    id: 21,
    name: "Rope Light",
    category: "lighting",
    description: "multi-color LED rope light for decoration 5 m long",
    length:"5 metres",
    colorFormat:"multicolor",
    power:"DC",
    price: 2000,
    currency: "KSh",
    formattedPrice: "KSh 2,000",
    stockStatus: "In Stock",
    isLowStock: false,
    image: "images/rope.jpg",
    alt: "Rope Light"
  },
  {
    id: 22,
    name: "Safaricom 5G Router",
    category: "Routers",
    description: "High-quality 5G router for fast internet connectivity",
    power:"AC/DC",
    accessories:"battery",
    bandwith:"5.0GHZ",
    price: 2000,
    currency: "KSh",
    formattedPrice: "KSh 2,000",
    stockStatus: "In Stock",
    stockQuantity:"8 units",
    isLowStock: false,
    image: "images/saf.jpg",
    alt: "safaricom 5g router"
  },
  {
    id: 23,
    name: "Sonny Neckband",
    category: "accessories",
    description: "High-quality wireless neckband for immersive audio experience",
    connectivity:"Bluetooth enabled",
    bandwith:"2.4GHz",
    colors:"grey, black ,white",
    price: 5000,
    currency: "KSh",
    formattedPrice: "KSh 5,000",
    stockStatus: "In Stock",
    stockQuantity:"14 units",
    isLowStock: false,
    image: "images/sonny.jpg",
    alt: "Sonny neckband"
  },
  {
    id: 24,
    name: "Strip Light",
    category: "lighting",
    description: "High-definition strip light for versatile illumination 5 m long",
    length:"5 metres",
    colorFormat:"single color",
    power:"DC",
    price: 450,
    currency: "KSh",
    formattedPrice: "KSh 450",
    stockStatus: "In Stock",
    stockQuantity:"30 units",
    isLowStock: false,
    image: "images/strip.jpg",
    alt: "strip light"
  },
  {
    id: 25,
    name: "TCL Smart TV",
    category: "TVs",
    description: "65-inch 4K UHD Smart TV with HDR support",
    price: 70000,
    size:"65 inches",
    resolution:"4K supported",
    connectivity:"Bluetooth supported",
    network:"wifi enabled",
    currency: "KSh",
    formattedPrice: "KSh 70,000",
    stockStatus: "In Stock",
    stockQuantity:"6 units",
    isLowStock: false,
    image: "images/TCL 65`.webp",
    alt: "TCL Smart TV"
  },
  {
    id: 26,
    name: "Tenda Router",
    category: "Routers",
    description: "High-performance router for reliable Wi-Fi connectivity",
    bandwith: "2.4GHz",
    powerSource: "DC",
    color:"white",
    price: 1600,
    currency: "KSh",
    formattedPrice: "KSh 1,600",
    stockStatus: "In Stock",
    stockQuantity: "22 units",
    isLowStock: false,
    image: "images/tenda.jpg",
    alt: "Tenda Router"
  },
  {
    id: 27,
    name: "Trimmer",
    category: "personal care",
    description: "High-quality trimmer for precise grooming",
    power: "AC/DC",
    batteryType: "rechargable",
    price: 2000,
    currency: "KSh",
    formattedPrice: "KSh 2,000",
    stockStatus: "In Stock",
    stockQuantity: "32 units",
    isLowStock: false,
    image: "images/trimmer.jpg",
    alt: "Trimmer"
  },
  {
    id: 28,
    name: "Vision Plus Sound Bar",
    category: "sound systems",
    description: "High-quality sound bar for immersive audio experience",
    rated: "350W",
    channels: "3.1 channel",
    price: 8000,
    currency: "KSh",
    formattedPrice: "KSh 8,000",
    stockStatus: "In Stock",
    stockQuantity: "9 units",
    isLowStock: false,
    image: "images/vp.jpg",
    alt: "Vision Plus Sound Bar"
  },
  {
    id: 29,
    name: "Wahl Trimmer",
    category: "personal care",
    description: "High-quality trimmer for precise grooming",
    rated: "20W",
    power: "DC",
    price: 1500,
    currency: "KSh",
    formattedPrice: "KSh 1,500",
    stockStatus: "In Stock",
    stockQuantity: "48 units",
    isLowStock: false,
    image: "images/wahl.jpg",
    alt: "Wahl Trimmer"
  },
  {
    id: 30,
    name: "LG Home Theater System",
    category: "sound systems",
    description: "High-quality sound system for immersive audio experience",
    rated: "580W",
    channels: "5.1 channel",
    connectivty: "Bluetooth",
    price: 50000,
    currency: "KSh",
    formattedPrice: "KSh 50,000",
    stockStatus: "Low Stock",
    stockQuantity: "2 units",
    isLowStock: true,
    image: "images/lg.webp",
    alt: "LG Home Theater System"
  },
  {
    id: 31,
    name: "Redmi Note 15 Pro",
    category: "phones",
    description: "High-quality smartphone with excellent performance",
    memory: "12GB RAM",
    storage: "256GB",
    resistanceRating: "IP 68",
    color:"brown, black, grey, blue",
    price: 25000,
    currency: "KSh",
    formattedPrice: "KSh 25,000",
    stockStatus: "In Stock",
    stockQuantity: "29 unit",
    isLowStock: false,
    image: "images/15p.jpg",
    alt: "Redmi Note 15 Pro"
  },
  {
    id: 32,
    name: "RTX 3080 Graphics Card",
    category: "Graphics Cards",
    description: "High-quality graphics card for immersive gaming experience",
    retraceSoftware: "DLSS 5",
    price: 62000,
    currency: "KSh",
    formattedPrice: "KSh 62,000",
    stockStatus: "Low Stock",
    stockQuantity: "2 units",
    isLowStock: "true",
    image: "images/3080.jpg",
    alt: "RTX 3080 Graphics Card"
  },
  {
    id: 33,
    name: "NVIDIA Titan V TI",
    category: "Graphics Cards",
    description: "High-quality graphics card for immersive gaming experience",
    memory: "8GB VRAM",
    retraceSoftware: "DLSS 5",
    price: 32000,
    currency: "KSh",
    formattedPrice: "KSh 32,000",
    stockStatus: "Low Stock",
    stockQuantity: "4 units",
    isLowStock: true,
    image: "images/titan.jpg",
    alt: "NVIDIA Titan Graphics Card"
  },
  {
    id: 34,
    name: "Dell Inspiron Desktop",
    category: "Desktops",
    description: "complete desktop computer for productivity and entertainment",
    monitor: "18 inch display",
    memory: "8GB RAM DDR4",
    storage: "256GB HDD",
    processor: "core i57700X",
    price: 72000,
    currency: "KSh",
    formattedPrice: "KSh 72,000",
    stockStatus: "In Stock",
    stockQuantity: "7 units",
    isLowStock: false,
    image: "images/dell.jpg",
    alt: "Dell Inspiron Desktop"
  },
  {
    id: 35,
    name: "HP Pavilion Desktop",
    category: "Desktops",
    description: "complete set of high powered desktop for heavy computing tasks",
    monitor: "24 inch curved display",
    memory: "16GB RAM DDR4",
    storage: "512GB NVMe",
    processor: "AMD Ryzen 5 ",
    price: 82000,
    currency: "KSh",
    formattedPrice: "KSh 82,000",
    stockStatus: "In Stock",
    stockQuantity: "33 units",
    isLowStock: false,
    image: "images/hp.jpg",
    alt: "HP Pavilion Desktop"
  },
  {
    id: 36,
    name: "HP elitebook Laptop",
    category: "laptops",
    description: "High-quality laptop for productivity and entertainment",
    display: "1440p",
    refreshRate: "60Hz",
    memory: "8GB RAM DDR4",
    storage: "256GB NVMe",
    processor: "core i79700U",
    displayCapability: "touch enabled",
    color:"black, silver",
    price: 92000,
    currency: "KSh",
    formattedPrice: "KSh 92,000",
    stockStatus: "In Stock",
    stockQuantity: "7 units",
    isLowStock: false,
    image: "images/hpl.webp",
    alt: "HP elitebook Laptop"
  },
  {
    id: 37,
    name: "MacBook air m5 Laptop",
    category: "laptops",
    description: "High-quality laptop for productivity and video editing and coding",
    display: "2K",
    refreshRate: "120Hz",
    memory: "16GB RAM DDR4",
    storage: "512GB NVMe",
    processor: "M5 chip",
    color:"green, cyan, black, burgundy",
    price: 102000,
    currency: "KSh",
    formattedPrice: "KSh 102,000",
    stockStatus: "In Stock",
    stockQuantity: "5 units",
    isLowStock: false,
    image: "images/macbook.webp",
    alt: "MacBook air m5 Laptop"
  },
  {
    id: 38,
    name: "Hisense Smart TV",
    category: "TVs",
    description: "High-quality smart TV 55`for entertainment",
    size: "55 inches",
    resolution: "4K",
    price: 43000,
    currency: "KSh",
    formattedPrice: "KSh 43,000",
    stockStatus: "In Stock",
    stockQuantity: "9 units",
    isLowStock: false,
    image: "images/H tv.jpg",
    alt: "Hisense Smart TV"
  },
  {
    id: 39,
    name: "Vitron Smart TV",
    category: "TVs",
    description: "High-resolutiom smart TV",
    size: "43 inches",
    resolution: "1440p UHD",
    connectivity:"bluetooth supported",
    price: 18000,
    currency: "KSh",
    formattedPrice: "KSh 18,000",
    stockStatus: "In Stock",
    stockQuantity: "32 units",
    isLowStock: false,
    image: "images/vitron.jpg",
    alt: "Vitron Smart TV"
  },
  {
    id: 40,
    name: "Ninja Blender",
    category: "Kitchen Appliances",
    description: "High-quality blender with 3 different grinders for smoothies ,purees and nuts ",
    color:"black, white, silver",
    price: 12000,
    currency: "KSh",
    formattedPrice: "KSh 12,000",
    stockStatus: "In Stock",
    stockQuantity: "22 units",
    isLowStock: false,
    image: "images/ninja.jpg",
    alt: "Ninja Blender"
  },
  {
    id: 41,
    name: "Microwave Oven",
    category: "Kitchen Appliances",
    capacity: "20l",
    description: "High-quality microwave oven for quick heating and grilling",
    rated:"110W",
    controls:"digital",
    price: 15000,
    currency: "KSh",
    formattedPrice: "KSh 15,000",
    stockStatus: "In Stock",
    stockQuantity: "12 units",
    isLowStock: false,
    image: "images/microwave.webp",
    alt: "Microwave Oven"
  }
];
// --------------------------------------------------
// SHARED PRODUCT DATA API
// Other pages should retrieve products through these
// functions instead of maintaining separate inventories.
// --------------------------------------------------


// Standardise product categories and stock quantities.
const categoryNames = {
  "desktops": "Desktops",
  "graphics cards": "Graphics Cards",
  "kitchen appliances": "Kitchen Appliances",
  "routers": "Routers",
  "tvs": "TVs",
  "accessories": "Accessories",
  "cables": "Cables",
  "laptops": "Laptops",
  "lighting": "Lighting",
  "personal care": "Personal Care",
  "phones": "Phones",
  "sound systems": "Sound Systems"
};

const INVENTORY_STORAGE_KEY = "oae_inventory_v1";
const GIVEAWAY_STORAGE_KEY = "oae_giveaways_v1";
const LOW_STOCK_THRESHOLD = 5;

function normaliseProduct(product) {
  const item = { ...product };

  if (item.bandwith !== undefined && item.bandwidth === undefined) {
    item.bandwidth = item.bandwith;
  }
  delete item.bandwith;

  if (item.connectivty !== undefined && item.connectivity === undefined) {
    item.connectivity = item.connectivty;
  }
  delete item.connectivty;
  const categoryKey = String(item.category || "").trim().toLowerCase();

  item.category = categoryNames[categoryKey] || item.category;

  if (typeof item.stockQuantity === "string") {
    const quantity = parseInt(item.stockQuantity, 10);
    item.stockQuantity = Number.isNaN(quantity) ? null : quantity;
  } else if (
    item.stockQuantity === undefined ||
    item.stockQuantity === null ||
    !Number.isFinite(Number(item.stockQuantity))
  ) {
    item.stockQuantity = null;
  } else {
    item.stockQuantity = Number(item.stockQuantity);
  }

  item.isLowStock =
    Number.isFinite(item.stockQuantity) &&
    item.stockQuantity > 0 &&
    item.stockQuantity <= LOW_STOCK_THRESHOLD;

  if (Number.isFinite(item.stockQuantity)) {
    item.stockStatus = item.stockQuantity === 0
      ? "Out of Stock"
      : item.isLowStock
        ? "Low Stock"
        : "In Stock";
  } else {
    item.stockStatus = item.stockStatus || "Stock Not Confirmed";
  }

  return item;
}

inventory.forEach((product, index) => {
  inventory[index] = normaliseProduct(product);
});

function readStoredArray(key) {
  try {
    if (typeof localStorage === "undefined") return null;

    const stored = localStorage.getItem(key);
    if (!stored) return null;

    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    return null;
  }
}

function saveStoredArray(key, value) {
  try {
    if (typeof localStorage === "undefined") return false;

    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

// Merge saved stock with the owner's latest product catalogue.
// Confirmed browser stock takes priority; owner product details remain authoritative.
const savedInventory = readStoredArray(INVENTORY_STORAGE_KEY);

if (
  savedInventory &&
  savedInventory.length > 0 &&
  savedInventory.every(product =>
    product &&
    Number.isSafeInteger(Number(product.id)) &&
    Number(product.id) > 0 &&
    typeof product.name === "string" &&
    product.name.trim() !== "" &&
    typeof product.category === "string" &&
    Number.isFinite(Number(product.price)) &&
    Number(product.price) > 0
  ) &&
  new Set(savedInventory.map(product => Number(product.id))).size === savedInventory.length
) {
  const savedById = new Map(
    savedInventory.map(product => [Number(product.id), product])
  );

  const ownerIds = new Set(
    inventory.map(product => Number(product.id))
  );

  const mergedProducts = inventory.map(ownerProduct => {
    const savedProduct = savedById.get(Number(ownerProduct.id));
    let confirmedStock = null;

    if (
      savedProduct &&
      savedProduct.stockQuantity !== undefined &&
      savedProduct.stockQuantity !== null &&
      savedProduct.stockQuantity !== ""
    ) {
      const rawStock = savedProduct.stockQuantity;
      const validStockText =
        typeof rawStock !== "string" ||
        /^\s*\d+\s*(?:units?)?\s*$/i.test(rawStock);

      const numericStock = typeof rawStock === "string"
        ? Number.parseInt(rawStock, 10)
        : Number(rawStock);

      if (
        validStockText &&
        Number.isSafeInteger(numericStock) &&
        numericStock >= 0
      ) {
        confirmedStock = numericStock;
      }
    }

    return normaliseProduct({
      ...ownerProduct,
      ...(confirmedStock !== null
        ? { stockQuantity: confirmedStock }
        : {})
    });
  });

  // Keep products created through the dashboard that aren't in the owner's catalogue.
  const customProducts = savedInventory
    .filter(product => !ownerIds.has(Number(product.id)))
    .map(normaliseProduct);

  inventory.splice(
    0,
    inventory.length,
    ...mergedProducts,
    ...customProducts
  );
}

function persistInventory() {
  return saveStoredArray(INVENTORY_STORAGE_KEY, inventory);
}

// Return copies so page scripts cannot accidentally alter the source data.
function getAllProducts() {
  return inventory.map(product => ({ ...product }));
}

function getProductById(id) {
  const productId = Number(id);

  if (!Number.isInteger(productId)) return null;

  const product = inventory.find(item => item.id === productId);
  return product ? { ...product } : null;
}

function getProductsByCategory(category) {
  const requestedCategory = String(category || "").trim().toLowerCase();

  return inventory
    .filter(product =>
      String(product.category).toLowerCase() === requestedCategory
    )
    .map(product => ({ ...product }));
}

function getFeaturedProducts(limit = 6) {
  const count = Math.max(0, Math.floor(Number(limit) || 0));
  return inventory.slice(0, count).map(product => ({ ...product }));
}

function formatPrice(price) {
  const amount = Number(price);

  if (!Number.isFinite(amount)) return "Price unavailable";

  return "KSh " + amount.toLocaleString("en-KE");
}

// Update a product's confirmed physical stock quantity.
function updateProductStock(id, quantity) {
  const productId = Number(id);
  const stock = Number(quantity);

  if (
    !Number.isSafeInteger(productId) ||
    !Number.isSafeInteger(stock) ||
    stock < 0
  ) {
    return { success: false, message: "Enter a valid product and whole-number stock quantity." };
  }

  const product = inventory.find(item => item.id === productId);

  if (!product) {
    return { success: false, message: "Product not found." };
  }

  const previous = {
    stockQuantity: product.stockQuantity,
    isLowStock: product.isLowStock,
    stockStatus: product.stockStatus
  };

  product.stockQuantity = stock;
  product.isLowStock = stock > 0 && stock <= LOW_STOCK_THRESHOLD;
  product.stockStatus = stock === 0
    ? "Out of Stock"
    : product.isLowStock
      ? "Low Stock"
      : "In Stock";

  if (!persistInventory()) {
    Object.assign(product, previous);
    return { success: false, message: "Could not save inventory in this browser." };
  }

  return { success: true, message: "Stock quantity updated.", product: { ...product } };
}

// Add a new product and automatically assign its ID.
function addNewProduct(details) {
  if (!details || typeof details !== "object") {
    return { success: false, message: "Product details are required." };
  }

  const name = String(details.name || "").trim();
  const category = String(details.category || "").trim();
  const description = String(details.description || "").trim();
  const price = Number(details.price);
  const rawStock = details.stockQuantity;
  const stock = rawStock === "" || rawStock === null || rawStock === undefined
    ? null
    : Number(rawStock);

  if (!name || !category || !Number.isFinite(price) || price <= 0) {
    return { success: false, message: "Enter a product name, category and valid price." };
  }

  if (
    stock !== null &&
    (!Number.isSafeInteger(stock) || stock < 0)
  ) {
    return { success: false, message: "Stock must be a whole number of zero or more, or left blank if unknown." };
  }

  const nextId = inventory.reduce(
    (highest, product) => Math.max(highest, Number(product.id) || 0),
    0
  ) + 1;

  const product = normaliseProduct({
    id: nextId,
    name,
    category,
    description,
    price,
    currency: "KSh",
    formattedPrice: formatPrice(price),
    stockQuantity: stock,
    stockStatus: stock === null ? "Stock Not Confirmed" : "In Stock",
    isLowStock: false,
    image: String(details.image || "").trim(),
    alt: name
  });

  inventory.push(product);

  if (!persistInventory()) {
    inventory.pop();
    return { success: false, message: "Could not save the new product." };
  }

  return { success: true, message: "Product added successfully.", product: { ...product } };
}

// Record a giveaway and deduct it from confirmed stock.
function recordGiveaway(productId, quantity, reason = "") {
  const id = Number(productId);
  const amount = Number(quantity);

  if (
    !Number.isSafeInteger(id) ||
    !Number.isSafeInteger(amount) ||
    amount < 1
  ) {
    return { success: false, message: "Select a product and enter a valid giveaway quantity." };
  }

  const product = inventory.find(item => item.id === id);

  if (!product) {
    return { success: false, message: "Product not found." };
  }

  if (!Number.isSafeInteger(product.stockQuantity)) {
    return { success: false, message: "Confirm this product's stock quantity before recording a giveaway." };
  }

  if (amount > product.stockQuantity) {
    return { success: false, message: "The giveaway quantity exceeds available stock." };
  }

  const history = readStoredArray(GIVEAWAY_STORAGE_KEY) || [];
  const previousStock = product.stockQuantity;

  product.stockQuantity -= amount;
  product.isLowStock =
    product.stockQuantity > 0 &&
    product.stockQuantity <= LOW_STOCK_THRESHOLD;

  product.stockStatus = product.stockQuantity === 0
    ? "Out of Stock"
    : product.isLowStock
      ? "Low Stock"
      : "In Stock";

  const record = {
    id: Date.now(),
    productId: product.id,
    productName: product.name,
    quantity: amount,
    reason: String(reason).trim(),
    previousStock,
    remainingStock: product.stockQuantity,
    date: new Date().toISOString()
  };

  if (!persistInventory()) {
    product.stockQuantity = previousStock;
    product.isLowStock = previousStock > 0 && previousStock <= LOW_STOCK_THRESHOLD;
    product.stockStatus = previousStock === 0
      ? "Out of Stock"
      : product.isLowStock
        ? "Low Stock"
        : "In Stock";

    return { success: false, message: "Could not save the stock deduction." };
  }

  history.unshift(record);

  if (!saveStoredArray(GIVEAWAY_STORAGE_KEY, history)) {
    product.stockQuantity = previousStock;
    product.isLowStock = previousStock > 0 && previousStock <= LOW_STOCK_THRESHOLD;
    product.stockStatus = previousStock === 0
      ? "Out of Stock"
      : product.isLowStock
        ? "Low Stock"
        : "In Stock";

    persistInventory();

    return { success: false, message: "Could not save giveaway history. Stock deduction was reversed." };
  }

  return { success: true, message: "Giveaway recorded and stock deducted.", record };
}

function getGiveawayHistory() {
  return readStoredArray(GIVEAWAY_STORAGE_KEY) || [];
}

function getInventoryStats() {
  return {
    totalProducts: inventory.length,
    confirmedProducts: inventory.filter(p =>
      Number.isSafeInteger(p.stockQuantity)
    ).length,
    unconfirmedProducts: inventory.filter(p =>
      !Number.isSafeInteger(p.stockQuantity)
    ).length,
    totalUnits: inventory.reduce((sum, p) =>
      sum + (Number.isSafeInteger(p.stockQuantity) ? p.stockQuantity : 0), 0),
    lowStockProducts: inventory.filter(p => p.isLowStock).length,
    outOfStockProducts: inventory.filter(p => p.stockQuantity === 0).length
  };
}

// Browser API.
if (typeof window !== "undefined") {
  Object.assign(window, {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getFeaturedProducts,
    formatPrice,
    updateProductStock,
    addNewProduct,
    recordGiveaway,
    getGiveawayHistory,
    getInventoryStats
  });
}

// Node API for testing.
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    getFeaturedProducts,
    formatPrice,
    updateProductStock,
    addNewProduct,
    recordGiveaway,
    getGiveawayHistory,
    getInventoryStats
  };
}
