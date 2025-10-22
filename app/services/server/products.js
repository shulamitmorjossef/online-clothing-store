// import clientPromise from "@/lib/mongodb";
import { clientPromise } from "mongodb";


export async function fetchProducts() {
    try {
        const client = await clientPromise;
        const db = client.db("DB1");
        const products = await db.collection("online-clothing-store").find({}).toArray();
        console.log("Products fetched:", products);
        return products;
    } catch (err) {
        console.error("Failed to fetch products:", err);
        throw new Error("Failed to fetch products");
    }
}