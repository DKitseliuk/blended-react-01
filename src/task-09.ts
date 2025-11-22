interface Contrainer<T> {
  items: T[];
  addItem: (item: T) => void;
  getItem: (index: number) => T;
}

function getLastElement<T>(container: Contrainer<T>): T {
  return container.items[container.items.length - 1];
}

const numberContainer: Contrainer<number> = {
  items: [1, 2, 3],
  addItem(item) {
    this.items.push(item);
  },
  getItem(index) {
    return this.items[index];
  },
};

const stringContainer: Contrainer<string> = {
  items: ['one', 'two', 'three'],
  addItem(item) {
    this.items.push(item);
  },
  getItem(index) {
    return this.items[index];
  },
};

numberContainer.addItem(5);
console.log('task-09 -', numberContainer.getItem(2));
console.log('task-09 -', getLastElement(numberContainer));
console.log('task-09 -', getLastElement(stringContainer));
