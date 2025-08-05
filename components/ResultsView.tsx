import React, { useState } from 'react';
import { SimulationResult } from '../types';
import Card from './ui/Card';
import Button from './ui/Button';
import { ArrowLeft, BarChart2, CheckCircle, Clock, Cpu, GitCompareArrows, Percent } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';

interface ResultsViewProps {
  result: SimulationResult;
  onBack: () => void;
}

type Tab = 'visualization' | 'validation';

const MetricCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-secondary p-4 rounded-lg flex items-center space-x-4">
        <div className="text-primary">{icon}</div>
        <div>
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-lg font-bold text-white">{value}</p>
        </div>
    </div>
);


const ResultsView: React.FC<ResultsViewProps> = ({ result, onBack }) => {
  const [activeTab, setActiveTab] = useState<Tab>('visualization');

  const confidenceData = [{ name: 'confidence', value: result.run.confidence, fill: '#FFDF00' }];
  
  const validationMetrics = [
      { name: 'SSIM', value: result.aiPrediction.metrics.ssim, maxValue: 1 },
      { name: 'MAE', value: result.aiPrediction.metrics.mae, maxValue: 0.1 },
      { name: 'RMSE', value: result.aiPrediction.metrics.rmse, maxValue: 0.1 },
  ];

  return (
    <div>
      <Button variant="outline" onClick={onBack} className="mb-8">
        <ArrowLeft size={18} /> Back to Dashboard
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold text-white">{result.run.geometryName}</h1>
            <p className="text-gray-400 mb-6">Simulation completed on {result.run.date}</p>
            
            <div className="mb-6">
                <div className="border-b border-secondary">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        <button onClick={() => setActiveTab('visualization')} className={`${activeTab === 'visualization' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>
                            AI Visualization
                        </button>
                        <button onClick={() => setActiveTab('validation')} className={`${activeTab === 'validation' ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>
                            Validation & Comparison
                        </button>
                    </nav>
                </div>
            </div>

            {activeTab === 'visualization' && (
                <Card>
                    <h2 className="text-xl font-semibold text-primary mb-4">AI Predicted Flow Fields</h2>
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-white mb-2">Velocity Field</h3>
                            <img src={result.aiPrediction.velocityFieldUrl} alt="AI Predicted Velocity Field" className="rounded-lg w-full object-cover"/>
                        </div>
                        <div>
                            <h3 className="font-semibold text-white mb-2">Pressure Map</h3>
                            <img src={result.aiPrediction.pressureMapUrl} alt="AI Predicted Pressure Map" className="rounded-lg w-full object-cover"/>
                        </div>
                    </div>
                </Card>
            )}

            {activeTab === 'validation' && (
                <Card>
                    <h2 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2"><GitCompareArrows /> AI vs Traditional Solver</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold text-white mb-2">AI Velocity Field</h3>
                            <img src={result.aiPrediction.velocityFieldUrl} alt="AI Predicted Velocity Field" className="rounded-lg w-full object-cover"/>
                        </div>
                         <div>
                            <h3 className="font-semibold text-white mb-2">Traditional Solver Velocity Field</h3>
                            <img src={result.traditionalSolver?.velocityFieldUrl} alt="Traditional Solver Velocity Field" className="rounded-lg w-full object-cover"/>
                        </div>
                         <div>
                            <h3 className="font-semibold text-white mb-2">AI Pressure Map</h3>
                            <img src={result.aiPrediction.pressureMapUrl} alt="AI Predicted Pressure Map" className="rounded-lg w-full object-cover"/>
                        </div>
                         <div>
                            <h3 className="font-semibold text-white mb-2">Traditional Solver Pressure Map</h3>
                            <img src={result.traditionalSolver?.pressureMapUrl} alt="Traditional Solver Pressure Map" className="rounded-lg w-full object-cover"/>
                        </div>
                     </div>
                     <div className="mt-8">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><BarChart2 /> Accuracy Metrics</h3>
                        <ResponsiveContainer width="100%" height={250}>
                             <BarChart data={validationMetrics} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                                <XAxis type="number" hide />
                                <YAxis type="category" dataKey="name" stroke="#9ca3af" width={60} />
                                <Tooltip cursor={{fill: '#004040'}} contentStyle={{backgroundColor: '#002a2a', border: '1px solid #004040'}}/>
                                <Legend />
                                <Bar dataKey="value" fill="#FFDF00" barSize={30} />
                            </BarChart>
                        </ResponsiveContainer>
                     </div>
                </Card>
            )}

        </div>
        <div className="lg:col-span-1 space-y-8">
            <Card>
                <h2 className="text-xl font-semibold text-primary mb-4">Summary</h2>
                <div className="space-y-4">
                    <MetricCard title="AI Model Used" value={result.run.aiModel} icon={<Cpu size={24}/>} />
                    <MetricCard title="Time Saved" value={result.run.timeSaved} icon={<Clock size={24}/>} />
                    <MetricCard title="Status" value={result.run.status} icon={<CheckCircle size={24}/>} />
                </div>
            </Card>
            <Card>
                 <h2 className="text-xl font-semibold text-primary mb-4">AI Model Confidence</h2>
                 <div className="w-full h-48">
                    <ResponsiveContainer>
                        <RadialBarChart 
                            innerRadius="70%" 
                            outerRadius="100%" 
                            data={confidenceData} 
                            startAngle={180} 
                            endAngle={0}
                        >
                            <RadialBar
                                background
                                clockwise
                                dataKey='value'
                            />
                             <text x="50%" y="60%" textAnchor="middle" dominantBaseline="middle" className="fill-white text-4xl font-bold">
                                {`${result.run.confidence}%`}
                            </text>
                             <text x="50%" y="75%" textAnchor="middle" dominantBaseline="middle" className="fill-gray-400 text-sm">
                                Confidence
                            </text>
                        </RadialBarChart>
                    </ResponsiveContainer>
                 </div>
            </Card>
            <Card>
                <h2 className="text-xl font-semibold text-primary mb-4">Download Results</h2>
                 <div className="flex flex-col space-y-3">
                    <Button variant="secondary">Download Raw Data (CSV)</Button>
                    <Button variant="secondary">Download Visualization (VTK)</Button>
                    <Button variant="secondary">Download Report (PNG)</Button>
                </div>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default ResultsView;
