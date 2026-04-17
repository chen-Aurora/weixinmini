const setStorageSync = (key, value) => {
  try {
    wx.setStorageSync(key, value);
    return true;
  } catch (e) {
    console.error('写入本地存储失败:', e);
    return false;
  }
};

const getStorageSync = (key) => {
  try {
    return wx.getStorageSync(key);
  } catch (e) {
    console.error('读取本地存储失败:', e);
    return null;
  }
};

const removeStorageSync = (key) => {
  try {
    wx.removeStorageSync(key);
    return true;
  } catch (e) {
    console.error('删除本地存储失败:', e);
    return false;
  }
};

const getHistory = () => {
  return getStorageSync('history') || [];
};

const addHistory = (medicineName) => {
  const history = getHistory();
  const newItem = {
    id: Date.now().toString(),
    medicineName,
    queryTime: new Date().getTime(),
  };
  history.unshift(newItem);
  if (history.length > 50) {
    history.pop();
  }
  setStorageSync('history', history);
  return history;
};

const clearHistory = () => {
  setStorageSync('history', []);
};

const getFavorites = () => {
  return getStorageSync('favorites') || [];
};

const toggleFavorite = (medicine) => {
  const favorites = getFavorites();
  const index = favorites.findIndex((item) => item.id === medicine.id);
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.unshift({
      ...medicine,
      queryTime: new Date().getTime(),
    });
  }
  setStorageSync('favorites', favorites);
  return favorites;
};

const isFavorite = (medicineId) => {
  const favorites = getFavorites();
  return favorites.some((item) => item.id === medicineId);
};

module.exports = {
  setStorageSync,
  getStorageSync,
  removeStorageSync,
  getHistory,
  addHistory,
  clearHistory,
  getFavorites,
  toggleFavorite,
  isFavorite,
};
