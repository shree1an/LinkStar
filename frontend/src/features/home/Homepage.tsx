import type { AxiosResponse } from 'axios';

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { users } from "../../shared/config/api";

import Navbar from '../../components/Navbar/Navbar.tsx';
import './Homepage.css';

interface User{
        _id: string;
        username: string;
        email: string;
}

interface UserResponse {
    message: string;
    users: any;
}

function Homepage(){

    const [userList, setUserList] = useState<User[]>([]);

    const [search, setSearch] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        users().then(
            (res: AxiosResponse<UserResponse>) => {
                setUserList(res.data.users)
            }
        )
    }, [])

    const handleLogout = () => {
        localStorage .clear()
        navigate('/');
    };

    // Handle search button click
    const handleSearch = () => {
        console.log("Searching for:", search);
        users(search)
            .then((res: AxiosResponse<{ users: User[] }>) => {
                console.log("Search result:", res.data);
                setUserList(res.data.users); 
            })
            .catch((err) => {
                console.error("Error searching users:", err);
            });
    };


    return(
        <>
        <Navbar />
        <div className="container">
            <h2>Homepage</h2>
            <button onClick={handleLogout}>Log out</button>

            {/* Search Section */}
            <div className="search-section">
                <input
                type="text"
                placeholder="Search by username"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                />
                <button onClick={handleSearch}>Search</button>
            </div>

            {/* User List */}
            <ul className="user-list">
                {userList?.length > 0 ? (
                userList.map((user) => (
                    <li key={user._id}>
                    <strong>{user.username}</strong> - {user.email}
                    </li>
                ))
                ) : (
                <li>No users found.</li>
                )}
            </ul>
        </div>
        </>
    );
}

export default Homepage