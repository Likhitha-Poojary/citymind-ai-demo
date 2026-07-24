import { 
  TrendingUp, Trash2, ShieldAlert, Wind, 
  Leaf, Award, Recycle, Sparkles, Droplet, Zap,
  Flame, UserPlus, AlertTriangle, AlertCircle,
  User, Shield, KeyRound, Lightbulb, Activity
} from 'lucide-react';

// ==========================================
// 1. Roles Metadata (LoginPage)
// ==========================================
export const rolesData = [
  {
    id: 'citizen' as const,
    title: 'Citizen Access',
    description: 'Report localized complaints, check air quality levels, view public utility maps, and request neighborhood assistance.',
    icon: User,
    color: 'from-[#3b82f6] to-[#06b6d4]',
    shadow: 'shadow-blue-500/10',
    badge: 'Public Portal',
  },
  {
    id: 'official' as const,
    title: 'Municipal Officer',
    description: 'Monitor live queues, dispatch emergency services, evaluate AI-flagged maintenance issues, and authorize workflow budgets.',
    icon: Shield,
    color: 'from-[#06b6d4] to-[#a855f7]',
    shadow: 'shadow-cyan-500/10',
    badge: 'Internal SaaS',
  },
  {
    id: 'admin' as const,
    title: 'Administrator',
    description: 'Access complete system logs, configure neural network detection thresholds, deploy municipal drones, and scale data nodes.',
    icon: KeyRound,
    color: 'from-[#a855f7] to-[#ec4899]',
    shadow: 'shadow-purple-500/10',
    badge: 'Core Console',
  },
];

// ==========================================
// 2. Control Overview Analytics Data
// ==========================================
export const complaintTrendData = [
  { day: 'Mon', 'Sanitation': 42, 'Roads': 28, 'Water': 15 },
  { day: 'Tue', 'Sanitation': 38, 'Roads': 35, 'Water': 19 },
  { day: 'Wed', 'Sanitation': 45, 'Roads': 40, 'Water': 22 },
  { day: 'Thu', 'Sanitation': 50, 'Roads': 30, 'Water': 28 },
  { day: 'Fri', 'Sanitation': 62, 'Roads': 48, 'Water': 32 },
  { day: 'Sat', 'Sanitation': 58, 'Roads': 55, 'Water': 25 },
  { day: 'Sun', 'Sanitation': 40, 'Roads': 32, 'Water': 18 },
];

export const departmentData = [
  { name: 'Sanitation', active: 94, resolved: 310 },
  { name: 'Roads', active: 78, resolved: 180 },
  { name: 'Electricity', active: 42, resolved: 220 },
  { name: 'Water Supply', active: 24, resolved: 145 },
  { name: 'Environment', active: 10, resolved: 88 },
];

export const categoryData = [
  { name: 'Waste Management', value: 35, color: '#06b6d4' },
  { name: 'Road Maintenance', value: 25, color: '#3b82f6' },
  { name: 'Water Leakage', value: 15, color: '#f97316' },
  { name: 'Traffic Gridlock', value: 15, color: '#a855f7' },
  { name: 'Energy Grid', value: 10, color: '#ec4899' },
];

export const monthlyResolutionData = [
  { month: 'Jan', received: 420, resolved: 390 },
  { month: 'Feb', received: 480, resolved: 430 },
  { month: 'Mar', received: 510, resolved: 490 },
  { month: 'Apr', received: 580, resolved: 520 },
  { month: 'May', received: 630, resolved: 610 },
  { month: 'Jun', received: 710, resolved: 689 },
];

export const trafficPredictionData = [
  { hour: '06:00', 'Actual Volume': 40, 'AI Predicted': 38 },
  { hour: '08:00', 'Actual Volume': 85, 'AI Predicted': 82 },
  { hour: '10:00', 'Actual Volume': 60, 'AI Predicted': 63 },
  { hour: '12:00', 'Actual Volume': 50, 'AI Predicted': 52 },
  { hour: '14:00', 'Actual Volume': 45, 'AI Predicted': 47 },
  { hour: '16:00', 'Actual Volume': 65, 'AI Predicted': 68 },
  { hour: '18:00', 'Actual Volume': 95, 'AI Predicted': 92 },
  { hour: '20:00', 'Actual Volume': 70, 'AI Predicted': 75 },
  { hour: '22:00', 'Actual Volume': 35, 'AI Predicted': 38 },
];

