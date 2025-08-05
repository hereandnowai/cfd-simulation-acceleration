
import { SimulationRun, SimulationResult } from './types';

export const BRAND_INFO = {
  organizationShortName: "HERE AND NOW AI",
  organizationLongName: "HERE AND NOW AI - Artificial Intelligence Research Institute",
  website: "https://hereandnowai.com",
  email: "info@hereandnowai.com",
  mobile: "+91 996 296 1000",
  slogan: "designed with passion for innovation",
  colors: {
    primary: "#FFDF00",
    secondary: "#004040",
  },
  logo: {
    title: "https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png",
    favicon: "https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/favicon-logo-with-name.png",
  },
  chatbot: {
    avatar: "https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/caramel.jpeg",
    face: "https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/caramel-face.jpeg",
  },
  socialMedia: {
    blog: "https://hereandnowai.com/blog",
    linkedin: "https://www.linkedin.com/company/hereandnowai/",
    instagram: "https://instagram.com/hereandnow_ai",
    github: "https://github.com/hereandnowai",
    x: "https://x.com/hereandnow_ai",
    youtube: "https://youtube.com/@hereandnow_ai",
  },
};

export const MOCK_SIMULATION_RUNS: SimulationRun[] = [
  { id: 'sim-001', geometryName: 'NACA_0012_airfoil.stl', date: '2024-07-28', status: 'Completed', aiModel: 'PINN-v2.1', timeSaved: '4h 21m', confidence: 96.5 },
  { id: 'sim-002', geometryName: ' Ahmed_body_truck.obj', date: '2024-07-27', status: 'Completed', aiModel: 'PINN-v2.1', timeSaved: '11h 5m', confidence: 92.1 },
  { id: 'sim-003', geometryName: 'pipe_junction_flow.mesh', date: '2024-07-27', status: 'Completed', aiModel: 'CNN-Surrogate-v4', timeSaved: '1h 15m', confidence: 98.2 },
  { id: 'sim-004', geometryName: 'heatsink_model_v3.stl', date: '2024-07-26', status: 'Failed', aiModel: 'PINN-v2.0', timeSaved: 'N/A', confidence: 0 },
  { id: 'sim-005', geometryName: 'turbine_blade_gen7.obj', date: '2024-07-25', status: 'Completed', aiModel: 'PINN-v2.1', timeSaved: '22h 40m', confidence: 94.8 },
];

export const MOCK_RESULT_DATA: SimulationResult = {
  run: MOCK_SIMULATION_RUNS[0],
  boundaryConditions: {
    inletVelocity: 50,
    outletPressure: 0,
    wallTemperature: 300,
    turbulenceModel: 'k-omega',
  },
  aiPrediction: {
    velocityFieldUrl: 'https://picsum.photos/seed/velocity1/800/400',
    pressureMapUrl: 'https://picsum.photos/seed/pressure1/800/400',
    metrics: {
      ssim: 0.981,
      mae: 0.023,
      rmse: 0.045,
    }
  },
  traditionalSolver: {
    velocityFieldUrl: 'https://picsum.photos/seed/velocity2/800/400',
    pressureMapUrl: 'https://picsum.photos/seed/pressure2/800/400',
  }
};
