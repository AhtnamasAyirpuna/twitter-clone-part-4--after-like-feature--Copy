import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function ProfileEdit() {
    const [bio, setBio] = useState("");
    const [profilePic, setProfilePic] = useState(null);
    const navigate = useNavigate();
    const [message, setMessage] = useState("");

    const url =
        "https://175832dd-90fa-44eb-84b2-8a283f365570-00-14fzj9uhfh1kr.pike.replit.dev";

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('authToken');
        if (!token) {
            setMessage("No token found. Please log in again.");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("bio", bio);
            if (profilePic) {
                formData.append("profilePic", profilePic);
            }

            await axios.put(`${url}/profile/edit`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            setMessage("Profile updated successfully!");
            navigate("/profile");
        } catch (error) {
            console.error(error);
            setMessage("Failed to update profile. Please try again.");
        }
    };

    return (
        <div className="container mt-4">
            <h2>Edit Profile</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Bio</label>
                    <textarea
                        className="form-control"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label>Profile Picture</label>
                    <input
                        type="file"
                        className="form-control"
                        accept="image/*"
                        onChange={(e) => setProfilePic(e.target.files[0])}
                    />
                </div>

                <button className="btn btn-primary" type="submit">
                    Save Changes
                </button>
            </form>

            {message && <p className="mt-3">{message}</p>}
        </div>
    );
}
