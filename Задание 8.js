let Mykeys = new Map (
    [
      ['text', 'string'],
      [10, 'number'],
      ['', 'null'],
      [function() {}, 'function'],
      [false, 'boolean']
    ]);
    
    for (let [key, value] of Mykeys) {
      console.log(`Ключ: ${key}, Значение: ${value}`);
    }
    