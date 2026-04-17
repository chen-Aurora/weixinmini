const API = require('../../utils/api');
const app = getApp();

Page({
  data: {
    medicineName: '',
    medicine: null,
    isLoading: true,
    isFavorite: false,
    isPlaying: false,
  },

  onLoad(options) {
    const medicineName = decodeURIComponent(options.medicineName || '');
    if (medicineName) {
      this.setData({ medicineName });
      this.analyzeMedicine(medicineName);
    }
  },

  async analyzeMedicine(medicineName) {
    try {
      this.setData({ isLoading: true });
      const userId = app.globalData.userInfo?.id || '';
      const res = await API.analyzeMedicine({ medicineName, userId });
      this.setData({
        medicine: res.data.medicine,
        isLoading: false,
      });
      wx.setNavigationBarTitle({ title: res.data.medicine.name });
    } catch (error) {
      this.setData({ isLoading: false });
      wx.showToast({
        title: error.message || '分析失败',
        icon: 'none',
      });
    }
  },

  onToggleFavorite() {
    const storage = require('../../services/storage');
    const { medicine } = this.data;
    if (!medicine) return;

    const medicineData = { id: medicine._id || Date.now().toString(), ...medicine };
    storage.toggleFavorite(medicineData);
    this.setData({ isFavorite: !this.data.isFavorite });

    wx.showToast({
      title: this.data.isFavorite ? '已收藏' : '已取消收藏',
      icon: 'success',
    });
  },

  onPlayVoice() {
    const { medicine } = this.data;
    if (!medicine) return;

    const text = `药品名称：${medicine.name}。用途：${medicine.purpose}。服用方法：${medicine.dosage}。副作用：${medicine.sideEffects}。搭配建议：${medicine['搭配建议']}。使用禁忌：${medicine.contraindications}`;

    if (this.data.isPlaying) {
      wx.stopVoice();
      this.setData({ isPlaying: false });
    } else {
      this.setData({ isPlaying: true });
      wx.startVoice({ text });
    }
  },

  onShareAppMessage() {
    const { medicine } = this.data;
    return {
      title: `药品指南 - ${medicine?.name || '怎么吃-AI智能助手'}`,
      path: `/pages/result/result?medicineName=${encodeURIComponent(this.data.medicineName)}`,
    };
  },
});
