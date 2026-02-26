import {
  DollarSign,
  TrendingUp,
  Activity,
  Clock,
  type LucideIcon,
} from "lucide-react";
import type { StatCardData } from "./dashboard-data";

export type { StatCardData };

/* ─── Types ───────────────────────────────────────────────── */

export interface AllocationSegment {
  name: string;
  value: number;
  color: string;
}

export interface Holding {
  id: string;
  asset: string;
  symbol: string;
  balance: string;
  value: string;
  valueNum: number;
  change24h: string;
  change24hDirection: "positive" | "negative";
  portfolioPercent: number;
  color: string;
}

export interface PnLDataPoint {
  date: string;
  realized: number;
  unrealized: number;
}

export interface ProtocolAlloc {
  protocol: string;
  value: string;
  percent: number;
}

/* ─── Stat Cards ──────────────────────────────────────────── */

export const PORTFOLIO_STAT_CARDS: StatCardData[] = [
  {
    id: "portfolio-total",
    label: "TOTAL VALUE",
    value: "$142,830",
    delta: "across all assets",
    trend: "neutral",
    icon: DollarSign as LucideIcon,
  },
  {
    id: "realized-pnl",
    label: "REALIZED P&L",
    value: "+$14,200",
    delta: "+11.1% since inception",
    trend: "up",
    icon: TrendingUp as LucideIcon,
  },
  {
    id: "unrealized-pnl",
    label: "UNREALIZED P&L",
    value: "+$14,200",
    delta: "current open positions",
    trend: "up",
    icon: Activity as LucideIcon,
  },
  {
    id: "portfolio-age",
    label: "PORTFOLIO AGE",
    value: "47 days",
    delta: "since first deposit",
    trend: "neutral",
    icon: Clock as LucideIcon,
  },
];

/* ─── Allocation chart data ───────────────────────────────── */

export const ALLOCATION_DATA: AllocationSegment[] = [
  { name: "ETH",     value: 48200,  color: "#00d4ff" },
  { name: "BTC",     value: 31400,  color: "#7c3aed" },
  { name: "Stables", value: 29000,  color: "#10b981" },
  { name: "DeFi",    value: 28100,  color: "#f59e0b" },
  { name: "Other",   value: 6130,   color: "#6b7280" },
];

/* ─── Holdings table ──────────────────────────────────────── */

export const HOLDINGS: Holding[] = [
  {
    id: "h-eth",
    asset: "Ethereum",
    symbol: "ETH",
    balance: "16.57 ETH",
    value: "$48,200",
    valueNum: 48200,
    change24h: "+3.04%",
    change24hDirection: "positive",
    portfolioPercent: 33.7,
    color: "#00d4ff",
  },
  {
    id: "h-btc",
    asset: "Bitcoin",
    symbol: "BTC",
    balance: "0.727 BTC",
    value: "$31,400",
    valueNum: 31400,
    change24h: "+2.61%",
    change24hDirection: "positive",
    portfolioPercent: 22.0,
    color: "#7c3aed",
  },
  {
    id: "h-usdc",
    asset: "USD Coin",
    symbol: "USDC",
    balance: "18,000 USDC",
    value: "$18,000",
    valueNum: 18000,
    change24h: "0.00%",
    change24hDirection: "positive",
    portfolioPercent: 12.6,
    color: "#10b981",
  },
  {
    id: "h-dai",
    asset: "Dai",
    symbol: "DAI",
    balance: "11,000 DAI",
    value: "$11,000",
    valueNum: 11000,
    change24h: "+0.01%",
    change24hDirection: "positive",
    portfolioPercent: 7.7,
    color: "#10b981",
  },
  {
    id: "h-aave",
    asset: "Aave",
    symbol: "AAVE",
    balance: "65 AAVE",
    value: "$11,791",
    valueNum: 11791,
    change24h: "-1.24%",
    change24hDirection: "negative",
    portfolioPercent: 8.3,
    color: "#f59e0b",
  },
  {
    id: "h-uni",
    asset: "Uniswap",
    symbol: "UNI",
    balance: "1,190 UNI",
    value: "$9,996",
    valueNum: 9996,
    change24h: "-2.62%",
    change24hDirection: "negative",
    portfolioPercent: 7.0,
    color: "#f59e0b",
  },
  {
    id: "h-crv",
    asset: "Curve DAO",
    symbol: "CRV",
    balance: "9,600 CRV",
    value: "$6,816",
    valueNum: 6816,
    change24h: "-4.41%",
    change24hDirection: "negative",
    portfolioPercent: 4.8,
    color: "#f59e0b",
  },
  {
    id: "h-other",
    asset: "Other",
    symbol: "—",
    balance: "—",
    value: "$5,627",
    valueNum: 5627,
    change24h: "+0.82%",
    change24hDirection: "positive",
    portfolioPercent: 3.9,
    color: "#6b7280",
  },
];

