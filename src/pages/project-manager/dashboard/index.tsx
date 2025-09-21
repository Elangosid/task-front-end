import Layout from "../../../components/Layout";


const ProjectManagerDashboard = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-gray-100 flex flex-col">
      <main className="flex-1 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">
              Total Projects
            </h2>
            <p className="text-3xl font-bold text-purple-700 mt-2">12</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">
              Active Teams
            </h2>
            <p className="text-3xl font-bold text-purple-700 mt-2">5</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-700">
              Pending Tasks
            </h2>
            <p className="text-3xl font-bold text-purple-700 mt-2">34</p>
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-2xl shadow border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Recent Projects
          </h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="text-left p-3">Project</th>
                <th className="text-left p-3">Team</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Deadline</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3">Website Redesign</td>
                <td className="p-3">Team Alpha</td>
                <td className="p-3 text-green-600 font-semibold">Active</td>
                <td className="p-3">12 Oct 2025</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-3">Mobile App</td>
                <td className="p-3">Team Beta</td>
                <td className="p-3 text-yellow-600 font-semibold">Pending</td>
                <td className="p-3">20 Nov 2025</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-3">API Development</td>
                <td className="p-3">Team Gamma</td>
                <td className="p-3 text-blue-600 font-semibold">In Progress</td>
                <td className="p-3">5 Dec 2025</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
    </Layout>
  );
};

export default ProjectManagerDashboard;
