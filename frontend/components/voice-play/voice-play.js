Component({
  properties: {
    text: {
      type: String,
      value: '',
    },
    speed: {
      type: Number,
      value: 1.0,
    },
    volume: {
      type: Number,
      value: 1.0,
    },
  },

  data: {
    isPlaying: false,
  },

  methods: {
    onPlay() {
      if (this.data.isPlaying) {
        this.onPause();
        return;
      }

      const { text, speed, volume } = this.data;
      if (!text) {
        wx.showToast({ title: '无播放内容', icon: 'none' });
        return;
      }

      this.setData({ isPlaying: true });
      wx.showToast({ title: '语音播放中', icon: 'none' });
    },

    onPause() {
      this.setData({ isPlaying: false });
      wx.stopVoice();
    },

    onStop() {
      this.setData({ isPlaying: false });
      wx.stopVoice();
    },
  },
});