/* ─── P&L history — 30 days ───────────────────────────────── */

export const PNL_HISTORY: PnLDataPoint[] = [
  { date: "Jan 26", realized: 0,     unrealized: 200   },
  { date: "Jan 27", realized: 400,   unrealized: 800   },
  { date: "Jan 28", realized: 400,   unrealized: 600   },
  { date: "Jan 29", realized: 900,   unrealized: 1200  },
  { date: "Jan 30", realized: 1200,  unrealized: 1800  },
  { date: "Jan 31", realized: 1100,  unrealized: 1600  },
  { date: "Feb 01", realized: 1600,  unrealized: 2400  },
  { date: "Feb 02", realized: 2100,  unrealized: 3000  },
  { date: "Feb 03", realized: 1900,  unrealized: 2800  },
  { date: "Feb 04", realized: 2500,  unrealized: 3600  },
  { date: "Feb 05", realized: 3100,  unrealized: 4400  },
  { date: "Feb 06", realized: 2900,  unrealized: 4200  },
  { date: "Feb 07", realized: 3600,  unrealized: 5200  },
  { date: "Feb 08", realized: 4400,  unrealized: 6000  },
  { date: "Feb 09", realized: 4100,  unrealized: 5800  },
  { date: "Feb 10", realized: 5000,  unrealized: 6800  },
  { date: "Feb 11", realized: 6100,  unrealized: 7800  },
  { date: "Feb 12", realized: 5800,  unrealized: 7600  },
  { date: "Feb 13", realized: 7000,  unrealized: 8800  },
  { date: "Feb 14", realized: 8100,  unrealized: 9600  },
  { date: "Feb 15", realized: 7800,  unrealized: 9400  },
  { date: "Feb 16", realized: 9200,  unrealized: 10600 },
  { date: "Feb 17", realized: 10400, unrealized: 11800 },
  { date: "Feb 18", realized: 9900,  unrealized: 11400 },
  { date: "Feb 19", realized: 11400, unrealized: 12800 },
  { date: "Feb 20", realized: 12600, unrealized: 13600 },
  { date: "Feb 21", realized: 12100, unrealized: 13200 },
  { date: "Feb 22", realized: 13400, unrealized: 14000 },
  { date: "Feb 23", realized: 13800, unrealized: 14100 },
  { date: "Feb 24", realized: 14200, unrealized: 14200 },
];

/* ─── Protocol breakdown ──────────────────────────────────── */

export const PROTOCOL_BREAKDOWN: ProtocolAlloc[] = [
  { protocol: "Uniswap v3",   value: "$48,200", percent: 33.7 },
  { protocol: "Aave v3",      value: "$38,100", percent: 26.7 },
  { protocol: "Curve",        value: "$31,400", percent: 22.0 },
  { protocol: "Compound v3",  value: "$24,000", percent: 16.8 },
  { protocol: "Other",        value: "$1,130",  percent: 0.8  },
];
