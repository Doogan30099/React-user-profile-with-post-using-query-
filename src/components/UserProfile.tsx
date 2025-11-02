import { useQuery } from "@tanstack/react-query";
import axios from "axios";


const fetchUserProfile = async (userId: number) => {
  const response = await axios.get(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );
  return response.data;
};

const UserProfile = ({ userId }: { userId: number }) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUserProfile(userId),
    enabled: !!userId,
  });

  if (isLoading) return <p>Loading user profile...</p>;
  if (isError)
    return <p>Error fetching user profile: {(error as Error)?.message}</p>;

  return (
    <div>
      <h1>{data?.name}</h1>
      <p>{data?.email}</p>
      <p>{data?.address.city}</p>
    </div>
  );
};

export default UserProfile;