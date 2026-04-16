// pages/settings/settings.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    // 自动模式设置
    fanAutoMode: false,
    lightAutoMode: false,
    // 温度阈值设置
    tempHighThreshold: 28,
    // 湿度阈值设置
    humiHighThreshold: 70,
    // 光照度阈值设置
    lightLowThreshold: 100,
    lightHighThreshold: 500
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadSettings();
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.loadSettings();
  },

  /**
   * 加载保存的设置
   */
  loadSettings() {
    const fanAutoMode = wx.getStorageSync('fanAutoMode');
    const lightAutoMode = wx.getStorageSync('lightAutoMode');
    const tempHighThreshold = wx.getStorageSync('tempHighThreshold');
    const humiHighThreshold = wx.getStorageSync('humiHighThreshold');
    const lightLowThreshold = wx.getStorageSync('lightLowThreshold');
    const lightHighThreshold = wx.getStorageSync('lightHighThreshold');

    if (fanAutoMode !== '') {
      this.setData({
        fanAutoMode: fanAutoMode
      });
    }

    if (lightAutoMode !== '') {
      this.setData({
        lightAutoMode: lightAutoMode
      });
    }

    if (tempHighThreshold !== '') {
      this.setData({
        tempHighThreshold: tempHighThreshold
      });
    }

    if (humiHighThreshold !== '') {
      this.setData({
        humiHighThreshold: humiHighThreshold
      });
    }

    if (lightLowThreshold !== '') {
      this.setData({
        lightLowThreshold: lightLowThreshold
      });
    }

    if (lightHighThreshold !== '') {
      this.setData({
        lightHighThreshold: lightHighThreshold
      });
    }
  },

  /**
   * 温度高于阈值变化
   */
  onTempHighThresholdChange(e) {
    this.setData({
      tempHighThreshold: e.detail.value
    });
  },

  /**
   * 湿度高于阈值变化
   */
  onHumiHighThresholdChange(e) {
    this.setData({
      humiHighThreshold: e.detail.value
    });
  },

  /**
   * 风扇自动模式切换
   */
  onFanAutoModeChange(e) {
    this.setData({
      fanAutoMode: e.detail.value
    });
  },

  /**
   * 灯光自动模式切换
   */
  onLightAutoModeChange(e) {
    this.setData({
      lightAutoMode: e.detail.value
    });
  },

  /**
   * 光照度低于阈值变化
   */
  onLightLowThresholdChange(e) {
    this.setData({
      lightLowThreshold: e.detail.value
    });
  },

  /**
   * 光照度高于阈值变化
   */
  onLightHighThresholdChange(e) {
    this.setData({
      lightHighThreshold: e.detail.value
    });
  },

  /**
   * 保存设置
   */
  saveSettings() {
    wx.setStorageSync('fanAutoMode', this.data.fanAutoMode);
    wx.setStorageSync('lightAutoMode', this.data.lightAutoMode);
    wx.setStorageSync('tempHighThreshold', this.data.tempHighThreshold);
    wx.setStorageSync('humiHighThreshold', this.data.humiHighThreshold);
    wx.setStorageSync('lightLowThreshold', this.data.lightLowThreshold);
    wx.setStorageSync('lightHighThreshold', this.data.lightHighThreshold);

    wx.showToast({
      title: '设置保存成功',
      icon: 'success',
      duration: 2000
    });
  }
})