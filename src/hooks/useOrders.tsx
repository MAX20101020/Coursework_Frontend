import { useState } from "react";
import { apiGet, apiDelete } from "../api/api";
import type { Order } from "../types";

export interface UseOrdersReturn {
  orders: Order[];
  selectedOrder: Order | null;
  loading: boolean;
  error: string;
  loadMyOrders: () => Promise<void>;
  loadOrderDetails: (id: number) => Promise<void>;
  deleteOrder: (id: number, onSuccess?: () => void) => Promise<void>;
  setSelectedOrder: (order: Order | null) => void;
}

export function useOrders(): UseOrdersReturn {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  async function performAction(actionFn: () => Promise<void>) {
    setLoading(true);
    setError("");
    try {
      await actionFn();
    } 
    catch (e: any) {
      const msg = e?.details?.Message || e?.message || "Помилка виконання дії";
      setError(msg);
      throw e;
    } 
    finally {
      setLoading(false);
    }
  }

  const loadMyOrders = () => performAction(async () => {
    const res = await apiGet<Order[]>("Customer/orders", true);
    setOrders(Array.isArray(res) ? res : []);
  });

  const loadOrderDetails = (id: number) => performAction(async () => {
    const res = await apiGet<Order>(`Customer/orders/${id}`, true);
    setSelectedOrder(res);
  });

  const deleteOrder = (id: number, onSuccess?: () => void) => performAction(async () => {
    if (!window.confirm("Ви впевнені, що хочете видалити це замовлення?")) return;
    await apiDelete(`Customer/orders/${id}`, true);
    if (selectedOrder?.id === id) setSelectedOrder(null);
    await loadMyOrders();
    if (onSuccess) onSuccess();
  });

  return {
    orders,
    selectedOrder,
    loading,
    error,
    loadMyOrders,
    loadOrderDetails,
    deleteOrder,
    setSelectedOrder
  };
}