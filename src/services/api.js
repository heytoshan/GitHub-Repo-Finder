const BASE_URL = 'https://api.github.com/users';

export async function fetchUser(username) {
  const res = await fetch(`${BASE_URL}/${username}`);
  if (!res.ok) {
    if (res.status === 404) throw new Error('User not found');
    throw new Error('Failed to fetch user');
  }
  return res.json();
}

export async function fetchRepos(username) {
  // Fetch top 10 repos sorted by updated time
  const res = await fetch(`${BASE_URL}/${username}/repos?per_page=10&sort=updated`);
  if (!res.ok) throw new Error('Failed to fetch repositories');
  return res.json();
}
