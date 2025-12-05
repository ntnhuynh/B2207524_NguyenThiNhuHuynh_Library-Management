import api from '@/services/api';

export default {
  namespaced: true,

  state: {
    borrowRequests: [],
    borrowHistory: [],
    penaltyStatistics: {},
    overdueReturns: [],
    currentOverdueBooks: [],
    libraryStatistics: {},
    loading: false,
    error: null
  },

  mutations: {
    SET_BORROW_REQUESTS(state, requests) {
      state.borrowRequests = requests;
    },
    SET_BORROW_HISTORY(state, history) {
      state.borrowHistory = history;
    },
    SET_PENALTY_STATISTICS(state, statistics) {
      state.penaltyStatistics = statistics;
    },
    SET_OVERDUE_RETURNS(state, returns) {
      state.overdueReturns = returns;
    },
    SET_CURRENT_OVERDUE_BOOKS(state, books) {
      state.currentOverdueBooks = books;
    },
    SET_LIBRARY_STATISTICS(state, statistics) {
      state.libraryStatistics = statistics;
    },
    SET_LOADING(state, status) {
      state.loading = status;
    },
    SET_ERROR(state, error) {
      state.error = error;
    },
    CLEAR_ERROR(state) {
      state.error = null;
    }
  },

  actions: {
    async fetchBorrowRequests({ commit }) {
      commit('SET_LOADING', true);
      try {
        const response = await api.get('/muonsach/admin/requests');
        const cleanedData = response.data.map(request => ({
          ...request,
          maDocGia: request.maDocGia || { hoLot: 'N/A', ten: '', maDocGia: 'N/A' },
          maSach: request.maSach || { tenSach: 'N/A', maSach: 'N/A' }
        }));
        commit('SET_BORROW_REQUESTS', cleanedData);
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.message || 'Có lỗi xảy ra');
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async fetchBorrowHistory({ commit }) {
      commit('SET_LOADING', true);
      try {
        const response = await api.get('/muonsach/history');
        commit('SET_BORROW_HISTORY', response.data);
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.message || 'Có lỗi xảy ra');
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async createBorrowRequest({ commit }, bookId) {
      commit('SET_LOADING', true);
      try {
        const response = await api.post('/muonsach/request', { maSach: bookId });
        return response.data;
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.message || 'Có lỗi xảy ra');
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async updateBorrowStatus({ commit }, { id, status }) {
      commit('SET_LOADING', true);
      try {
        const response = await api.put(`/muonsach/admin/requests/${id}`, { trangThai: status });
        return response.data;
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.message || 'Có lỗi xảy ra');
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async fetchPenaltyStatistics({ commit }) {
      commit('SET_LOADING', true);
      try {
        const response = await api.get('/muonsach/admin/penalty-statistics');
        commit('SET_PENALTY_STATISTICS', response.data);
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.message || 'Có lỗi xảy ra');
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async fetchOverdueReturns({ commit }) {
      commit('SET_LOADING', true);
      try {
        const response = await api.get('/muonsach/admin/overdue-returns');
        commit('SET_OVERDUE_RETURNS', response.data);
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.message || 'Có lỗi xảy ra');
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async fetchCurrentOverdueBooks({ commit }) {
      commit('SET_LOADING', true);
      try {
        const response = await api.get('/muonsach/admin/current-overdue');
        commit('SET_CURRENT_OVERDUE_BOOKS', response.data);
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.message || 'Có lỗi xảy ra');
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    async fetchLibraryStatistics({ commit }) {
      commit('SET_LOADING', true);
      try {
        const response = await api.get('/muonsach/admin/library-statistics');
        commit('SET_LIBRARY_STATISTICS', response.data);
      } catch (error) {
        commit('SET_ERROR', error.response?.data?.message || 'Có lỗi xảy ra');
        throw error;
      } finally {
        commit('SET_LOADING', false);
      }
    },

    clearError({ commit }) {
      commit('CLEAR_ERROR');
    }
  },

  getters: {
    allBorrowRequests: state => state.borrowRequests,
    borrowHistory: state => state.borrowHistory,
    penaltyStatistics: state => state.penaltyStatistics,
    overdueReturns: state => state.overdueReturns,
    currentOverdueBooks: state => state.currentOverdueBooks,
    libraryStatistics: state => state.libraryStatistics,
    isLoading: state => state.loading,
    error: state => state.error
  }
};