// ==========================================
// 3. Digital Twin Map Incidents Data
// ==========================================
export interface IssueMarker {
  id: string;
  type: 'garbage' | 'pothole' | 'water' | 'traffic';
  title: string;
  location: string;
  coordinates: { x: number; y: number };
  status: 'Critical' | 'Urgent' | 'Active';
  color: string;
  details: string;
  department: string;
  confidence: number;
}

export const initialIssues: IssueMarker[] = [
  {
    id: '1',
    type: 'garbage',
    title: 'Garbage Overflow',
    location: 'Ward 12 - Civic Center Plaza',
    coordinates: { x: 380, y: 140 },
    status: 'Critical',
    color: 'bg-[#ef4444] border-red-500 text-red-500',
    details: 'Commercial waste container exceeded 95% capacity. Sensor registers heavy food waste composition. Dispatch recommended.',
    department: 'Sanitation Dept',
    confidence: 96,
  },
  {
    id: '2',
    type: 'pothole',
    title: 'Pothole Damage',
    location: 'Outer Ring Rd - Sector 4 Junction',
    coordinates: { x: 620, y: 220 },
    status: 'Critical',
    color: 'bg-[#ef4444] border-red-500 text-red-500',
    details: 'Sub-grade failure. Diameter ~1.2m, Depth ~15cm. Heavy vehicles experiencing wheel deflect. Immediate repavement required.',
    department: 'Road Maintenance',
    confidence: 95,
  },
  {
    id: '3',
    type: 'water',
    title: 'Water Main Leakage',
    location: 'Subway Line A - Station Boulevard',
    coordinates: { x: 260, y: 280 },
    status: 'Urgent',
    color: 'bg-[#f97316] border-orange-500 text-orange-500',
    details: 'Low flow pressure drop reported. Flow meters indicate water loss at ~80 liters/min. Suspected weld fissure.',
    department: 'Water Supply Board',
    confidence: 88,
  },
  {
    id: '4',
    type: 'traffic',
    title: 'Traffic Congestion',
    location: 'Tech Park Expressway Eastbound',
    coordinates: { x: 740, y: 110 },
    status: 'Active',
    color: 'bg-[#3b82f6] border-blue-500 text-blue-500',
    details: 'Average speed reduced to 14 km/h. Optical cameras detect stalled vehicle blocking Lane 3. Traffic rerouting initiated.',
    department: 'Traffic Control',
    confidence: 92,
  },
];

// ==========================================
// 4. AI NLP Text Classifier Presets
// ==========================================
export const analyzerPresets = [
  {
    text: "Garbage has not been collected near my apartment.",
    result: {
      category: "Waste Management",
      priority: "High" as const,
      department: "Sanitation Dept",
      action: "Immediate Collection",
      confidence: 96,
    }
  },
  {
    text: "The streetlight on Sector 4 main street is flickering and broken.",
    result: {
      category: "Electrical Infrastructure",
      priority: "Medium" as const,
      department: "Grid Operations",
      action: "Bulb Replacement",
      confidence: 91,
    }
  },
  {
    text: "There is water leaking from a main pipe on Central Road.",
    result: {
      category: "Hydraulic Integrity",
      priority: "High" as const,
      department: "Water Supply Board",
      action: "Fissure Welding",
      confidence: 94,
    }
  },
  {
    text: "Traffic congestion at Tech Park junction due to a stalled vehicle.",
    result: {
      category: "Traffic Management",
      priority: "High" as const,
      department: "Traffic Operations",
      action: "Tow Truck Dispatch",
      confidence: 97,
    }
  }
];

