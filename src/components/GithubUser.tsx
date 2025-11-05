import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type UserData = {
  login: string;
  avatar_url: string;
  html_url: string;
};

export function GithubUser() {
  const { username } = useParams<{ username: string }>();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!username) return;
    fetch(`https://api.github.com/users/${username}`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, [username]);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <img src={user?.avatar_url} alt={user?.login} width={80} />
      <h2>{user?.login}</h2>
      <a href={user?.html_url}>GitHub Profile</a>
    </div>
  );
}
