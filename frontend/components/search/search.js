Component({
  properties: {
    placeholder: {
      type: String,
      value: '请输入药品名称',
    },
    value: {
      type: String,
      value: '',
    },
  },

  data: {
    inputFocus: false,
  },

  methods: {
    onInput(e) {
      this.setData({ value: e.detail.value });
      this.triggerEvent('change', { value: e.detail.value });
    },

    onConfirm() {
      this.triggerEvent('search', { value: this.data.value });
    },

    onClear() {
      this.setData({ value: '' });
      this.triggerEvent('change', { value: '' });
    },

    onFocus() {
      this.setData({ inputFocus: true });
    },

    onBlur() {
      this.setData({ inputFocus: false });
    },
  },
});