// ==========================================
// 5. AI Decision Assistant Copilot Presets
// ==========================================
export const assistantAnswers: Record<string, string> = {
  "Which area needs attention?": 
    "According to real-time telemetry inputs, **Ward 12 (Civic Center Plaza)** is flagged for immediate dispatch. Solid Waste accumulation levels have exceeded **95%** threshold. Concurrently, a water pressure drop of **12%** has been registered along subway tunnel rails in Sector 2. Dispatching Sanitation Unit 4 and a plumbing team is highly recommended.",
  "Which ward needs attention?": 
    "According to real-time telemetry inputs, **Ward 12 (Civic Center Plaza)** is flagged for immediate dispatch. Solid Waste accumulation levels have exceeded **95%** threshold. Concurrently, a water pressure drop of **12%** has been registered along subway tunnel rails in Sector 2. Dispatching Sanitation Unit 4 and a plumbing team is highly recommended.",
  "Generate city report.": 
    "### **CityMind Municipal Status Diagnostics**\n\n- **Global Health Index**: `88/100` (Excellent operational status)\n- **Active Backlog**: `248` incidents logged // `189` resolved in last 24h cycle\n- **Sustainability Metric**: `81%` (Carbon offset target achieved, AQI stabilized at `54` ppm)\n- **Resource Capacity**: Sanitation fleets operating at **85%** efficiency, road maintenance crews at **90%** load.\n\n*System Recommendation: Increase power distribution grid sector Alpha by 4% to account for ambient temperature increase.*",
  "Predict tomorrow traffic.": 
    "### **AI Traffic Density Forecasting**\n\n- **Tech Park Expressway (East)**: High risk congestion between **08:00 - 09:30** (92% probability). Speed is projected to fall to 14 km/h.\n- **Civic Center Arterial**: Moderate pooling blockages between **17:15 - 19:00** (85% probability) due to transit egress overlap.\n\n*Mitigation Strategy: Adjust traffic signal phase lengths along Sector 4 arterial line to favor outbound waves starting 17:00.*",
  "Predict tomorrow's traffic.": 
    "### **AI Traffic Density Forecasting**\n\n- **Tech Park Expressway (East)**: High risk congestion between **08:00 - 09:30** (92% probability). Speed is projected to fall to 14 km/h.\n- **Civic Center Arterial**: Moderate pooling blockages between **17:15 - 19:00** (85% probability) due to transit egress overlap.\n\n*Mitigation Strategy: Adjust traffic signal phase lengths along Sector 4 arterial line to favor outbound waves starting 17:00.*",
  "Optimize waste collection.":
    "### **AI Solid Waste Dispatch Optimization**\n\n- **Route Realignment**: Ward 12 depot redirected to transit link 4 to avoid tech highway peak. Saves **18% fuel cost**.\n- **Sensor Alert Trigger**: Container node #491 (Sector Alpha) predicted to hit 90% by 07:00 tomorrow. Automated dispatch dispatched for 06:30 sweep.",
  "Generate emergency response.":
    "### **AI Incident Response Matrix Triggered**\n\n- **Incident**: Water pressure drop on Subway Tunnel A.\n- **Response Grid**: Phase 1 automatic isolation valve shutoff completed. Phase 2 mechanical repair team dispatch confirmed. Alert sent to Subway Operations control."
};

// ==========================================
// 6. Predictive Insights Queue
// ==========================================
export const predictionsList = [
  {
    id: 'traffic',
    name: 'Traffic Congestion Risk',
    risk: 92,
    action: 'Signal wave shift on Outer Ring Rd; route warning alerts via citizen app.',
    confidence: 94,
    icon: TrendingUp,
    color: 'text-neon-cyan',
    borderColor: 'border-neon-cyan/20 hover:border-neon-cyan/40',
    glowColor: 'shadow-neon-cyan/5 bg-neon-cyan/5'
  },
  {
    id: 'waste',
    name: 'Waste Overflow Prediction',
    risk: 86,
    action: 'Dispatch truck #12 to Ward 12 depot prior to 19:30 shift cycle.',
    confidence: 91,
    icon: Trash2,
    color: 'text-neon-purple',
    borderColor: 'border-neon-purple/20 hover:border-neon-purple/40',
    glowColor: 'shadow-neon-purple/5 bg-neon-purple/5'
  },
  {
    id: 'flood',
    name: 'Flood Risk Level',
    risk: 64,
    action: 'Pre-drain main drainage valves at Subway Tunnel Sector 2.',
    confidence: 87,
    icon: ShieldAlert,
    color: 'text-neon-orange',
    borderColor: 'border-neon-orange/20 hover:border-neon-orange/40',
    glowColor: 'shadow-neon-orange/5 bg-neon-orange/5'
  },
  {
    id: 'pollution',
    name: 'Air Pollution Spike Alert',
    risk: 75,
    action: 'Activate urban filtration fans at Central Hub; adjust green coverage flow.',
    confidence: 89,
    icon: Wind,
    color: 'text-[#ec4899]',
    borderColor: 'border-[#ec4899]/20 hover:border-[#ec4899]/40',
    glowColor: 'shadow-[#ec4899]/5 bg-[#ec4899]/5'
  }
];

