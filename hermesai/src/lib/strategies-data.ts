import {
  Zap,
  GitBranch,
  BarChart2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import type { StatCardData, ActivityEvent } from "./dashboard-data";

/* ─── Re-export shared types ──────────────────────────────── */
export type { StatCardData, ActivityEvent };

/* ─── Types ───────────────────────────────────────────────── */

export interface StrategyParameter {
  label: string;
  value: string;
  status?: "active" | "warning" | "error" | "idle";
}

export interface StrategyRule {
  condition: string;
  action: string;
}

export interface Strategy {
  id: string;
  name: string;
  description: string;
  status: "ACTIVE" | "PAUSED" | "BACKTESTING" | "ERROR";
  pnl: string;
  pnlDirection: "positive" | "negative";
  winRate: string;
  tradeCount: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  lastTrade: string;
  parameters: StrategyParameter[];
  rules: StrategyRule[];
  recentTrades: ActivityEvent[];
}

export interface ComparisonPoint {
  date: string;
  momentum: number;
  meanRevert: number;
  gridAlpha: number;
}

/* ─── Stat Cards ──────────────────────────────────────────── */

export const STRATEGY_STAT_CARDS: StatCardData[] = [
  {
    id: "active-strategies",
    label: "ACTIVE STRATEGIES",
    value: "1",
    delta: "of 3 deployed",
    trend: "neutral",
    icon: Zap as LucideIcon,
  },
  {
    id: "total-pnl",
    label: "TOTAL P&L",
    value: "+$28,400",
    delta: "all strategies combined",
    trend: "up",
    icon: TrendingUp as LucideIcon,
  },
  {
    id: "avg-win-rate",
    label: "AVG WIN RATE",
    value: "65.7%",
    delta: "across 70 live trades",
    trend: "up",
    icon: BarChart2 as LucideIcon,
  },
  {
    id: "avg-trade-size",
    label: "AVG TRADE SIZE",
    value: "$8,420",
    delta: "per execution",
    trend: "neutral",
    icon: GitBranch as LucideIcon,
  },
];

/* ─── Strategies ──────────────────────────────────────────── */

export const STRATEGIES: Strategy[] = [
  {
    id: "momentum-v2",
    name: "MOMENTUM_V2",
    description:
      "Trend-following strategy using RSI, MACD, and volume confirmation. Enters on breakout, exits on reversal signal.",
    status: "ACTIVE",
    pnl: "+$18,420",
    pnlDirection: "positive",
    winRate: "68%",
    tradeCount: 47,
    riskLevel: "MEDIUM",
    lastTrade: "3m ago",
    parameters: [
      { label: "RSI_PERIOD",       value: "14",          status: "active"  },
      { label: "MACD_FAST",        value: "12",          status: "active"  },
      { label: "MACD_SLOW",        value: "26",          status: "active"  },
      { label: "ENTRY_THRESHOLD",  value: "RSI > 60",    status: "active"  },
      { label: "EXIT_THRESHOLD",   value: "RSI < 45",    status: "active"  },
      { label: "MAX_POSITION",     value: "$25,000",     status: "warning" },
    ],
    rules: [
      { condition: "RSI(14) > 60 AND MACD cross bullish", action: "ENTER LONG 0.5x position" },
      { condition: "Volume > 1.5x 20-day average",        action: "INCREASE to 1.0x position" },
      { condition: "RSI(14) < 45 OR stop-loss hit",       action: "EXIT full position" },
      { condition: "Drawdown > 5% intraday",              action: "HALT executions 30 min" },
    ],
    recentTrades: [
      { id: "rt-1", type: "SIGNAL",    message: "Bullish signal: ETH RSI > 60, MACD cross",    timestamp: "3m ago"  },
      { id: "rt-2", type: "TRADE",     message: "Opened LONG ETH/USDC 0.5 ETH @ $2,840",       timestamp: "3m ago",  txHash: "0x4f2a...c19d" },
      { id: "rt-3", type: "REBALANCE", message: "Position increased to 1.0x — volume spike",   timestamp: "18m ago"  },
      { id: "rt-4", type: "TRADE",     message: "Closed SHORT AAVE/USDC — target reached",     timestamp: "41m ago", txHash: "0x9b1c...f402" },
    ],
  },
  {
    id: "mean-revert-v1",
    name: "MEAN_REVERT_V1",
    description:
      "Identifies overbought/oversold assets using Bollinger Bands and reverts to mean. Lower frequency, higher precision.",
    status: "PAUSED",
    pnl: "+$9,180",
    pnlDirection: "positive",
    winRate: "71%",
    tradeCount: 23,
    riskLevel: "LOW",
    lastTrade: "2d ago",
    parameters: [
      { label: "BB_PERIOD",        value: "20",          status: "active" },
      { label: "BB_STDDEV",        value: "2.0",         status: "active" },
      { label: "REVERT_TARGET",    value: "Middle BB",   status: "active" },
      { label: "ENTRY_THRESHOLD",  value: "Price < -2σ", status: "active" },
      { label: "MAX_HOLD_TIME",    value: "48 hours",    status: "active" },
      { label: "MAX_POSITION",     value: "$15,000",     status: "active" },
    ],
    rules: [
      { condition: "Price crosses below lower Bollinger Band (2σ)", action: "ENTER LONG 1.0x position" },
      { condition: "Price returns to middle BB",                    action: "EXIT 75% of position" },
      { condition: "Price crosses above upper Bollinger Band",      action: "EXIT remaining + ENTER SHORT" },
      { condition: "Hold time > 48h with no target",               action: "EXIT position at market" },
    ],
    recentTrades: [
      { id: "mr-1", type: "SYSTEM", message: "Strategy PAUSED — manual intervention",         timestamp: "2d ago" },
      { id: "mr-2", type: "TRADE",  message: "Closed LONG BTC/USDC @ target",                 timestamp: "2d ago", txHash: "0x7d3e...a811" },
      { id: "mr-3", type: "SIGNAL", message: "Mean revert signal: BTC below -2σ",             timestamp: "2d ago" },
      { id: "mr-4", type: "TRADE",  message: "Opened LONG BTC/USDC 0.02 BTC @ $41,200",       timestamp: "3d ago", txHash: "0x2c5f...e309" },
    ],
  },
  {
    id: "grid-alpha",
    name: "GRID_ALPHA",
    description:
      "Grid trading across a defined price range. Places limit orders at regular intervals. Profits from volatility regardless of direction.",
    status: "BACKTESTING",
    pnl: "+$4,100",
    pnlDirection: "positive",
    winRate: "58%",
    tradeCount: 0,
    riskLevel: "HIGH",
    lastTrade: "Never (backtesting)",
    parameters: [
      { label: "GRID_UPPER",    value: "$3,200",   status: "active"  },
      { label: "GRID_LOWER",    value: "$2,400",   status: "active"  },
      { label: "GRID_LEVELS",   value: "20",       status: "active"  },
      { label: "ORDER_SIZE",    value: "$1,000",   status: "warning" },
      { label: "ASSET",         value: "ETH/USDC", status: "active"  },
      { label: "BACKTEST_PERIOD", value: "90 days", status: "active" },
    ],
    rules: [
      { condition: "Price hits a grid level BID",         action: "PLACE BUY limit order $1,000" },
      { condition: "Price hits a grid level ASK",         action: "PLACE SELL limit order $1,000" },
      { condition: "Price exits grid range",              action: "CANCEL all open orders" },
      { condition: "Backtest complete",                   action: "REPORT results + await approval" },
    ],
    recentTrades: [
      { id: "ga-1", type: "SYSTEM", message: "Backtest started — 90 day window ETH/USDC", timestamp: "1h ago" },
      { id: "ga-2", type: "SYSTEM", message: "Grid initialized: 20 levels $2,400–$3,200",  timestamp: "1h ago" },
      { id: "ga-3", type: "SYSTEM", message: "Simulating 847 historical trades...",         timestamp: "1h ago" },
      { id: "ga-4", type: "SYSTEM", message: "0 live trades — backtesting only",            timestamp: "1h ago" },
    ],
  },
];

/* ─── Comparison chart data — % return, 30 days ──────────── */

export const COMPARISON_DATA: ComparisonPoint[] = [
  { date: "Jan 26", momentum: 0,    meanRevert: 0,    gridAlpha: 0    },
  { date: "Jan 27", momentum: 0.8,  meanRevert: 0.3,  gridAlpha: 0.1  },
  { date: "Jan 28", momentum: 0.6,  meanRevert: 0.9,  gridAlpha: 0.2  },
  { date: "Jan 29", momentum: 1.4,  meanRevert: 1.2,  gridAlpha: 0.4  },
  { date: "Jan 30", momentum: 2.1,  meanRevert: 1.4,  gridAlpha: 0.5  },
  { date: "Jan 31", momentum: 1.8,  meanRevert: 1.8,  gridAlpha: 0.6  },
  { date: "Feb 01", momentum: 2.9,  meanRevert: 2.0,  gridAlpha: 0.8  },
  { date: "Feb 02", momentum: 3.8,  meanRevert: 2.3,  gridAlpha: 0.9  },
  { date: "Feb 03", momentum: 3.2,  meanRevert: 2.6,  gridAlpha: 1.0  },
  { date: "Feb 04", momentum: 4.5,  meanRevert: 2.9,  gridAlpha: 1.2  },
  { date: "Feb 05", momentum: 5.6,  meanRevert: 3.4,  gridAlpha: 1.3  },
  { date: "Feb 06", momentum: 5.0,  meanRevert: 3.8,  gridAlpha: 1.4  },
  { date: "Feb 07", momentum: 6.2,  meanRevert: 4.1,  gridAlpha: 1.6  },
  { date: "Feb 08", momentum: 7.4,  meanRevert: 4.6,  gridAlpha: 1.7  },
  { date: "Feb 09", momentum: 6.9,  meanRevert: 5.0,  gridAlpha: 1.8  },
  { date: "Feb 10", momentum: 8.1,  meanRevert: 5.4,  gridAlpha: 2.0  },
  { date: "Feb 11", momentum: 9.5,  meanRevert: 5.9,  gridAlpha: 2.2  },
  { date: "Feb 12", momentum: 8.8,  meanRevert: 6.4,  gridAlpha: 2.3  },
  { date: "Feb 13", momentum: 10.2, meanRevert: 6.8,  gridAlpha: 2.5  },
  { date: "Feb 14", momentum: 11.8, meanRevert: 7.2,  gridAlpha: 2.7  },
  { date: "Feb 15", momentum: 11.0, meanRevert: 7.6,  gridAlpha: 2.8  },
  { date: "Feb 16", momentum: 12.9, meanRevert: 7.9,  gridAlpha: 3.0  },
  { date: "Feb 17", momentum: 14.2, meanRevert: 8.3,  gridAlpha: 3.2  },
  { date: "Feb 18", momentum: 13.4, meanRevert: 8.6,  gridAlpha: 3.3  },
  { date: "Feb 19", momentum: 15.0, meanRevert: 8.8,  gridAlpha: 3.5  },
  { date: "Feb 20", momentum: 16.3, meanRevert: 9.0,  gridAlpha: 3.7  },
  { date: "Feb 21", momentum: 15.6, meanRevert: 9.1,  gridAlpha: 3.8  },
  { date: "Feb 22", momentum: 17.0, meanRevert: 9.2,  gridAlpha: 3.9  },
  { date: "Feb 23", momentum: 17.8, meanRevert: 9.2,  gridAlpha: 4.0  },
  { date: "Feb 24", momentum: 18.4, meanRevert: 9.2,  gridAlpha: 4.1  },
];
