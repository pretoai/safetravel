import { QueryClient } from "@tanstack/react-query";
import axios from 'axios';

// Configure axios defaults
axios.defaults.baseURL = 'http://localhost:8000';
axios.defaults.headers.common['Content-Type'] = 'application/json';

// Create a client
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

// Mock API utility for use until a real backend is integrated
export async function apiRequest(
  method: string,
  endpoint: string,
  data?: any
): Promise<Response> {
  // For demo purposes, simulate API responses
  console.log(`Mock API request: ${method} ${endpoint}`);
  
  // Mock success response
  const mockResponse = new Response(
    JSON.stringify(getMockData(endpoint)),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return mockResponse;
}

// Generate mock data based on endpoint
function getMockData(endpoint: string): any {
  // Safety alerts mock data
  if (endpoint.includes('/api/safety-alerts')) {
    return [
      {
        id: 1,
        title: "Flash Flooding Warning",
        content: "Heavy rainfall expected in downtown areas. Avoid low-lying streets and underground passages.",
        severity: "high",
        alertType: "weather",
        source: "National Weather Service",
        isActive: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
        updatedAt: new Date().toISOString()
      },
      {
        id: 2,
        title: "Protest March on Main Street",
        content: "Peaceful demonstration scheduled from 2-4 PM. Expect road closures and increased pedestrian traffic.",
        severity: "medium",
        alertType: "civil_unrest",
        source: "City Police Department",
        isActive: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
        updatedAt: new Date().toISOString()
      },
      {
        id: 3,
        title: "Subway Service Disruption",
        content: "Red Line experiencing delays due to signal problems. Allow extra travel time.",
        severity: "low",
        alertType: "transportation",
        source: "Metro Transit Authority",
        isActive: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(), // 4 hours ago
        updatedAt: new Date().toISOString()
      }
    ];
  }
  
  // Alert history
  if (endpoint.includes('/api/alert-history/unviewed')) {
    return {
      count: 2,
      alerts: [
        {
          id: 1,
          userId: 1,
          alertId: 1,
          viewed: false,
          sentVia: ["app"],
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          userId: 1,
          alertId: 2,
          viewed: false,
          sentVia: ["app"],
          createdAt: new Date().toISOString()
        }
      ]
    };
  }
  
  // Default empty response
  return [];
}
