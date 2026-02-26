import {
  DollarSign,
  TrendingUp,
  Activity,
  BarChart2,
  type LucideIcon,
} from "lucide-react";

/* ─── Types ───────────────────────────────────────────────── */

export interface StatCardData {
  id: string;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "neutral";
  icon: LucideIcon;
}

export interface ChartDataPoint {
  date: string;
  value: number;
}

export interface AgentMetric {
  id: string;
  label: string;
  value: string;
  status: "active" | "warning" | "error" | "idle";
}

export interface AgentStatusData {
  agentName: string;
  agentStatus: "ACTIVE" | "STANDBY" | "PAUSED" | "ERROR";
  items: AgentMetric[];
}

export interface Position {
  id: string;
  asset: string;
  protocol: string;
  side: "LONG" | "SHORT";
  size: string;
  entryPrice: string;
  currentPrice: string;
  pnl: string;
  pnlPercent: string;
  pnlDirection: "positive" | "negative";
  age: string;
}

export interface ActivityEvent {
  id: string;
  type: "TRADE" | "SIGNAL" | "REBALANCE" | "SYSTEM" | "ERROR";
  message: string;
  timestamp: string;
  txHash?: string;
}

/* ─── Stat Cards ──────────────────────────────────────────── */

export const STAT_CARDS_DATA: StatCardData[] = [
  {
    id: "total-value",
    label: "TOTAL VALUE",
    value: "$142,830.00",
    delta: "across all positions",
    trend: "neutral",
    icon: DollarSign,
  },
  {
    id: "24h-change",
    label: "24H CHANGE",
    value: "+$4,210.00",
    delta: "+3.04% vs 24h ago",
    trend: "up",
    icon: TrendingUp,
  },
  {
    id: "all-time-pnl",
    label: "ALL-TIME P&L",
    value: "+$28,400.00",
    delta: "+24.8% since inception",
    trend: "up",
    icon: Activity,
  },
  {
    id: "active-positions",
    label: "ACTIVE POSITIONS",
    value: "7",
    delta: "3 long · 4 short",
    trend: "neutral",
    icon: BarChart2,
  },
];

/* ─── Performance Chart — 30 days ────────────────────────── */

export const CHART_DATA: ChartDataPoint[] = [
  { date: "Jan 26", value: 95000 },
  { date: "Jan 27", value: 97200 },
  { date: "Jan 28", value: 96100 },
  { date: "Jan 29", value: 99800 },
  { date: "Jan 30", value: 101500 },
  { date: "Jan 31", value: 100200 },
  { date: "Feb 01", value: 103400 },
  { date: "Feb 02", value: 105100 },
  { date: "Feb 03", value: 103900 },
  { date: "Feb 04", value: 107200 },
  { date: "Feb 05", value: 109800 },
  { date: "Feb 06", value: 108400 },
  { date: "Feb 07", value: 111200 },
  { date: "Feb 08", value: 113500 },
  { date: "Feb 09", value: 112100 },
  { date: "Feb 10", value: 115400 },
  { date: "Feb 11", value: 118200 },
  { date: "Feb 12", value: 116900 },
  { date: "Feb 13", value: 120100 },
  { date: "Feb 14", value: 122500 },
  { date: "Feb 15", value: 121200 },
  { date: "Feb 16", value: 124800 },
  { date: "Feb 17", value: 127300 },
  { date: "Feb 18", value: 125900 },
  { date: "Feb 19", value: 129400 },
  { date: "Feb 20", value: 131800 },
  { date: "Feb 21", value: 130200 },
  { date: "Feb 22", value: 134500 },
  { date: "Feb 23", value: 137100 },
  { date: "Feb 24", value: 142830 },
];

/* ─── Agent Status ────────────────────────────────────────── */

export const AGENT_STATUS_DATA: AgentStatusData = {
  agentName: "HERMES_ALPHA",
  agentStatus: "ACTIVE",
  items: [
    { id: "strategy",  label: "STRATEGY",      value: "MOMENTUM_V2", status: "active"  },
    { id: "network",   label: "NETWORK",        value: "MAINNET",     status: "active"  },
    { id: "gas",       label: "GAS PRICE",      value: "24 GWEI",     status: "warning" },
    { id: "last-exec", label: "LAST EXECUTION", value: "3m ago",      status: "active"  },
    { id: "uptime",    label: "UPTIME",         value: "99.8%",       status: "active"  },
    { id: "pnl-today", label: "TODAY P&L",      value: "+$4,210",     status: "active"  },
  ],
};

