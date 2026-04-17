Component({
  properties: {},

  data: {
    isRecording: false,
  },

  methods: {
    onStartRecord() {
      this.setData({ isRecording: true });
      wx.showToast({ title: '正在录音...', icon: 'none' });
    },

    onStopRecord() {
      this.setData({ isRecording: false });
      wx.showToast({ title: '语音识别中...', icon: 'none' });
    },
  },
});
