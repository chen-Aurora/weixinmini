const storage = require('../../services/storage');
const app = getApp();

Page({
  data: {
    voiceSpeed: 1.0,
    voiceVolume: 1.0,
  },

  onLoad() {
    this.loadSettings();
  },

  loadSettings() {
    const settings = app.globalData.settings;
    this.setData({
      voiceSpeed: settings.voiceSpeed,
      voiceVolume: settings.voiceVolume,
    });
  },

  onSpeedChange(e) {
    const speed = parseFloat(e.detail.value);
    this.setData({ voiceSpeed: speed });
    app.globalData.settings.voiceSpeed = speed;
    storage.setStorageSync('settings', app.globalData.settings);
  },

  onVolumeChange(e) {
    const volume = parseFloat(e.detail.value);
    this.setData({ voiceVolume: volume });
    app.globalData.settings.voiceVolume = volume;
    storage.setStorageSync('settings', app.globalData.settings);
  },

  onShowGuide() {
    wx.showModal({
      title: '使用指南',
      content: '1. 在首页输入药品名称或缩写\n2. 点击查询按钮或扫码识别\n3. 查看药品详细信息\n4. 可收藏常用药品\n5. 支持语音播放功能',
      showCancel: false,
    });
  },

  onClearCache() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除所有本地缓存吗？',
      success: (res) => {
        if (res.confirm) {
          storage.clearHistory();
          storage.setStorageSync('favorites', []);
          wx.showToast({ title: '已清除', icon: 'success' });
        }
      },
    });
  },

  onShowAbout() {
    wx.showModal({
      title: '关于我们',
      content: '怎么吃-AI智能助手 v1.0.0\n\n通过AI技术为您提供专业的药品使用指南，帮助您安全用药。\n\n技术支持请联系：support@example.com',
      showCancel: false,
    });
  },
});
