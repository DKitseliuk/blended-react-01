interface User {
  id: number;
  name: string;
}

const users = ['alice', 'bob', 'charlie'];

function toUserObjects(users: string[]): User[] {
  return users.map((name, index) => ({ name, id: index + 1 }));
}

console.log('task-10 -', toUserObjects(users));
