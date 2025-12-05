#!/usr/bin/env node

/**
 * CrisisSense MCP Server
 * 
 * A Model Context Protocol server that provides crisis prediction data
 * and insights to Kiro AI for enhanced development assistance.
 * 
 * Tools:
 * - get_crisis_logs: Retrieve recent crisis check-in logs
 * - get_prediction: Get AI crisis prediction for current data
 * - get_insights: Get actionable recommendations
 * - get_anomalies: Detect behavioral anomalies
 * 
 * Built for Kiroween 2024 Hackathon
 */

const readline = require('readline');

// Mock data for demonstration (in production, would read from localStorage/DB)
const mockLogs = [
  { id: '1', timestamp: new Date().toISOString(), mood: 6, sleepHours: 7, workHours: 8, anxietyScore: 4, socialActivity: 6, notes: 'Productive day' },
  { id: '2', timestamp: new Date(Date.now() - 86400000).toISOString(), mood: 5, sleepHours: 6, workHours: 9, anxietyScore: 5, socialActivity: 4, notes: 'Busy with deadlines' },
  { id: '3', timestamp: new Date(Date.now() - 172800000).toISOString(), mood: 7, sleepHours: 8, workHours: 7, anxietyScore: 3, socialActivity: 7, notes: 'Good balance' },
];

// Calculate baseline stress (same algorithm as main app)
function calculateBaselineStress(log) {
  const moodStress = (10 - log.mood) * 10;
  const sleepStress = log.sleepHours < 6 ? (6 - log.sleepHours) * 15 : 0;
  const workStress = log.workHours > 8 ? (log.workHours - 8) * 10 : 0;
  const anxietyStress = log.anxietyScore * 10;
  const socialStress = (10 - log.socialActivity) * 5;
  
  return Math.min(100, Math.max(0,
    moodStress * 0.25 +
    sleepStress * 0.20 +
    workStress * 0.15 +
    anxietyStress * 0.30 +
    socialStress * 0.10
  ));
}

// Predict crisis risk
function predictCrisis(logs) {
  if (logs.length === 0) {
    return {
      crisisRisk: 0,
      severity: 'low',
      confidence: 0,
      explanation: 'No data available for prediction'
    };
  }
  
  const latestLog = logs[0];
  const baselineStress = calculateBaselineStress(latestLog);
  
  // Trend detection
  let trendModifier = 0;
  if (logs.length >= 3) {
    const recentAvg = logs.slice(0, 3).reduce((sum, l) => sum + calculateBaselineStress(l), 0) / 3;
    const olderAvg = logs.slice(-3).reduce((sum, l) => sum + calculateBaselineStress(l), 0) / 3;
    trendModifier = recentAvg > olderAvg ? 10 : -5;
  }
  
  const crisisRisk = Math.min(100, Math.max(0, baselineStress + trendModifier));
  const severity = crisisRisk >= 70 ? 'high' : crisisRisk >= 30 ? 'medium' : 'low';
  const confidence = Math.min(95, 50 + logs.length * 5);
  
  return {
    crisisRisk: Math.round(crisisRisk),
    severity,
    confidence,
    explanation: generateExplanation(latestLog, severity)
  };
}

function generateExplanation(log, severity) {
  const factors = [];
  if (log.mood < 5) factors.push('low mood');
  if (log.sleepHours < 6) factors.push('insufficient sleep');
  if (log.workHours > 9) factors.push('overwork');
  if (log.anxietyScore > 6) factors.push('elevated anxiety');
  if (log.socialActivity < 4) factors.push('social isolation');
  
  if (factors.length === 0) {
    return 'Your wellbeing indicators are within healthy ranges. Keep maintaining your current routine.';
  }
  
  return `Key factors affecting your wellbeing: ${factors.join(', ')}. Consider addressing these areas for improved mental health.`;
}

function getInsights(logs) {
  const prediction = predictCrisis(logs);
  const insights = [];
  
  if (logs.length > 0) {
    const latestLog = logs[0];
    
    if (latestLog.sleepHours < 7) {
      insights.push({
        type: 'sleep',
        priority: 'high',
        message: 'Aim for 7-8 hours of sleep tonight',
        impact: 'Sleep deprivation increases stress by 20-30%'
      });
    }
    
    if (latestLog.workHours > 8) {
      insights.push({
        type: 'work',
        priority: 'medium',
        message: 'Consider setting boundaries on work hours',
        impact: 'Overwork is a leading cause of burnout'
      });
    }
    
    if (latestLog.socialActivity < 5) {
      insights.push({
        type: 'social',
        priority: 'medium',
        message: 'Schedule time with friends or family this week',
        impact: 'Social connection reduces stress hormones'
      });
    }
    
    if (latestLog.anxietyScore > 6) {
      insights.push({
        type: 'anxiety',
        priority: 'high',
        message: 'Try a 5-minute breathing exercise',
        impact: 'Deep breathing activates the parasympathetic nervous system'
      });
    }
  }
  
  return {
    prediction,
    insights,
    generatedAt: new Date().toISOString()
  };
}

