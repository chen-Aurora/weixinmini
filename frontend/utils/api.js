const { request } = require('./request');

const API = {
  analyzeMedicine: (data) => {
    return request({
      url: '/api/medicine/analyze',
      method: 'POST',
      data,
    });
  },

  getHistory: (userId) => {
    return request({
      url: `/api/history?userId=${userId}`,
      method: 'GET',
    });
  },

  deleteHistory: (data) => {
    return request({
      url: '/api/history',
      method: 'DELETE',
      data,
    });
  },

  clearHistory: (data) => {
    return request({
      url: '/api/history/clear',
      method: 'DELETE',
      data,
    });
  },

  toggleFavorite: (data) => {
    return request({
      url: '/api/favorite/toggle',
      method: 'POST',
      data,
    });
  },

  getFavorites: (userId) => {
    return request({
      url: `/api/favorite/list?userId=${userId}`,
      method: 'GET',
    });
  },
};

module.exports = API;
