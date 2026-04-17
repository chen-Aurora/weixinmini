Component({
  properties: {
    medicine: {
      type: Object,
      value: null,
    },
  },

  data: {
    activeSection: 'purpose',
  },

  methods: {
    onSectionChange(e) {
      const { section } = e.currentTarget.dataset;
      this.setData({ activeSection: section });
    },
  },
});
