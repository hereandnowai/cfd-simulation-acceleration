
import React from 'react';
import { MOCK_SIMULATION_RUNS } from '../constants';
import { SimulationRun } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import { FileText, Eye, Zap, Clock, CheckCircle, XCircle, Loader } from 'lucide-react';

interface DashboardProps {
  onViewResults: (id: string) => void;
  onNewSimulation: () => void;
}

const StatusIcon: React.FC<{ status: SimulationRun['status'] }> = ({ status }) => {
  switch (status) {
    case 'Completed':
      return <CheckCircle className="text-green-500" size={20} />;
    case 'Failed':
      return <XCircle className="text-red-500" size={20} />;
    case 'In Progress':
      return <Loader className="text-blue-500 animate-spin" size={20} />;
    default:
      return null;
  }
};

const Dashboard: React.FC<DashboardProps> = ({ onViewResults, onNewSimulation }) => {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Simulation Dashboard</h1>
        <Button onClick={onNewSimulation}>
          <Zap size={18} />
          New AI Simulation
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-secondary">
            <thead className="bg-secondary-dark">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Geometry File</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Date</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Time Saved</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Confidence</th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-secondary-dark divide-y divide-secondary">
              {MOCK_SIMULATION_RUNS.map((run) => (
                <tr key={run.id} className="hover:bg-secondary transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white flex items-center">
                    <FileText size={16} className="mr-2 text-primary" />
                    {run.geometryName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{run.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    <div className="flex items-center gap-2">
                      <StatusIcon status={run.status} />
                      {run.status}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    <div className="flex items-center gap-2 text-green-400">
                      <Clock size={16}/>
                      {run.timeSaved}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    <div className="w-full bg-gray-700 rounded-full h-2.5">
                      <div className="bg-primary h-2.5 rounded-full" style={{ width: `${run.confidence}%` }}></div>
                    </div>
                    <span className="text-xs font-semibold ml-2">{run.confidence}%</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <Button variant="outline" size="sm" onClick={() => onViewResults(run.id)} disabled={run.status !== 'Completed'}>
                       <Eye size={16} /> View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;
