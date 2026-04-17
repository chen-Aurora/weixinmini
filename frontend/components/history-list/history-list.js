Component({
  properties: {
    list: {
      type: Array,
      value: [],
    },
    showFavorite: {
      type: Boolean,
      value: false,
    },
  },

  methods: {
    onItemClick(e) {
      const { item } = e.currentTarget.dataset;
      this.triggerEvent('itemclick', { item });
    },

    onDeleteItem(e) {
      const { item } = e.currentTarget.dataset;
      this.triggerEvent('deleteitem', { item });
    },
  },
});
