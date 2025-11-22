import axios from 'axios';

interface Post {
  userId: string;
  id: string;
  title: string;
  body: string;
}

const fetchPosts = async (): Promise<Post[]> => {
  const response = await axios.get<Post[]>(
    'https://jsonplaceholder.typicode.com/posts'
  );
  return response.data;
};

function logThreePosts(posts: Post[]): void {
  console.log('task-20');
  for (let i = 0; i < 3; i++) {
    const post = posts[i];
    console.log(`Post №${i + 1}`);
    console.log('title:', post.title);
    console.log('body:', post.body);
  }
}

logThreePosts(await fetchPosts());
