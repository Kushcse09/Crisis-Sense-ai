const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export interface PredictionData {
  mood: number;
  sleep: number;
  workHours: number;
  anxiety: number;
  socialActivity: number;
  reflection?: string;
}

export interface PredictionResult {
  moodScore: number;
  stressLevel: number;
  burnoutRisk: number;
  severity: string;
  forecast: unknown[];
  tips: string[];
}

export interface CheckInData {
  mood: number;
  sleep: number;
  work: number;
  anxiety: number;
  social: number;
  notes?: string;
}

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  async predict(data: PredictionData): Promise<PredictionResult> {
    const response = await fetch(`${this.baseUrl}/api/predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to get prediction');
    }

    const result = await response.json();
    return result.data;
  }

  async saveCheckIn(data: CheckInData) {
    const response = await fetch(`${this.baseUrl}/api/checkin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to save check-in');
    }

    return response.json();
  }

  async getCheckIns() {
    const response = await fetch(`${this.baseUrl}/api/checkin`);

    if (!response.ok) {
      throw new Error('Failed to fetch check-ins');
    }

    const result = await response.json();
    return result.data;
  }
}

export const apiService = new ApiService();
