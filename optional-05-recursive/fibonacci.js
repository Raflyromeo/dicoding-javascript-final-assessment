function fibonacci(n) {
  function fibValue(num) {
    if (num === 0) {
      return 0;
    }
    if (num === 1) {
      return 1;
    }
    return fibValue(num - 1) + fibValue(num - 2);
  }

  const result = [];
  for (let i = 0; i <= n; i++) {
    result.push(fibValue(i));
  }

  return result;
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
