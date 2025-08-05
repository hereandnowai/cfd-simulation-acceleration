
export interface SimulationRun {
  id: string;
  geometryName: string;
  date: string;
  status: 'Completed' | 'Failed' | 'In Progress';
  aiModel: string;
  timeSaved: string;
  confidence: number; // Percentage
}

export interface BoundaryConditions {
  inletVelocity: number;
  outletPressure: number;
  wallTemperature: number;
  turbulenceModel: 'k-epsilon' | 'k-omega' | 'Spalart-Allmaras';
}

export interface SimulationResult {
  run: SimulationRun;
  boundaryConditions: BoundaryConditions;
  aiPrediction: {
    velocityFieldUrl: string;
    pressureMapUrl: string;
    metrics: {
      ssim: number;
      mae: number;
      rmse: number;
    };
  };
  traditionalSolver?: {
    velocityFieldUrl: string;
    pressureMapUrl: string;
  };
}

export enum View {
  DASHBOARD,
  NEW_SIMULATION,
  RESULTS,
}
