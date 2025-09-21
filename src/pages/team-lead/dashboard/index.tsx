import Layout from "../../../components/Layout";


const TeamLeadDashboard = () => {


  return (
    <Layout>
      <div className="min-h-screen bg-gray-100 flex flex-col">
      <main className="flex-1 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">My Team Members</h2>
            <p className="text-3xl font-bold text-green-700 mt-2">10</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">Assigned Tasks</h2>
            <p className="text-3xl font-bold text-green-700 mt-2">24</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">Completed Tasks</h2>
            <p className="text-3xl font-bold text-green-700 mt-2">18</p>
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-2xl shadow border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Team Tasks
          </h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="text-left p-3">Task</th>
                <th className="text-left p-3">Assigned To</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Deadline</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3">UI Fixes</td>
                <td className="p-3">Alice</td>
                <td className="p-3 text-blue-600 font-semibold">In Progress</td>
                <td className="p-3">10 Oct 2025</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3">API Integration</td>
                <td className="p-3">Bob</td>
                <td className="p-3 text-green-600 font-semibold">Completed</td>
                <td className="p-3">5 Oct 2025</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3">Testing</td>
                <td className="p-3">Charlie</td>
                <td className="p-3 text-yellow-600 font-semibold">Pending</td>
                <td className="p-3">15 Oct 2025</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
    </Layout>
  );
};

export default TeamLeadDashboard;
