import api from "@/services/api";

export default {
  namespaced: true,

  state: {
    authors: [],
    loading: false,
    error: null
  },

  mutations: {
    SET_AUTHORS(state, authors) {
      state.authors = authors;
    },
    SET_LOADING(state, status) {
      state.loading = status;
    },
    SET_ERROR(state, error) {
      state.error = error;
    }
  },

  actions: {
    async fetchAuthors({ commit }) {
      try {
        commit("SET_LOADING", true);
        const res = await api.get("/tacgia");
        commit("SET_AUTHORS", res.data);
      } catch (e) {
        commit("SET_ERROR", e.message);
      } finally {
        commit("SET_LOADING", false);
      }
    },

    async createAuthor({ commit }, authorData) {
      try {
        const res = await api.post("/tacgia", authorData);
        return res.data;
      } catch (e) {
        commit("SET_ERROR", e.message);
        throw e;
      }
    },

    async updateAuthor({ commit }, { id, authorData }) {
      try {
        const res = await api.put(`/tacgia/${id}`, authorData);
        return res.data;
      } catch (e) {
        commit("SET_ERROR", e.message);
        throw e;
      }
    },

    async deleteAuthor({ commit }, id) {
      try {
        await api.delete(`/tacgia/${id}`);
      } catch (e) {
        commit("SET_ERROR", e.message);
        throw e;
      }
    }
  },

  getters: {
    allAuthors: s => s.authors,
    isLoading: s => s.loading,
    error: s => s.error
  }
};