// ==========================================
// 7. Sustainability Gauge Metrics
// ==========================================
export const sustainabilityMetrics = [
  {
    percentage: 84,
    label: 'Air Quality (AQI)',
    subLabel: 'Optimal Range',
    icon: Leaf,
    strokeColor: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.6)'
  },
  {
    percentage: 76,
    label: 'Carbon Reduction',
    subLabel: 'vs baseline target',
    icon: Award,
    strokeColor: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.6)'
  },
  {
    percentage: 90,
    label: 'Waste Recycled',
    subLabel: 'Eco-rate',
    icon: Recycle,
    strokeColor: '#a855f7',
    glowColor: 'rgba(168, 85, 247, 0.6)'
  },
  {
    percentage: 68,
    label: 'Green Coverage',
    subLabel: 'Urban foliage',
    icon: Sparkles,
    strokeColor: '#06b6d4',
    glowColor: 'rgba(6, 182, 212, 0.6)'
  },
  {
    percentage: 82,
    label: 'Water Conservation',
    subLabel: 'Loss prevented',
    icon: Droplet,
    strokeColor: '#3b82f6',
    glowColor: 'rgba(59, 130, 246, 0.6)'
  },
  {
    percentage: 89,
    label: 'Energy Efficiency',
    subLabel: 'Smart Grid load',
    icon: Zap,
    strokeColor: '#10b981',
    glowColor: 'rgba(16, 185, 129, 0.6)'
  }
];

// ==========================================
// 8. Department Performance Metrics
// ==========================================
export const departmentWorkloads = [
  { name: 'Sanitation Dept', score: 92, active: '14 active tickets', color: 'from-[#06b6d4] to-[#3b82f6]', glow: 'shadow-cyan-500/20' },
  { name: 'Road Maintenance', score: 85, active: '28 active tickets', color: 'from-[#3b82f6] to-[#a855f7]', glow: 'shadow-blue-500/20' },
  { name: 'Electrical Grid', score: 88, active: '8 active tickets', color: 'from-[#a855f7] to-[#ec4899]', glow: 'shadow-purple-500/20' },
  { name: 'Water Supply Board', score: 80, active: '12 active tickets', color: 'from-[#06b6d4] to-[#10b981]', glow: 'shadow-cyan-500/20' },
  { name: 'Environmental Agency', score: 90, active: '4 active tickets', color: 'from-[#10b981] to-teal-500', glow: 'shadow-green-500/20' }
];

// ==========================================
// 9. Alert Notifications Board
// ==========================================
export interface AlertItem {
  id: string;
  type: 'emergency' | 'ai' | 'assigned' | 'traffic' | 'waste';
  title: string;
  message: string;
  time: string;
  color: string;
  glow: string;
  icon: React.ComponentType<any>;
}

export const initialAlertsList: AlertItem[] = [
  {
    id: 'a1',
    type: 'emergency',
    title: 'Emergency Alert',
    message: 'Water pressure drop detected at Subway Tunnel Line A. Ingress risk evaluated.',
    time: '2m ago',
    color: 'text-red-400 border-red-500/25 bg-red-500/5',
    glow: 'bg-red-400 shadow-red-400/50',
    icon: Flame
  },
  {
    id: 'a2',
    type: 'ai',
    title: 'AI Recommendation',
    message: 'Sanitation congestion forecasted in Sector 4. Recommend rerouting Depot #12.',
    time: '8m ago',
    color: 'text-neon-cyan border-neon-cyan/25 bg-neon-cyan/5',
    glow: 'bg-neon-cyan shadow-neon-cyan/50',
    icon: Sparkles
  },
  {
    id: 'a3',
    type: 'assigned',
    title: 'Complaint Assigned',
    message: 'Pothole incident ticket #4928 successfully assigned to Road Maintenance Crew 4.',
    time: '15m ago',
    color: 'text-neon-purple border-neon-purple/25 bg-neon-purple/5',
    glow: 'bg-neon-purple shadow-neon-purple/50',
    icon: UserPlus
  },
  {
    id: 'a4',
    type: 'traffic',
    title: 'High Traffic Warning',
    message: 'Expressway Sector C average speed dropped below 15 km/h. Optical cameras active.',
    time: '24m ago',
    color: 'text-neon-orange border-neon-orange/25 bg-neon-orange/5',
    glow: 'bg-neon-orange shadow-neon-orange/50',
    icon: AlertTriangle
  },
  {
    id: 'a5',
    type: 'waste',
    title: 'Waste Overflow Alert',
    message: 'Sensor node #902 reports bin volume capacity exceeding 90% at Civic Plaza.',
    time: '41m ago',
    color: 'text-red-400 border-red-500/25 bg-red-500/5',
    glow: 'bg-red-400 shadow-red-400/50',
    icon: AlertCircle
  }
];

