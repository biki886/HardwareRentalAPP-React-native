// src/services/firebaseService.js
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../firebaseConfig";
import { demoProducts } from "../data/demoProducts";

// ---- PRODUCTS ----
// Loads from the Firestore "products" collection if it has data,
// otherwise falls back to the local demo data.
export async function fetchProducts() {
  try {
    const snap = await getDocs(collection(db, "products"));
    if (snap.empty) {
      console.log("No products found in Firestore, using demo data.");
      return demoProducts;
    }
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    // Falls back to demo data if Firebase isn't configured yet or offline
    console.log("Firestore fetch failed, using demo data:", err.message);
    return demoProducts;
  }
}

// ---- ORDERS ----
export async function createOrder(order) {
  try {
    const ref = await addDoc(collection(db, "orders"), {
      ...order,
      createdAt: serverTimestamp(),
      status: "pending",
    });
    return { id: ref.id, ...order };
  } catch (err) {
    console.log("Order create failed:", err.message);
    throw err;
  }
}

export async function fetchOrdersForUser(uid) {
  try {
    const q = query(collection(db, "orders"), where("userId", "==", uid));
    const snap = await getDocs(q);
    const orders = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    // Sort newest first without needing a Firestore composite index
    orders.sort((a, b) => {
      const aTime = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
      const bTime = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
      return bTime - aTime;
    });
    return orders;
  } catch (err) {
    console.log("Orders fetch failed:", err.message);
    return [];
  }
}