import React from "react";
import "./ProductsSection.css";

import { PRODUCTS } from "../../constants/Assets";

// 🔹 Product type
type Product = {
  title: string;
  desc: string;
  img: string; // if using Webpack image imports, you can also use: string | StaticImageData
};

// 🔹 Products array
const products: Product[] = [
  {
    title: "COBOL Conversion",
    desc: "Modernize legacy systems into secure, cloud-native, and future-proof your business.",
    img: PRODUCTS.cobol
  },
  {
    title: "Digital Solutions",
    desc: "Build intelligent digital platforms that enhance customer experience and business efficiency.",
    img: PRODUCTS.digital
  },
  {
    title: "Mobile Wallet",
    desc: "Secure mobile payment solutions for fast and seamless transactions.",
    img: PRODUCTS.wallet
  },
  {
    title: "Safe Deposit Box",
    desc: "Smart management system ensuring secure handling of customer assets.",
    img: PRODUCTS.safebox
  },
  {
    title: "Lending Solutions",
    desc: "End-to-end lending platforms with automation and compliance support.",
    img: PRODUCTS.lending
  }
];

// 🔹 Props type
type ProductCardProps = Product;

const ProductCard: React.FC<ProductCardProps> = ({ title, desc, img }) => {
  return (
    <div className="product-card">
      <img src={img} alt={title} />

      <div className="card-content">
        <h3>{title}</h3>

        <div className="hover-content">
          <p>{desc}</p>
          <span className="explore">Explore more →</span>
        </div>
      </div>
    </div>
  );
};

const ProductsSection: React.FC = () => {
  return (
    <section className="products-section">
      <h2>Our Product Offerings</h2>

      <div className="products-grid">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            title={product.title}
            desc={product.desc}
            img={product.img}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductsSection;
