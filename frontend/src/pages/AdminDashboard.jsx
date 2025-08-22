import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { adminAPI } from "../utils/api";
import Header from "../components/Header";

const AdminDashboard = () => {
  const queryClient = useQueryClient();
  const [selectedClient, setSelectedClient] = useState("");
  const [newStatus, setNewStatus] = useState("");

  const { data: clients, isLoading } = useQuery({
    queryKey: ["clients"],
    queryFn: adminAPI.getClients,
  });

  const updateStatusMutation = useMutation({
    mutationFn: adminAPI.updateStatus,
    onSuccess: () => {
      queryClient.invalidateQueries(["clients"]);
      setSelectedClient("");
      setNewStatus("");
    },
  });

  const handleUpdateStatus = (e) => {
    e.preventDefault();
    if (!selectedClient || !newStatus) return;

    updateStatusMutation.mutate({
      client_id: parseInt(selectedClient),
      new_status: newStatus,
    });
  };

  const statusOptions = ["Draft", "In Review", "Approved", "Rejected"];

  const getStatusCount = (status) => {
    return (
      clients?.filter((client) => client.project_status === status).length || 0
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <Header title="Admin Panel" />
        <div className="flex items-center justify-center h-64">
          <div className="text-black">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header title="Admin Panel" />

      <main className="p-8">
        <div className="max-w-6xl">
          <h2 className="text-xl font-bold text-black mb-6">
            Client Management
          </h2>

          {/* Status Overview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {statusOptions.map((status) => (
              <div key={status} className="border border-black p-4 text-center">
                <div className="text-2xl font-bold text-black">
                  {getStatusCount(status)}
                </div>
                <div className="text-sm text-black">{status}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* All Clients */}
            <div className="border border-black p-6">
              <h3 className="text-lg font-medium text-black mb-4">
                All Clients
              </h3>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {clients?.map((client) => (
                  <div key={client.id} className="border border-gray-300 p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-black">
                          {client.name}
                        </div>
                        <div className="text-sm text-black">
                          ID: {client.id}
                        </div>
                      </div>
                      <div className="text-sm text-black">
                        <span className="font-medium">
                          {client.project_status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Update Status Form */}
            <div className="border border-black p-6">
              <h3 className="text-lg font-medium text-black mb-4">
                Update Status
              </h3>
              <form onSubmit={handleUpdateStatus} className="space-y-4">
                <div>
                  <label className="block text-black text-sm font-medium mb-2">
                    Select Client
                  </label>
                  <select
                    value={selectedClient}
                    onChange={(e) => setSelectedClient(e.target.value)}
                    className="w-full px-3 py-2 border border-black focus:outline-none focus:border-gray-500"
                  >
                    <option value="">Choose a client...</option>
                    {clients?.map((client) => (
                      <option key={client.id} value={client.id}>
                        {client.name} (Current: {client.project_status})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-black text-sm font-medium mb-2">
                    New Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="w-full px-3 py-2 border border-black focus:outline-none focus:border-gray-500"
                  >
                    <option value="">Choose status...</option>
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={
                    !selectedClient ||
                    !newStatus ||
                    updateStatusMutation.isPending
                  }
                  className="w-full bg-black text-white py-2 px-4 hover:bg-gray-800 disabled:bg-gray-400 transition-colors"
                >
                  {updateStatusMutation.isPending
                    ? "Updating..."
                    : "Update Status"}
                </button>
              </form>

              {updateStatusMutation.isSuccess && (
                <div className="mt-4 p-2 border border-black bg-gray-100 text-black text-sm">
                  Status updated successfully!
                </div>
              )}

              {updateStatusMutation.isError && (
                <div className="mt-4 p-2 border border-black bg-gray-100 text-black text-sm">
                  Error updating status. Please try again.
                </div>
              )}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-8 border border-black p-6">
            <h3 className="text-lg font-medium text-black mb-4">
              System Statistics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">Total Clients:</span>{" "}
                {clients?.length || 0}
              </div>
              <div>
                <span className="font-medium">Pending Review:</span>{" "}
                {getStatusCount("In Review")}
              </div>
              <div>
                <span className="font-medium">Completed:</span>{" "}
                {getStatusCount("Approved")}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
