interface Address {
  city: string;
}

interface User {
  name: string;
  address?: Address;
}

const user1: User = {
  name: 'Alice',
  address: {
    city: 'Kyiv',
  },
};

const user2: User = {
  name: 'Bob',
};

console.log('task-06 -', user1.address?.city);
console.log('task-06 -', user2.address?.city);
