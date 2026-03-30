export default {
  setItem: (key: string, value: any) => {
    localStorage.setItem(key, JSON.stringify(value));
  },

  getItem: (key: string) => {
    const value = localStorage.getItem(key);
    if (value === null) {
      return null;
    }

    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  },

  removeItem: (key: string) => {
    localStorage.removeItem(key);
  },

  clearAll: () => {
    localStorage.clear();
  },
};
