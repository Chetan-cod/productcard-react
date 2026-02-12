import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  const products = [
    {
      name: "Wireless Headphones",
      price: "129.99",
      inStock: true,
      image: "https://cdn-icons-png.flaticon.com/512/361/361997.png",
    },
    {
      name: "Mechanical Keyboard",
      price: "89.99",
      inStock: false,
      image: "https://cdn-icons-png.flaticon.com/512/2784/2784459.png",
    },
    {
      name: "Smart Watch",
      price: "199.99",
      inStock: true,
      image: "https://cdn-icons-png.flaticon.com/512/747/747310.png",
    },
  ];

  return (
    <div className="main">
      <div className="grid">
        {products.map((p, index) => (
          <ProductCard
            key={index}
            name={p.name}
            price={p.price}
            inStock={p.inStock}
            image={p.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