/* ─── Open Positions ──────────────────────────────────────── */

export const OPEN_POSITIONS_DATA: Position[] = [
  {
    id: "pos-1",
    asset: "ETH/USDC",
    protocol: "Uniswap v3",
    side: "LONG",
    size: "$48,200",
    entryPrice: "$2,840.00",
    currentPrice: "$2,910.00",
    pnl: "+$1,192",
    pnlPercent: "+2.47%",
    pnlDirection: "positive",
    age: "2h 14m",
  },
  {
    id: "pos-2",
    asset: "BTC/USDC",
    protocol: "Curve",
    side: "LONG",
    size: "$31,400",
    entryPrice: "$42,100.00",
    currentPrice: "$43,200.00",
    pnl: "+$820",
    pnlPercent: "+2.61%",
    pnlDirection: "positive",
    age: "5h 02m",
  },
  {
    id: "pos-3",
    asset: "LINK/ETH",
    protocol: "Balancer",
    side: "SHORT",
    size: "$8,900",
    entryPrice: "$14.20",
    currentPrice: "$14.58",
    pnl: "-$301",
    pnlPercent: "-3.38%",
    pnlDirection: "negative",
    age: "1d 3h",
  },
  {
    id: "pos-4",
    asset: "AAVE/USDC",
    protocol: "Aave v3",
    side: "SHORT",
    size: "$12,100",
    entryPrice: "$186.00",
    currentPrice: "$181.40",
    pnl: "+$299",
    pnlPercent: "+2.47%",
    pnlDirection: "positive",
    age: "18h 44m",
  },
  {
    id: "pos-5",
    asset: "UNI/ETH",
    protocol: "Uniswap v3",
    side: "SHORT",
    size: "$5,600",
    entryPrice: "$8.40",
    currentPrice: "$8.62",
    pnl: "-$146",
    pnlPercent: "-2.62%",
    pnlDirection: "negative",
    age: "22h 10m",
  },
  {
    id: "pos-6",
    asset: "USDC",
    protocol: "Compound v3",
    side: "LONG",
    size: "$24,000",
    entryPrice: "$1.00",
    currentPrice: "$1.00",
    pnl: "+$112",
    pnlPercent: "+0.47%",
    pnlDirection: "positive",
    age: "3d 8h",
  },
  {
    id: "pos-7",
    asset: "CRV/USDC",
    protocol: "Curve",
    side: "SHORT",
    size: "$9,800",
    entryPrice: "$0.68",
    currentPrice: "$0.71",
    pnl: "-$432",
    pnlPercent: "-4.41%",
    pnlDirection: "negative",
    age: "2d 1h",
  },
];

/* ─── Activity Feed ───────────────────────────────────────── */

export const ACTIVITY_FEED_DATA: ActivityEvent[] = [
  {
    id: "ev-1",
    type: "SIGNAL",
    message: "Bullish signal: ETH RSI > 60, MACD cross confirmed",
    timestamp: "1m ago",
  },
  {
    id: "ev-2",
    type: "TRADE",
    message: "Opened LONG ETH/USDC 0.5 ETH @ $2,840.00",
    timestamp: "3m ago",
    txHash: "0x4f2a...c19d",
  },
  {
    id: "ev-3",
    type: "REBALANCE",
    message: "Portfolio rebalanced — BTC exposure reduced 8%",
    timestamp: "14m ago",
    txHash: "0x9b1c...f402",
  },
  {
    id: "ev-4",
    type: "SYSTEM",
    message: "Gas spike detected — execution paused 45s",
    timestamp: "22m ago",
  },
  {
    id: "ev-5",
    type: "TRADE",
    message: "Closed SHORT LINK/ETH — profit target reached",
    timestamp: "41m ago",
    txHash: "0x7d3e...a811",
  },
  {
    id: "ev-6",
    type: "SIGNAL",
    message: "Bearish divergence: AAVE/USDC, entering short",
    timestamp: "1h ago",
  },
  {
    id: "ev-7",
    type: "TRADE",
    message: "Opened SHORT AAVE/USDC 65 AAVE @ $186.00",
    timestamp: "1h ago",
    txHash: "0x2c5f...e309",
  },
  {
    id: "ev-8",
    type: "SYSTEM",
    message: "Agent HERMES_ALPHA initialized — strategy MOMENTUM_V2",
    timestamp: "6h ago",
  },
];
