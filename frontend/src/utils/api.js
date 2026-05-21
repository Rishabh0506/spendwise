import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

export const expenseAPI = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);
    if (filters.limit) params.append('limit', filters.limit);
    
    const res = await api.get(`/expenses?${params.toString()}`);
    return res.data;
  },
  create: async (data) => {
    const res = await api.post('/expenses', data);
    return res.data;
  },
  update: async (id, data) => {
    const res = await api.put(`/expenses/${id}`, data);
    return res.data;
  },
  delete: async (id) => {
    const res = await api.delete(`/expenses/${id}`);
    return res.data;
  }
};

export const budgetAPI = {
  getAll: async () => {
    const res = await api.get('/budgets');
    return res.data;
  },
  save: async (data) => {
    const res = await api.post('/budgets', data);
    return res.data;
  },
  delete: async (id) => {
    const res = await api.delete(`/budgets/${id}`);
    return res.data;
  }
};

export const analyticsAPI = {
  categoryTotals: async (month, year) => {
    const params = new URLSearchParams();
    if (month !== undefined) params.append('month', month);
    if (year !== undefined) params.append('year', year);
    
    const res = await api.get(`/analytics/category-totals?${params.toString()}`);
    return res.data;
  },
  monthlyTrend: async (months) => {
    const params = new URLSearchParams();
    if (months !== undefined) params.append('months', months);
    
    const res = await api.get(`/analytics/monthly-trend?${params.toString()}`);
    return res.data;
  },
  budgetStatus: async () => {
    const res = await api.get('/analytics/budget-status');
    return res.data;
  },
  insights: async () => {
    const res = await api.get('/analytics/insights');
    return res.data;
  }
};
