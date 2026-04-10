import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Orders from "./pages/Orders";
import ViewOrder from "./pages/ViewOrder";
import Products from "./pages/Products";
import ChannelConfig from "./pages/ChannelConfig";
import ChannelList from "./pages/ChannelList.jsx";
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx";
import ProtectedRoute from "./pages/ProtectedRoute.jsx";
import ViewChannel from "./pages/ViewChannel.jsx";
import ViewLog from "./pages/ViewLog.jsx";
import FieldMappingPage from "./pages/FieldMappingPage.jsx";
import CreateFieldMapping from "./pages/CreateFieldMapping.jsx";
import ViewProduct from "./pages/ViewProduct.jsx";
import EditProduct from "./pages/ProductEdit.jsx";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProtectedRoute> <Home /> </ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><Orders /> </ProtectedRoute>} />
        <Route path="/orders/view/:id" element={<ProtectedRoute> <ViewOrder /> </ProtectedRoute>} />
        <Route path="/products" element={<ProtectedRoute> <Products /> </ProtectedRoute>} />
        <Route path="/products/view/:id" element={<ProtectedRoute> <ViewProduct /> </ProtectedRoute>} />
        <Route path="/products/edit/:id" element={<ProtectedRoute> <EditProduct /> </ProtectedRoute>} />

        <Route path="integrations/create" element={<ProtectedRoute> <ChannelConfig /> </ProtectedRoute>} />
        <Route path="integration/:id" element={<ProtectedRoute> <ViewChannel /> </ProtectedRoute>} />
        <Route path="integrations/edit/:id" element={<ProtectedRoute> <ChannelConfig /> </ProtectedRoute>} />

        <Route path="/integrations" element={<ProtectedRoute> <ChannelList /> </ProtectedRoute>} />
         <Route path="/log" element={<ProtectedRoute> <ViewLog /> </ProtectedRoute>} />
         <Route path="/mapping" element={<ProtectedRoute> <FieldMappingPage /> </ProtectedRoute>} />
         <Route path="/mapping/create" element={<ProtectedRoute> <CreateFieldMapping /> </ProtectedRoute>} />

        <Route path="/register" element={<Register />} />
         <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
