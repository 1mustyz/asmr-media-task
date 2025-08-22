import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../contexts/AuthContext";
import { clientAPI } from "../utils/api";
import Header from "../components/Header";

const ClientDashboard = () => {
  const { user } = useAuth();
  const {
    data: clientInfo,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["clientInfo"],
    queryFn: clientAPI.getInfo,
  });

  const handleDownload = async () => {
    try {
      const blob = await clientAPI.downloadReport();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = `report_${user.name.replace(" ", "_")}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Draft":
        return "text-gray-600";
      case "In Review":
        return "text-black";
      case "Approved":
        return "text-black font-bold";
      case "Rejected":
        return "text-gray-800";
      default:
        return "text-black";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header title="Client Portal" />
        <div className="flex items-center justify-center h-64">
          <div className="text-black">Loading...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white">
        <Header title="Client Portal" />
        <div className="flex items-center justify-center h-64">
          <div className="text-black">Error loading client information</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header title="Client Portal" />

      <main className="p-8">
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold text-black mb-6">Dashboard</h2>

          <div className="space-y-6">
            <div className="border border-black p-6">
              <h3 className="text-lg font-medium text-black mb-4">
                Client Information
              </h3>
              <div className="space-y-2">
                <p className="text-black">
                  <span className="font-medium">Name:</span> {clientInfo?.name}
                </p>
                <p className="text-black">
                  <span className="font-medium">Project Status:</span>{" "}
                  <span className={getStatusColor(clientInfo?.project_status)}>
                    {clientInfo?.project_status}
                  </span>
                </p>
              </div>
            </div>

            <div className="border border-black p-6">
              <h3 className="text-lg font-medium text-black mb-4">Downloads</h3>
              <button
                onClick={handleDownload}
                className="px-6 py-2 bg-black text-white hover:bg-gray-800 transition-colors"
              >
                Download PDF Report
              </button>
            </div>

            <div className="border border-black p-6">
              <h3 className="text-lg font-medium text-black mb-4">
                Quick Actions
              </h3>
              <div className="space-y-2 text-sm text-black">
                <p>• View your project status above</p>
                <p>• Download your latest report</p>
                <p>• Contact support if you have questions</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ClientDashboard;
