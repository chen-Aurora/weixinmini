Page({
  data: {
    searchValue: '',
    isLoading: false,
    recentHistory: [],
  },

  onShow() {
    this.loadRecentHistory();
  },

  loadRecentHistory() {
    const storage = require('../../services/storage');
    const history = storage.getHistory().slice(0, 5);
    this.setData({ recentHistory: history });
  },

  onInputChange(e) {
    this.setData({ searchValue: e.detail.value });
  },

  onSearch() {
    const { searchValue } = this.data;
    if (!searchValue.trim()) {
      wx.showToast({
        title: '请输入药品名称',
        icon: 'none',
      });
      return;
    }

    this.setData({ isLoading: true });
    const storage = require('../../services/storage');
    storage.addHistory(searchValue.trim());

    wx.navigateTo({
      url: `/pages/result/result?medicineName=${encodeURIComponent(searchValue.trim())}`,
    });

    this.setData({ isLoading: false });
  },

  onHistoryItemTap(e) {
    const { name } = e.currentTarget.dataset;
    this.setData({ searchValue: name }, () => {
      this.onSearch();
    });
  },

  onVoiceInput() {
    wx.showToast({
      title: '语音输入功能开发中',
      icon: 'none',
    });
  },

  onScanCode() {
    wx.scanCode({
      success: (res) => {
        this.setData({ searchValue: res.result }, () => {
          this.onSearch();
        });
      },
      fail: () => {
        wx.showToast({
          title: '扫码失败',
          icon: 'none',
        });
      },
    });
  },
});
