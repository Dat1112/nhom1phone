import { Route, Routes, Navigate } from "react-router-dom";
import Main from "./components/Main";
import Signup from "./components/Singup";
import Login from "./components/Login";
import ProductManagement from "./pages/admin/ProductManagement";
import AdminLayout from "./layouts/AdminLayout";
import UserHome from "./pages/user/UserHome";
import UserLayout from "./layouts/UserLayout";
import { getUserLevel } from "./utils/auth";
import { CartProvider } from "./context/CartContext";
import CartPage from "./pages/user/Cart";
import CheckoutPage from "./pages/user/CheckoutPage";
import StaffManagement from "./pages/admin/StaffManagement";
import OrderManagement from "./pages/admin/OrderManagement";
import OrderDetail from "./pages/admin/OrderDetail";
import ImportManagement from "./pages/admin/ImportManagement";
import CategoryManagement from "./pages/admin/CategoryManagement";
import BrandManagement from "./pages/admin/BrandManagement";
import SupplierManagement from "./pages/admin/SupplierManagement";

function App() {
  const userLevel = getUserLevel(); // 'admin' hoặc 'user'

  return (
    <CartProvider>
    <Routes>
      {/* Nếu chưa login */}
      {userLevel === "user" && !localStorage.getItem("token") && (
        <>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate replace to="/login" />} />
        </>
      )}

      {/* Nếu là admin */}
      {userLevel === "admin" && (
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<Main />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="staff" element={<StaffManagement />} />
          <Route path="/admin/orders" element={<OrderManagement />} />
          <Route path="/admin/orders/:id" element={<OrderDetail />} />
          <Route path="imports" element={<ImportManagement />} />
<Route path="categories" element={<CategoryManagement />} />
<Route path="brands" element={<BrandManagement />} />
<Route path="suppliers" element={<SupplierManagement />} />


          <Route path="*" element={<Navigate replace to="/" />} />
          
        </Route>
      )}

      {/* Nếu là user */}
      {userLevel === "user" && localStorage.getItem("token") && (
        <Route path="/" element={<UserLayout />}>
          <Route index element={<UserHome />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="cart/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Route>
      )}
    </Routes>
    </CartProvider>
  );
}

export default App;
