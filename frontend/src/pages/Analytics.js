import React, { useEffect, useState } from 'react';
import { analyticsAPI } from '../utils/api';
import { CATEGORY_MAPPINGS, formatCurrency } from '../utils/constants';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const Analytics = () => {
  const [totals, setTotals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTotals = async () => {
      try {
        const res = await analyticsAPI.categoryTotals();
        setTotals(res.data);
      } catch (err) {
        console.error('Failed to fetch analytics', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTotals();
  }, []);

  const chartData = {
    labels: totals.map(t => t._id),
    datasets: [
      {
        data: totals.map(t => t.totalAmount),
        backgroundColor: totals.map(t => CATEGORY_MAPPINGS[t._id]?.color || '#95A5A6'),
        borderWidth: 0,
      }
    ]
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: 'right',
        labels: { color: '#cbd5e1' }
      }
    },
    cutout: '70%'
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 text-white pb-8">
      <h1 className="text-3xl font-bold mb-8">Analytics Deep Dive</h1>
      
      {loading ? (
        <div className="text-center py-20">Loading...</div>
      ) : totals.length === 0 ? (
        <div className="bg-slate-800 rounded-xl p-10 text-center text-slate-400">
          No data available for this month.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-700 flex flex-col items-center justify-center min-h-[400px]">
            <h2 className="text-xl font-semibold mb-6 w-full text-left">Category Distribution</h2>
            <div className="w-full max-w-sm">
              <Doughnut data={chartData} options={chartOptions} />
            </div>
          </div>

          <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-700">
            <h2 className="text-xl font-semibold mb-6">Exact Breakdown</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-700 text-slate-400">
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Transactions</th>
                    <th className="py-3 px-4 text-right">Total Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {totals.map((t, idx) => {
                    const Icon = CATEGORY_MAPPINGS[t._id]?.icon;
                    return (
                      <tr key={t._id} className={idx !== totals.length - 1 ? 'border-b border-slate-700/50' : ''}>
                        <td className="py-4 px-4 flex items-center space-x-3">
                          {Icon && <Icon style={{ color: CATEGORY_MAPPINGS[t._id]?.color }} size={20} />}
                          <span>{t._id}</span>
                        </td>
                        <td className="py-4 px-4">{t.count}</td>
                        <td className="py-4 px-4 text-right font-medium">{formatCurrency(t.totalAmount)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;
