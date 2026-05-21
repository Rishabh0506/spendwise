import React, { useEffect, useState } from 'react';
import { analyticsAPI } from '../utils/api';
import { formatCurrency, MONTH_NAMES } from '../utils/constants';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { TrendingUp, AlertCircle, CheckCircle, Info } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const Dashboard = ({ navigateToAnalytics }) => {
  const currentDate = new Date();
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());

  const [loading, setLoading] = useState(true);
  const [totals, setTotals] = useState([]);
  const [trend, setTrend] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const [totalsRes, trendRes, budgetRes, insightsRes] = await Promise.all([
          analyticsAPI.categoryTotals(selectedMonth, selectedYear),
          analyticsAPI.monthlyTrend(6),
          analyticsAPI.budgetStatus(),
          analyticsAPI.insights()
        ]);
        setTotals(totalsRes.data || []);
        setTrend(trendRes.data || []);
        setBudgets(budgetRes.data || []);
        setInsights(insightsRes.data?.insights || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [selectedMonth, selectedYear]);

  // Calculations
  const totalSpendThisMonth = totals.reduce((acc, curr) => acc + curr.totalAmount, 0);
  let highestCategory = { _id: 'None', totalAmount: 0 };
  if (totals.length > 0) {
    highestCategory = totals.reduce((prev, current) => (prev.totalAmount > current.totalAmount) ? prev : current);
  }

  // Aggregate Budget
  const totalBudgetLimit = budgets.reduce((acc, b) => acc + b.monthlyLimit, 0);
  const totalBudgetSpent = budgets.reduce((acc, b) => acc + b.spent, 0);
  const totalBudgetRemaining = totalBudgetLimit - totalBudgetSpent;
  const totalBudgetPct = totalBudgetLimit > 0 ? Math.min((totalBudgetSpent / totalBudgetLimit) * 100, 100) : 0;

  // Chart Data
  const chartData = {
    labels: trend.map(t => `${MONTH_NAMES[t._id.month - 1].substring(0, 3)} ${t._id.year}`),
    datasets: [
      {
        label: 'Spending',
        data: trend.map(t => t.totalAmount),
        backgroundColor: '#3b82f6',
        borderRadius: 4
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
      x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
    },
    plugins: { legend: { display: false } }
  };

  // Year Options (last 5 years)
  const yearOptions = Array.from({length: 5}, (_, i) => currentDate.getFullYear() - i);

  return (
    <div className="max-w-7xl mx-auto space-y-6 text-white pb-10">
      
      {/* Header & Filter */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-sm">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-slate-400 mt-1">Your financial overview</p>
        </div>
        <div className="flex space-x-3 mt-4 md:mt-0">
          <select 
            value={selectedMonth} 
            onChange={e => setSelectedMonth(Number(e.target.value))}
            className="bg-slate-700 border border-slate-600 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          >
            {MONTH_NAMES.map((m, i) => (
              <option key={m} value={i + 1}>{m}</option>
            ))}
          </select>
          <select 
            value={selectedYear} 
            onChange={e => setSelectedYear(Number(e.target.value))}
            className="bg-slate-700 border border-slate-600 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
          >
            {yearOptions.map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-400">Loading your data...</div>
      ) : totals.length === 0 && trend.length === 0 ? (
        <div className="bg-slate-800 rounded-xl p-16 text-center border border-slate-700 shadow-sm">
          <h2 className="text-xl font-semibold mb-2">No activity found</h2>
          <p className="text-slate-400">You haven't recorded any expenses for this period.</p>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex flex-col justify-center shadow-sm hover:border-slate-600 transition">
              <span className="text-slate-400 font-medium mb-1 flex items-center space-x-2">
                <TrendingUp size={18} className="text-blue-400" />
                <span>Total Spend</span>
              </span>
              <span className="text-3xl font-bold">{formatCurrency(totalSpendThisMonth)}</span>
            </div>
            
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex flex-col justify-center shadow-sm hover:border-slate-600 transition">
              <span className="text-slate-400 font-medium mb-1">Highest Category</span>
              <span className="text-2xl font-bold truncate">{highestCategory._id}</span>
              <span className="text-sm text-slate-500 mt-1">{formatCurrency(highestCategory.totalAmount)}</span>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex flex-col justify-center shadow-sm hover:border-slate-600 transition">
              <span className="text-slate-400 font-medium mb-1">Total Budget (Current Month)</span>
              <div className="flex justify-between items-end mb-2">
                <span className="text-2xl font-bold">{formatCurrency(totalBudgetSpent)}</span>
                <span className="text-sm text-slate-500">/ {formatCurrency(totalBudgetLimit)}</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-2 rounded-full ${totalBudgetPct >= 100 ? 'bg-red-500' : totalBudgetPct >= 80 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                  style={{ width: `${totalBudgetPct}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 lg:col-span-2 shadow-sm hover:border-slate-600 transition">
              <h3 className="text-xl font-bold mb-6">6-Month Trend</h3>
              <div className="h-72">
                <Bar data={chartData} options={chartOptions} />
              </div>
            </div>

            {/* Smart Insights */}
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex flex-col shadow-sm hover:border-slate-600 transition">
              <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
                <Info size={20} className="text-purple-400" />
                <span>Smart Insights</span>
              </h3>
              <div className="space-y-4 flex-1">
                {insights.length > 0 ? (
                  insights.map((msg, idx) => (
                    <div key={idx} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600/50 flex items-start space-x-3">
                      <div className="mt-0.5 text-blue-400">•</div>
                      <p className="text-slate-300 text-sm leading-relaxed">{msg}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-slate-400 text-sm">No insights available right now.</div>
                )}
              </div>
              {navigateToAnalytics && (
                <button 
                  onClick={navigateToAnalytics}
                  className="mt-6 w-full py-2 bg-slate-700 hover:bg-slate-600 text-blue-400 font-medium rounded-lg transition-colors border border-slate-600"
                >
                  Explore All Insights
                </button>
              )}
            </div>
          </div>

          {/* Budget Status List */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-sm hover:border-slate-600 transition">
            <h3 className="text-xl font-bold mb-6">Budget Health (Current Month)</h3>
            {budgets.length === 0 ? (
              <p className="text-slate-400">No budgets set.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {budgets.map(b => (
                  <div key={b.category} className="bg-slate-700/30 p-4 rounded-lg border border-slate-600/30">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">{b.category}</span>
                      {b.alert === 'exceeded' ? (
                        <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded flex items-center space-x-1 font-medium">
                          <AlertCircle size={12} /><span>Exceeded</span>
                        </span>
                      ) : b.alert === 'warning' ? (
                        <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded font-medium">Warning</span>
                      ) : (
                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded flex items-center space-x-1 font-medium">
                          <CheckCircle size={12} /><span>On Track</span>
                        </span>
                      )}
                    </div>
                    <div className="w-full bg-slate-600 rounded-full h-1.5 mb-2">
                      <div 
                        className={`h-1.5 rounded-full ${b.alert === 'exceeded' ? 'bg-red-500' : b.alert === 'warning' ? 'bg-yellow-500' : 'bg-green-500'}`} 
                        style={{ width: `${Math.min(b.percentage, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-slate-400 font-medium">
                      <span>{formatCurrency(b.spent)}</span>
                      <span>{formatCurrency(b.monthlyLimit)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
