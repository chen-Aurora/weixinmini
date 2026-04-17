const storage = require('../../services/storage');

Page({
  data: {
    activeTab: 'history',
    historyList: [],
    favoritesList: [],
  },

  onShow() {
    this.loadHistory();
    this.loadFavorites();
  },

  loadHistory() {
    const history = storage.getHistory();
    this.setData({ historyList: history });
  },

  loadFavorites() {
    const favorites = storage.getFavorites();
    this.setData({ favoritesList: favorites });
  },

  onTabChange(e) {
    const { tab } = e.currentTarget.dataset;
    this.setData({ activeTab: tab });
  },

  onItemClick(e) {
    const { name } = e.currentTarget.dataset;
    wx.navigateTo({
      url: `/pages/result/result?medicineName=${encodeURIComponent(name)}`,
    });
  },

  onDeleteItem(e) {
    const { id } = e.currentTarget.dataset;
    const { activeTab } = this.data;

    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          if (activeTab === 'history') {
            const history = storage.getHistory().filter((item) => item.id !== id);
            storage.setStorageSync('history', history);
            this.loadHistory();
          } else {
            const favorites = storage.getFavorites().filter((item) => item.id !== id);
            storage.setStorageSync('favorites', favorites);
            this.loadFavorites();
          }
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      },
    });
  },

  onClearHistory() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有历史记录吗？',
      success: (res) => {
        if (res.confirm) {
          storage.clearHistory();
          this.loadHistory();
          wx.showToast({ title: '已清空', icon: 'success' });
        }
      },
    });
  },

  formatTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();

    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
    if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`;

    return `${date.getMonth() + 1}月${date.getDate()}日`;
  },
});
