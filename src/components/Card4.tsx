import { useQuery } from '@tanstack/react-query';
import createUsersQueryOptions from '../queryOptions/createUsersQueryOptions';
import createPostByIdQueryOptions from '../queryOptions/createPostByIdQueryOptions';
import Loading from '../assets/Loading.svg?react';

export default function Card() {
  const { data: users } = useQuery(createUsersQueryOptions());

  const randomId = Math.floor(Math.random() * users?.length);
  const { data: posts, isPending } = useQuery({
    ...createPostByIdQueryOptions(randomId),
    enabled: !!users,
  });

  return (
    <div className='p-4 border-blue-500 border-2'>
      <h1 className='text-blue-500 text-5xl mb-2'>CARD</h1>
      {isPending ? <Loading /> : JSON.stringify(posts)}
    </div>
  );
}
