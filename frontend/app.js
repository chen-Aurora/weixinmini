App({
  globalData: {
    userInfo: null,
    serverUrl: 'http://192.168.1.5:3000',
    settings: {
      voiceSpeed: 1.0,
      voiceVolume: 1.0,
    },
  },
  onLaunch() {
    try {
      const settings = wx.getStorageSync('settings');
      if (settings) {
        this.globalData.settings = { ...this.globalData.settings, ...settings };
      }
    } catch (e) {
      console.error('读取本地设置失败:', e);
    }
  },
});
