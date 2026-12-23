// Kênh sự kiện dùng chung. Phát đồng bộ, hàm nghe chạy theo thứ tự đăng ký.
export function createEvents() {
  const listeners = new Map();
  return {
    on(name, fn) {
      if (!listeners.has(name)) listeners.set(name, []);
      listeners.get(name).push(fn);
      return () => {
        const list = listeners.get(name);
        const i = list.indexOf(fn);
        if (i >= 0) list.splice(i, 1);
      };
    },
    emit(name, data = {}) {
      const list = listeners.get(name);
      if (!list) return;
      for (const fn of [...list]) fn(data);
    },
  };
}
