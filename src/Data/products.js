export const products = [
  {
    title: "Men's hat, Brown hat, cowboy hat",
    image: "https://m.media-amazon.com/images/I/71dWSzMsBpL._UY350_.jpg",
    price: {
      current: 34.95,
      regular: 59.95,
    },
    shortDescription:
      "Classic unisex hat crafted from durable cotton with an adjustable strap for a comfortable fit. Ideal for everyday wear, outdoor activities, and casual style.",
    longDescription:
      "Elevate your style with this classic unisex hat, designed for comfort, durability, and versatility. Made from high-quality, breathable cotton, this hat keeps you cool on sunny days while maintaining its shape wear after wear. The adjustable strap ensures a perfect fit for all head sizes, making it an ideal choice for men and women alike. Whether you're heading out for a casual day in the city, enjoying outdoor adventures, or simply adding a finishing touch to your outfit, this hat delivers effortless style. Its timeless design pairs seamlessly with any wardrobe, making it a must-have accessory for every season.",
    details: {
      material: "100% cotton",
      fit: "Adjustable strap for all head sizes",
      style: "Classic, unisex, versatile for any outfit",
      care: "Hand wash recommended to preserve shape and color",
    },
  },
  {
    title: "Women's Leather Tote Bag, Black Handbag, Shoulder Bag",
    image:
      "https://m.media-amazon.com/images/I/71Ni8+oQptL._UY1000_.jpg://m.media-amazon.com/images/I/71k0dYfVZpL._AC_UL480_FMwebp_QL65_.jpg",
    price: {
      current: 79.95,
      regular: 129.95,
    },
    shortDescription:
      "Elegant women's tote bag crafted from premium genuine leather. Spacious interior with multiple compartments, perfect for work, travel, or casual outings.",
    longDescription:
      "This versatile leather tote bag is designed for modern women who value both style and functionality. Crafted from high-quality genuine leather, it offers durability and a sophisticated look that complements any outfit. The spacious main compartment easily accommodates daily essentials like a laptop, wallet, phone, and makeup, while multiple inner pockets help keep you organized. Featuring strong handles and a detachable shoulder strap, this bag can be worn comfortably over the shoulder or carried by hand. Perfect for work, shopping, travel, or casual everyday use, this timeless design makes it a must-have accessory.",
    details: {
      material: "100% genuine leather",
      compartments:
        "1 main compartment, 2 inner zipper pockets, 2 slip pockets",
      strap: "Detachable shoulder strap + sturdy leather handles",
      care: "Wipe clean with a damp cloth; use leather conditioner for longevity",
    },
  },
];

export const shippingPolicy = {
  generalInfo:
    "We strive to deliver your orders as quickly and safely as possible. Please review our shipping policy below.",
  processingTime:
    "All orders are processed within 1-2 business days. Orders are not shipped on weekends or holidays.",
  shippingMethods: [
    {
      method: "Standard Shipping",
      cost: "$5.99",
      estimatedDelivery: "3-7 business days",
    },
    {
      method: "Express Shipping",
      cost: "$12.99",
      estimatedDelivery: "1-3 business days",
    },
    {
      method: "Overnight Shipping",
      cost: "$24.99",
      estimatedDelivery: "Next business day",
    },
  ],
  internationalShipping: {
    availability: "Available to select countries",
    estimatedDelivery: "7-21 business days",
    customs: "Customers are responsible for any customs fees or import duties",
  },
  tracking:
    "Once your order ships, you will receive a tracking number via email.",
  addressErrors:
    "Please ensure your shipping address is correct. We are not responsible for packages lost due to incorrect addresses.",
  returnsNote:
    "Shipping costs are non-refundable unless the item is damaged or lost during transit.",
  contact:
    "For any questions regarding your shipment, contact our support team at support@example.com.",
};
