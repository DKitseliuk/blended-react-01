interface UserProps {
  name: string;
  age: number;
}

interface User {
  name: string;
  age: number;
  isAdmin: boolean;
}

function createUser({ name, age }: UserProps): User {
  return {
    name,
    age,
    isAdmin: false,
  };
}

console.log('task-05 -', createUser({ name: 'Alice', age: 30 }));