// ==========================================
// 10. Global Insights Toaster
// ==========================================
export const insightsList = [
  "AI detected increasing waste complaints in Ward 12.",
  "Traffic congestion expected between 6 PM and 8 PM on Outer Ring Road.",
  "Recommend deploying one additional sanitation vehicle to Civic Plaza.",
  "System registers 12% flow anomaly near subway tunnel. Integrity warning active.",
  "Solar array efficiency optimized by 4.2% following grid realignment."
];

// ==========================================
// 11. Weather Intelligence Profile
// ==========================================
export const weatherIntelligence = {
  temp: '24°C',
  condition: 'Optimal Grid Status',
  humidity: '52%',
  wind: '12 km/h East',
  forecast: 'Clear skies, UV rating 3. Solar grid charging optimized.'
};

// ==========================================
// 12. Executive Control KPIs
// ==========================================
export const executiveKpis = {
  cityScore: 88,
  criticalAlerts: 3,
  budgetEfficiency: 84,
  citizenSatisfaction: 89,
  priorities: [
    { title: 'Ward 12 Waste Overflow Rescue', department: 'Sanitation', status: 'In Dispatch' },
    { title: 'Subway Tunnel Line A integrity Weld', department: 'Water Board', status: 'Crews Active' },
    { title: 'Outer Ring Road Pavement Re-capping', department: 'Road Maintenance', status: 'Scheduled 22:00' },
    { title: 'Sector 4 Grid Relay Optimization', department: 'Electrical Grid', status: 'Completed' },
    { title: 'Urban Air Filter Fan Realignment', department: 'Environment Agency', status: 'Analyzing Load' }
  ],
  rankings: [
    { name: 'Sanitation Dept', score: 92 },
    { name: 'Environmental Agency', score: 90 },
    { name: 'Electrical Grid', score: 88 },
    { name: 'Road Maintenance', score: 85 },
    { name: 'Water Supply Board', score: 80 }
  ]
};

// ==========================================
// 13. Resource Node Graph Details
// ==========================================
export interface ResourceNode {
  id: string;
  name: string;
  workers: number;
  vehicles: number;
  activeTasks: string[];
  pendingRequests: number;
  recommendation: string;
  coordinates: { x: number; y: number };
  color: string;
  glow: string;
  icon: React.ComponentType<any>;
}

export const resourceNodes: ResourceNode[] = [
  {
    id: 'sanitation',
    name: 'Sanitation Dept',
    workers: 142,
    vehicles: 38,
    activeTasks: ['Ward 12 Sweep', 'Civic Center Recycling Empty', 'Eco-depot Sorting'],
    pendingRequests: 14,
    recommendation: 'Deploy Sanitation Unit #12 to Civic Center Road by 18:30 to preempt trash overflow.',
    coordinates: { x: 250, y: 150 },
    color: 'from-[#06b6d4] to-[#3b82f6]',
    glow: 'shadow-cyan-500/30 border-cyan-400',
    icon: Trash2
  },
  {
    id: 'roads',
    name: 'Road Maintenance',
    workers: 98,
    vehicles: 22,
    activeTasks: ['Outer Ring Road Re-cap', 'Sector 4 Sidewalk Repair'],
    pendingRequests: 28,
    recommendation: 'Schedule hot-patch repair crew for Sector 4 pothole during the 22:00 low-load window.',
    coordinates: { x: 500, y: 110 },
    color: 'from-[#3b82f6] to-[#a855f7]',
    glow: 'shadow-blue-500/30 border-blue-400',
    icon: Activity
  },
  {
    id: 'electricity',
    name: 'Electrical Grid',
    workers: 64,
    vehicles: 14,
    activeTasks: ['Sector 4 Light Fitting', 'Substation 4 Maintenance'],
    pendingRequests: 8,
    recommendation: 'Increase substation 4 load limits by 4% to absorb industrial egress waves.',
    coordinates: { x: 750, y: 180 },
    color: 'from-[#a855f7] to-[#ec4899]',
    glow: 'shadow-purple-500/30 border-purple-400',
    icon: Lightbulb
  },
  {
    id: 'water',
    name: 'Water Supply Board',
    workers: 72,
    vehicles: 18,
    activeTasks: ['Subway Tunnel A Pressure Inspection', 'Sector 2 Pipe Weld'],
    pendingRequests: 12,
    recommendation: 'Isolate Sector 2 conduit line B to perform hydraulic weld without interrupting local feeds.',
    coordinates: { x: 380, y: 350 },
    color: 'from-[#06b6d4] to-[#10b981]',
    glow: 'shadow-teal-500/30 border-teal-400',
    icon: Droplet
  },
  {
    id: 'emergency',
    name: 'Emergency Dispatch',
    workers: 110,
    vehicles: 26,
    activeTasks: ['Expressway Lane 3 Stalled Tow', 'Conduit Leaks Isolation Support'],
    pendingRequests: 4,
    recommendation: 'Pre-position Tow truck #04 near expressway exit 8 to reduce corridor response times.',
    coordinates: { x: 620, y: 370 },
    color: 'from-[#ef4444] to-[#f97316]',
    glow: 'shadow-red-500/30 border-red-400',
    icon: ShieldAlert
  }
];

