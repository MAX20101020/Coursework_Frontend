import { useState } from "react";
import { apiGet } from "../api/api";
import type { Product } from "../types";

function normalizeProduct(raw: any): Product {
  return {
    id: Number(raw.id ?? raw.Id),
    name: String(raw.name ?? raw.Name ?? ""),
    price: Number(raw.price ?? raw.Price ?? 0),
    quantity: Number(raw.quantity ?? raw.Quantity ?? 0),
    isAvailable: Boolean(raw.isAvailable ?? raw.IsAvailable ?? true),
    type: String(raw.type ?? raw.Type ?? "phone"),
    info: String(raw.info ?? raw.Info ?? "Інформації немає"),
  };
}

export function useProducts(isAdmin: boolean) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 20;

  async function fetchProducts(search = "", filters: any, pageNum = 1) {
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");

      let endpoint = "Public/Products"; 
      if (isAdmin) endpoint = "Admin/Products";

      const params = new URLSearchParams();
      if (search.trim()) params.append("search", search.trim());
      if (filters.types.length > 0) params.append("types", filters.types.join(","));
      if (filters.minPrice) params.append("minPrice", filters.minPrice);
      if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
      params.append("sortOrder", filters.sortOrder);
      params.append("page", pageNum.toString());
      params.append("pageSize", pageSize.toString());
      if (isAdmin) params.append("availability", filters.availability);

      const needsAuth = !!token || isAdmin;
      const res = await apiGet<any>(`${endpoint}?${params.toString()}`, needsAuth);
      const items = Array.isArray(res.items) ? res.items : (Array.isArray(res) ? res : []);
      const totalCount = res.totalCount || items.length;

      console.log("Дані від сервера:", res);
      setProducts(items.map(normalizeProduct));
      setTotalPages(Math.ceil(totalCount / pageSize));
      setPage(pageNum);
    } 
    catch (e: any) {
      setError(e?.message || "Помилка завантаження");
    } 
    finally {
      setLoading(false);
    }
  }

  return { products, loading, error, page, totalPages, fetchProducts };
}