interface Action {
  type: 'increment' | 'decrement';
}

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case 'increment':
      return state + 1;
    case 'decrement':
      return state - 1;
    default:
      return state;
  }
}

console.log('task-13 -', reducer(10, { type: 'increment' }));
console.log('task-13 -', reducer(10, { type: 'decrement' }));
