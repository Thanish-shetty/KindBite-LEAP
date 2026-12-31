import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { roleHome } from "../utils/constants";
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import DonorLayout from "../layouts/DonorLayout";
import VolunteerLayout from "../layouts/VolunteerLayout";
import Home from "../pages/public/Home";
import About from "../pages/public/About";
import NotFound from "../pages/public/NotFound";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import DonorDashboard from "../pages/donor/DonorDashboard";
import CreateDonation from "../pages/donor/CreateDonation";
import MyDonations from "../pages/donor/MyDonations";
import DonationDetails from "../pages/donor/DonationDetails";
import EditDonation from "../pages/donor/EditDonation";
import VolunteerDashboard from "../pages/volunteer/VolunteerDashboard";
import AvailableDonations from "../pages/volunteer/AvailableDonations";
import MyAssignments from "../pages/volunteer/MyAssignments";
import VolunteerDonationDetails from "../pages/volunteer/DonationDetails";
function Gate({ role }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  return user.role === role ? (
    <Outlet />
  ) : (
    <Navigate to={roleHome(user.role)} replace />
  );
}
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route element={<Gate role="donor" />}>
        <Route element={<DonorLayout />}>
          <Route path="/donor" element={<DonorDashboard />} />
          <Route path="/donor/create" element={<CreateDonation />} />
          <Route path="/donor/donations" element={<MyDonations />} />
          <Route path="/donor/donations/:id" element={<DonationDetails />} />
          <Route path="/donor/donations/:id/edit" element={<EditDonation />} />
        </Route>
      </Route>
      <Route element={<Gate role="volunteer" />}>
        <Route element={<VolunteerLayout />}>
          <Route path="/volunteer" element={<VolunteerDashboard />} />
          <Route path="/volunteer/available" element={<AvailableDonations />} />
          <Route path="/volunteer/assignments" element={<MyAssignments />} />
          <Route
            path="/volunteer/donations/:id"
            element={<VolunteerDonationDetails />}
          />
        </Route>
      </Route>
    </Routes>
  );
}
