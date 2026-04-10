import { useState } from "react";
import { apiGet, apiPost, apiPatch, apiDelete } from "../api/api";

export function useAdmin() {
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState("");
  const [customers, setCustomers] = useState<any[]>([]);
  const [allOrders, setAllOrders] = useState<any[]>([]);

  async function performAction(actionFn: () => Promise<void>) {
    setAdminLoading(true);
    setAdminError("");
    try {
      await actionFn();
    } 
    catch (e: any) {
      const msg = e?.details?.Message || e?.message || "Помилка виконання дії";
      setAdminError(msg);
      throw e;
    } 
    finally {
      setAdminLoading(false);
    }
  }

  const loadCustomers = () => performAction(async () => {
    const res = await apiGet<any[]>("Admin/Customers", true);
    setCustomers(Array.isArray(res) ? res : []);
  });

  const loadOrders = () => performAction(async () => {
    const res = await apiGet<any[]>("Admin/Orders", true);
    setAllOrders(Array.isArray(res) ? res : []);
  });

  const createProduct = (data: any) => performAction(() => apiPost("Admin/CreateProduct", data, true));
  const updateName = (id: number, name: string) => performAction(() => apiPatch(`Admin/${id}/name`, name, true));
  const updateQty = (id: number, qty: number) => performAction(() => apiPatch(`Admin/${id}/quantity?quantity=${qty}`, null, true));
  const updatePrice = (id: number, price: number) => performAction(() => apiPatch(`Admin/${id}/price?price=${price}`, null, true));
  const updateAvail = (id: number, avail: boolean) => performAction(() => apiPatch(`Admin/${id}/availability?isAvailable=${avail}`, null, true));
  const updateInfo = (id: number, info: string) => performAction(() => apiPatch(`Admin/${id}/info?info=${info}`, null, true));
  const deleteProduct = (id: number) => performAction(() => apiDelete(`Admin/${id}/delete`, true));
  const deliverOrder = (id: number) => performAction(() => apiPatch(`Admin/Order${id}/Delivered`, true, true));

  return {
    adminLoading,
    adminError,
    customers,
    allOrders,
    loadCustomers,
    loadOrders,
    createProduct,
    updateName,
    updateQty,
    updatePrice,
    updateAvail,
    updateInfo,
    deleteProduct,
    deliverOrder
  };
}