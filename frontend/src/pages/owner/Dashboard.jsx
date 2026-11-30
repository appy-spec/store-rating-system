import { useEffect, useState } from "react";

import DashboardLayout from "../../layouts/DashboardLayout";
import { ownerLinks } from "../../utils/sidebarLinks";
import Card from "../../components/common/Card";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import RatingOverview from "../../components/owner/RatingOverview";
import { getDashboard } from "../../services/owner.service";

function Dashboard() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getDashboard();
      setData(response.data.data || []);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!data || data.length === 0) {
    return (
      <DashboardLayout links={ownerLinks}>
        <EmptyState message="No stores found" />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout links={ownerLinks}>
      <h1 className="text-3xl font-bold mb-8">Owner Dashboard</h1>

      <div className="max-h-[calc(100vh-180px)] overflow-y-auto pr-3 space-y-6">
        {data.map((store) => (
          <div
            key={store.id}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            <Card>
              <h2 className="text-xl font-bold mb-4">
                Store Information
              </h2>

              <p>
                <strong>Name:</strong> {store.name}
              </p>

              <p className="mt-3">
                <strong>Email:</strong> {store.email}
              </p>

              <p className="mt-3">
                <strong>Address:</strong> {store.address}
              </p>
            </Card>

            <RatingOverview
              averageRating={store.averageRating}
              storeName={store.name}
            />
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