function detectAnomalies(logs) {
  const anomalies = [];
  
  if (logs.length < 2) return anomalies;
  
  const latest = logs[0];
  const previous = logs[1];
  
  // Sudden mood drop
  if (previous.mood - latest.mood >= 3) {
    anomalies.push({
      type: 'mood_drop',
      severity: 'warning',
      description: `Mood dropped from ${previous.mood} to ${latest.mood}`,
      recommendation: 'Check in with yourself about what changed'
    });
  }
  
  // Sleep disruption
  if (Math.abs(latest.sleepHours - previous.sleepHours) >= 3) {
    anomalies.push({
      type: 'sleep_disruption',
      severity: 'warning',
      description: 'Significant change in sleep pattern detected',
      recommendation: 'Maintain consistent sleep schedule'
    });
  }
  
  // Work spike
  if (latest.workHours - previous.workHours >= 4) {
    anomalies.push({
      type: 'work_spike',
      severity: 'caution',
      description: `Work hours increased by ${latest.workHours - previous.workHours} hours`,
      recommendation: 'Ensure adequate rest and breaks'
    });
  }
  
  return anomalies;
}

// MCP Protocol Handler
const tools = {
  get_crisis_logs: {
    description: 'Retrieve recent crisis check-in logs from CrisisSense',
    inputSchema: {
      type: 'object',
      properties: {
        limit: {
          type: 'number',
          description: 'Maximum number of logs to return (default: 7)'
        }
      }
    },
    handler: (args) => {
      const limit = args.limit || 7;
      return {
        logs: mockLogs.slice(0, limit),
        total: mockLogs.length,
        message: `Retrieved ${Math.min(limit, mockLogs.length)} crisis logs`
      };
    }
  },
  
  get_prediction: {
    description: 'Get AI crisis prediction based on current data',
    inputSchema: {
      type: 'object',
      properties: {}
    },
    handler: () => {
      return predictCrisis(mockLogs);
    }
  },
  
  get_insights: {
    description: 'Get actionable wellness recommendations',
    inputSchema: {
      type: 'object',
      properties: {}
    },
    handler: () => {
      return getInsights(mockLogs);
    }
  },
  
  get_anomalies: {
    description: 'Detect behavioral anomalies in recent data',
    inputSchema: {
      type: 'object',
      properties: {}
    },
    handler: () => {
      return {
        anomalies: detectAnomalies(mockLogs),
        analyzedLogs: mockLogs.length,
        message: 'Anomaly detection complete'
      };
    }
  }
};

// JSON-RPC message handler
function handleMessage(message) {
  try {
    const request = JSON.parse(message);
    
    if (request.method === 'initialize') {
      return {
        jsonrpc: '2.0',
        id: request.id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: {
            tools: {}
          },
          serverInfo: {
            name: 'crisis-sense-mcp',
            version: '1.0.0'
          }
        }
      };
    }
    
    if (request.method === 'tools/list') {
      return {
        jsonrpc: '2.0',
        id: request.id,
        result: {
          tools: Object.entries(tools).map(([name, tool]) => ({
            name,
            description: tool.description,
            inputSchema: tool.inputSchema
          }))
        }
      };
    }
    
    if (request.method === 'tools/call') {
      const toolName = request.params.name;
      const toolArgs = request.params.arguments || {};
      
      if (tools[toolName]) {
        const result = tools[toolName].handler(toolArgs);
        return {
          jsonrpc: '2.0',
          id: request.id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(result, null, 2)
              }
            ]
          }
        };
      }
      
      return {
        jsonrpc: '2.0',
        id: request.id,
        error: {
          code: -32601,
          message: `Unknown tool: ${toolName}`
        }
      };
    }
    
    return {
      jsonrpc: '2.0',
      id: request.id,
      error: {
        code: -32601,
        message: `Unknown method: ${request.method}`
      }
    };
  } catch (error) {
    return {
      jsonrpc: '2.0',
      id: null,
      error: {
        code: -32700,
        message: 'Parse error'
      }
    };
  }
}

// Start server
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

rl.on('line', (line) => {
  const response = handleMessage(line);
  console.log(JSON.stringify(response));
});

// Log startup (to stderr so it doesn't interfere with protocol)
console.error('CrisisSense MCP Server started');
console.error('Available tools: get_crisis_logs, get_prediction, get_insights, get_anomalies');
