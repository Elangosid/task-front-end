
import Layout from "../../../components/Layout";

const SuperAdminDashboard = () => {

  return (
    <Layout>
      <div className="min-h-screen bg-gray-100 flex flex-col">
    
      <main className="flex-1 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">Total Users</h2>
            <p className="text-3xl font-bold text-indigo-700 mt-2">120</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">Projects</h2>
            <p className="text-3xl font-bold text-indigo-700 mt-2">45</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">Teams</h2>
            <p className="text-3xl font-bold text-indigo-700 mt-2">18</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">Active Admins</h2>
            <p className="text-3xl font-bold text-indigo-700 mt-2">6</p>
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-2xl shadow border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Recent Users
          </h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Email</th>
                <th className="text-left p-3">Role</th>
                <th className="text-left p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3">John Doe</td>
                <td className="p-3">john@example.com</td>
                <td className="p-3">Project Manager</td>
                <td className="p-3 text-green-600 font-semibold">Active</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3">Jane Smith</td>
                <td className="p-3">jane@example.com</td>
                <td className="p-3">Team Lead</td>
                <td className="p-3 text-yellow-600 font-semibold">Pending</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3">Michael Lee</td>
                <td className="p-3">michael@example.com</td>
                <td className="p-3">Client</td>
                <td className="p-3 text-blue-600 font-semibold">Active</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
    </Layout>
  );
};

export default SuperAdminDashboard;
