
import './UserCard.css';

interface User {
  _id: string;
  username: string;
  email: string;
}


function UserCard(user: User) {
  return (
    <div className="user-card" key={user._id}>
      <h3>{user.username}</h3>
      <p>{user.email}</p>
    </div>
  );
}

export default UserCard
