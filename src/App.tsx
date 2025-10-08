import { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import AdminHome from "./components/home";
import LoginForm from "./components/LoginForm";
import PublicLayout from "./components/PublicLayout";
import PublicHome from "./components/PublicHome";
import PublicProductList from "./components/PublicProductList";
import { AboutPage, ServicesPage, ContactPage } from "./components/PublicPages";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" replace />;
};

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <LoginForm />;
};

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen">Loading...</div>
);

export default function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<PublicLayout><PublicHome /></PublicLayout>} />
          <Route path="/products" element={<PublicLayout><PublicProductList /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
          <Route path="/services" element={<PublicLayout><ServicesPage /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
          <Route path="/admin/login" element={<LoginForm />} />
          <Route path="/admin" element={<AdminRoute><Navigate to="/admin/dashboard" replace /></AdminRoute>} />
          <Route path="/admin/dashboard" element={<ProtectedRoute><AdminHome /></ProtectedRoute>} />
          <Route path="/home" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}