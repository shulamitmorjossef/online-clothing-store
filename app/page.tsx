"use client";
import React, { useEffect, useState } from "react";

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/api/products")
      .then(async (res) => {
        const text = await res.text();
        try {
          const data = text ? JSON.parse(text) : [];
          setProducts(data);
        } catch (err) {
          console.error("Failed to parse JSON:", text, err);
          setProducts([]);
        }
      })
      .catch((err) => console.error("Error loading products:", err));
  }, []);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Welcome to our store!</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p._id} className="border p-4 rounded-xl text-center shadow">
            <img
              src={p.image}
              alt={p.name}
              className="mx-auto mb-4 w-40 h-40 object-cover"
            />
            <h2 className="text-xl font-semibold">{p.name}</h2>
            <p className="text-gray-600">{p.price} ₪</p>
            <p className="text-gray-500 text-sm">{p.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}


// "use client";
// import React, { useEffect, useState } from "react";
// // import Card from "./components/Card/Card";

// interface Product {
//   _id: string;
//   name: string;
//   price: number;
//   description: string;
//   image: string;
//   category: string;
//   // inv: {
//   //   haifa: string;
//   //   tlv: string;
//   //   eilat: string;
//   // };
// }

// export default function Home() {
//   const [products, setProducts] = useState<Product[]>([]);

//   useEffect(() => {
//     fetch("/api/products")
//       .then(async (res) => {
//         const text = await res.text();
//         try {
//           const data = text ? JSON.parse(text) : [];
//           setProducts(data);
//         } catch (err) {
//           console.error("Failed to parse JSON:", text, err);
//           setProducts([]);
//         }
//       })
//       .catch((err) => console.error("Error loading products:", err));
//   }, []);

//   return (
//       <main className="min-h-screen p-8">
//       <h1 className="text-3xl font-bold mb-6 text-center">Welcome to our store!</h1>
//       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
//         {products.map((p) => (
//           <div key={p.id} className="border p-4 rounded-xl text-center shadow">
//             <img src={p.image} alt={p.name} className="mx-auto mb-4 w-40 h-40 object-cover" />
//             <h2 className="text-xl font-semibold">{p.name}</h2>
//             <p className="text-gray-600">{p.price} ₪</p>
//           </div>
//         ))}
//       </div>
//     </main>








    
//     // <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
//     //   {products.map((p) => (
//     //     <Card
//     //       key={p._id}
//     //       image={p.img}
//     //       title={p.title}
//     //       description={p.desc}
//     //       price={p.price}
//     //     />
//     //   ))}
//     // </div>
//   );
// }


// // export default function HomePage() {
// //   const products = [
// //     { id: 1, name: "T-Shirt", price: 59, image: "/shirt.jpg" },
// //     { id: 2, name: "Jeans", price: 129, image: "/jeans.jpg" },
// //     { id: 3, name: "Jacket", price: 199, image: "/jacket.jpg" },
// //   ];

// //   return (
// //     <main className="min-h-screen p-8">
// //       <h1 className="text-3xl font-bold mb-6 text-center">Welcome to our store!</h1>
// //       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
// //         {products.map((p) => (
// //           <div key={p.id} className="border p-4 rounded-xl text-center shadow">
// //             <img src={p.image} alt={p.name} className="mx-auto mb-4 w-40 h-40 object-cover" />
// //             <h2 className="text-xl font-semibold">{p.name}</h2>
// //             <p className="text-gray-600">{p.price} ₪</p>
// //           </div>
// //         ))}
// //       </div>
// //     </main>
// //   );
// // }
