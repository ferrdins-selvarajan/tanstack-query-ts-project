import { queryOptions } from '@tanstack/react-query';

export default function createPostByIdQueryOptions(id: number) {
  return queryOptions({
    queryKey: ['posts', id],
    queryFn: () => getPostById(id),
  });
}

const getPostById = async (id: number): Promise<Post> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
  );
  return response.json();
};

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};