// ==========================================
// 14. Citizen Custom Complaints Registry
// ==========================================
export interface CitizenComplaint {
  id: string;
  title: string;
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Reported' | 'Assigned' | 'Resolved' | 'Inspecting';
  department: string;
  eta: string;
  progress: number;
}

export const initialCitizenComplaints: CitizenComplaint[] = [
  {
    id: 'CMD-492',
    title: 'Trash piled near Central Park entrance',
    category: 'Waste Management',
    priority: 'Medium',
    status: 'Assigned',
    department: 'Sanitation Dept',
    eta: '24 Hours',
    progress: 45
  },
  {
    id: 'CMD-281',
    title: 'Deep pothole blocking cycling path',
    category: 'Road Maintenance',
    priority: 'High',
    status: 'Inspecting',
    department: 'Road Maintenance',
    eta: '12 Hours',
    progress: 20
  },
  {
    id: 'CMD-104',
    title: 'Flickering street lantern near Substation',
    category: 'Electrical Grid',
    priority: 'Low',
    status: 'Resolved',
    department: 'Grid Operations',
    eta: 'Completed',
    progress: 100
  }
];

// ==========================================
// 15. User Management Database (For Admin Portal)
// ==========================================
export interface PortalUser {
  id: string;
  name: string;
  email: string;
  role: 'citizen' | 'official' | 'admin';
  status: 'Active' | 'Suspended' | 'Pending Approval';
}

export const initialUsersList: PortalUser[] = [
  { id: 'u-01', name: 'Likhitha Poojary', email: 'likhitha@citymind.gov', role: 'citizen', status: 'Active' },
  { id: 'u-02', name: 'James Carter', email: 'j.carter@citymind.gov', role: 'official', status: 'Active' },
  { id: 'u-03', name: 'Officer Sarah Chen', email: 's.chen@citymind.gov', role: 'official', status: 'Pending Approval' },
  { id: 'u-04', name: 'Root Administrator', email: 'admin@citymind.ai', role: 'admin', status: 'Active' },
  { id: 'u-05', name: 'Marcus Aurelius', email: 'm.aurelius@citymind.gov', role: 'citizen', status: 'Suspended' }
];

// ==========================================
// 16. Security Center Audit Logs
// ==========================================
export interface AuditLog {
  time: string;
  event: string;
  user: string;
  ip: string;
  severity: 'high' | 'medium' | 'low';
}

export const initialAuditLogs: AuditLog[] = [
  { time: '20:59:12', event: 'Super Admin override initiated at water main valves', user: 'admin@citymind.ai', ip: '192.168.1.104', severity: 'high' },
  { time: '20:45:02', event: 'API keys rotated for waste bin optical telemetry', user: 'admin@citymind.ai', ip: '192.168.1.104', severity: 'medium' },
  { time: '20:30:15', event: 'Failed login attempt - 3 successive lockouts', user: 'anonymous_gateway', ip: '84.22.109.12', severity: 'high' },
  { time: '20:12:44', event: 'Sanitation unit #12 automatic rerouting complete', user: 'AI_COGNITIVE_GRID', ip: 'localhost', severity: 'low' },
  { time: '19:55:00', event: 'User status shifted: Marcus Aurelius suspended', user: 'admin@citymind.ai', ip: '192.168.1.104', severity: 'medium' }
];

// ==========================================
// 17. AI Model Telemetry
// ==========================================
export const aiModelStats = {
  version: 'v4.2.1-prod',
  accuracy: 94.2,
  loss: 0.012,
  uptime: '99.99%',
  datasetSize: '1.24M labeled frames',
  lastTrained: '2026-07-20'
};
