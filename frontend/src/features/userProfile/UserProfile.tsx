import type { AxiosResponse } from 'axios';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Navbar from '../../components/Navbar/Navbar.tsx';
import { getUserProfile, updateUserProfile } from '../../shared/config/api'; // you'll need to add these API functions
import './UserProfile.css';

interface Profile {
  username: string;
  email: string;
  number?: string;
}

function UserProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<Profile>({
    username: '',
    email: '',
    number: '',
  });
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    getUserProfile()
      .then((res: AxiosResponse<Profile>) => {
        setProfile(res.data);
        setFormData(res.data);
      })
      .catch((err) => {
        console.error('Error fetching profile:', err);
        setError('Failed to load profile');
      });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    updateUserProfile(formData)
      .then((res: AxiosResponse<Profile>) => {
        setProfile(res.data);
        setEditMode(false);
        setError(null);
      })
      .catch((err) => {
        console.error('Error updating profile:', err);
        setError('Failed to update profile');
      });
  };

  if (error) return <p className="error-message">{error}</p>;
  if (!profile) return <p>Loading profile...</p>;

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>User Profile</h2>

        {editMode ? (
          <div className="profile-form">
            <label>
              Username:
              <input
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
            </label>
            <label>
              Email:
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />
            </label>
            <label>
              Phone:
              <input
                name="number"
                value={formData.number || ''}
                onChange={handleChange}
              />
            </label>
            <button onClick={handleSave}>Save</button>
            <button onClick={() => setEditMode(false)}>Cancel</button>
          </div>
        ) : (
          <div className="profile-info">
            <p>
              <strong>Username:</strong> {profile.username}
            </p>
            <p>
              <strong>Email:</strong> {profile.email}
            </p>
            <p>
              <strong>Phone:</strong> {profile.number || 'N/A'}
            </p>
            <button onClick={() => setEditMode(true)}>Edit Profile</button>
          </div>
        )}
      </div>
    </>
  );
}

export default UserProfile;
