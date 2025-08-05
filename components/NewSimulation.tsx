
import React, { useState, useCallback } from 'react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import Select from './ui/Select';
import FileUpload from './FileUpload';
import { BoundaryConditions } from '../types';
import { getBoundaryConditionSuggestions } from '../services/geminiService';
import { ArrowLeft, BrainCircuit, Bot, Sparkles, Wand2 } from 'lucide-react';

interface NewSimulationProps {
  onRunSimulation: () => void;
  onBack: () => void;
}

const NewSimulation: React.FC<NewSimulationProps> = ({ onRunSimulation, onBack }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const [boundaryConditions, setBoundaryConditions] = useState<BoundaryConditions>({
    inletVelocity: 0,
    outletPressure: 0,
    wallTemperature: 293,
    turbulenceModel: 'k-epsilon',
  });

  const handleFileChange = (selectedFile: File | null) => {
    setFile(selectedFile);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setBoundaryConditions(prev => ({ ...prev, [name]: name === 'turbulenceModel' ? value : Number(value) }));
  };

  const handleAutoSuggest = useCallback(async () => {
    if (!file) {
      alert("Please upload a geometry file first.");
      return;
    }
    setIsLoadingSuggestions(true);
    try {
      const suggestions = await getBoundaryConditionSuggestions(file.name);
      setBoundaryConditions(suggestions);
    } catch (error) {
      console.error("Failed to get suggestions:", error);
      alert("Could not fetch AI suggestions. Please try again.");
    } finally {
      setIsLoadingSuggestions(false);
    }
  }, [file]);
  
  const canRun = file !== null;

  return (
    <div>
      <Button variant="outline" onClick={onBack} className="mb-8">
        <ArrowLeft size={18} /> Back to Dashboard
      </Button>
      <h1 className="text-3xl font-bold text-white mb-2">Create New Simulation</h1>
      <p className="text-gray-400 mb-8">Upload your geometry and let our AI do the heavy lifting.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <h2 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
              <BrainCircuit size={24} /> Simulation Settings
            </h2>
            <div className="space-y-6">
              <FileUpload onFileChange={handleFileChange} />
              <div>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-white">Boundary Conditions</h3>
                    <Button variant="secondary" onClick={handleAutoSuggest} isLoading={isLoadingSuggestions} disabled={!file || isLoadingSuggestions}>
                        <Bot size={18} /> Auto-suggest with AI
                    </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Inlet Velocity (m/s)" id="inletVelocity" name="inletVelocity" type="number" value={boundaryConditions.inletVelocity} onChange={handleInputChange} />
                  <Input label="Outlet Pressure (Pa)" id="outletPressure" name="outletPressure" type="number" value={boundaryConditions.outletPressure} onChange={handleInputChange} />
                  <Input label="Wall Temperature (K)" id="wallTemperature" name="wallTemperature" type="number" value={boundaryConditions.wallTemperature} onChange={handleInputChange} />
                  <Select label="Turbulence Model" id="turbulenceModel" name="turbulenceModel" value={boundaryConditions.turbulenceModel} onChange={handleInputChange}>
                    <option value="k-epsilon">k-epsilon</option>
                    <option value="k-omega">k-omega</option>
                    <option value="Spalart-Allmaras">Spalart-Allmaras</option>
                  </Select>
                </div>
              </div>
               <div>
                <h3 className="text-lg font-semibold text-white mb-4">AI Model Configuration</h3>
                 <div className="space-y-4">
                    <Select label="Surrogate Model" id="surrogateModel">
                      <option>PINN-v2.1 (Recommended)</option>
                      <option>CNN-Surrogate-v4</option>
                      <option>U-Net-Flow-v1.2</option>
                    </Select>
                    <div className="flex items-center justify-between bg-secondary-dark/50 p-3 rounded-md">
                        <label htmlFor="param-opt" className="flex items-center gap-2 text-gray-300">
                          <Sparkles className="text-primary"/>
                          Auto-Parameter Optimization
                        </label>
                        <input type="checkbox" id="param-opt" className="toggle-checkbox" />
                    </div>
                 </div>
              </div>
            </div>
          </Card>
        </div>
        
        <div className="lg:col-span-1">
          <Card className="sticky top-8">
            <h2 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                <Wand2 size={24} />
                Run Simulation
            </h2>
            <div className="space-y-4 text-sm text-gray-300">
                <div className="flex justify-between">
                    <span>Est. AI Simulation Time:</span>
                    <span className="font-semibold text-white">~3 minutes</span>
                </div>
                <div className="flex justify-between">
                    <span>Est. Traditional Solver Time:</span>
                    <span className="font-semibold text-white">~5 hours</span>
                </div>
                 <div className="flex justify-between text-lg text-green-400 font-bold border-t border-secondary pt-4 mt-4">
                    <span>Time Saved:</span>
                    <span>~99%</span>
                </div>
            </div>
            <div className="mt-6">
                <Button className="w-full" onClick={onRunSimulation} disabled={!canRun}>
                    Run AI Simulation
                </Button>
                {!canRun && <p className="text-xs text-center mt-2 text-yellow-400">Please upload a file to run the simulation.</p>}
            </div>
            <div className="mt-4 text-xs text-gray-500 text-center">
                Powered by GPU-accelerated Physics-Informed Neural Networks.
            </div>
          </Card>
        </div>
      </div>
      <style>{`
        .toggle-checkbox {
          appearance: none;
          width: 40px;
          height: 20px;
          background-color: #004040;
          border-radius: 10px;
          position: relative;
          cursor: pointer;
          transition: background-color 0.2s;
        }
        .toggle-checkbox:checked {
          background-color: #FFDF00;
        }
        .toggle-checkbox::before {
          content: '';
          position: absolute;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: white;
          top: 2px;
          left: 2px;
          transition: transform 0.2s;
        }
        .toggle-checkbox:checked::before {
          transform: translateX(20px);
          background-color: #004040;
        }
      `}</style>
    </div>
  );
};

export default NewSimulation;
