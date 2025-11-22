interface User {
  username: string;
  age: number;
  isAdmin: boolean;
}

function fetchProfile(): Promise<User> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({ username: 'max_123', age: 28, isAdmin: true });
    }, 1000);
  });
}

fetchProfile().then(profile => console.log('task-16 -', profile));
