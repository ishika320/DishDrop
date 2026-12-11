import React from "react";
import "./profile.css";
import { useParams } from "react-router-dom";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const Profile = () => {

  const { id } = useParams();
  const [profile, setProfile] = React.useState(null);
  const [videos, setVideos] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (!id) return;

    setLoading(true);
    setError("");

    axios
      .get(`${API_URL}/api/food-partner/${id}`, { withCredentials: true })
      .then((response) => {
        setProfile(response.data.foodPartner);
        setVideos(response.data.foodPartner.foodItems || []);
      })
      .catch((err) => {
        console.error('Failed to fetch profile:', err);
        setError(err?.response?.data?.message || 'Unable to load this store');
      })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <main className="profile-page">
      <div className="profile-container">
        <aside className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar" aria-hidden>{profile?.name?.slice(0,1) || 'P'}</div>
            <div className="profile-info">
              <h2 className="profile-business">
                {loading ? 'Loading store…' : (profile?.name || 'Store unavailable')}
              </h2>
              <p className="profile-address">
                {loading ? '' : (profile?.address || '')}
              </p>
              {error && <p className="profile-address">{error}</p>}
              {profile && (
                <div className="profile-contact">
                  {profile.contactName && <div>Contact: {profile.contactName}</div>}
                  {profile.phone && <div>Phone: {profile.phone}</div>}
                  {profile.email && <div>Email: {profile.email}</div>}
                </div>
              )}
            </div>
          </div>

          <div className="profile-stats">
            <div className="profile-stat">
              <span className="stat-number">{videos.length}</span>
              <span className="stat-label">Meals</span>
            </div>
            <div className="profile-stat">
              <span className="stat-number">{profile?._id ? '—' : ''}</span>
              <span className="stat-label">Followers</span>
            </div>
            <div className="profile-stat">
              <span className="stat-number">{profile?.phone ? 'Contact' : '-'}</span>
              <span className="stat-label">Contact</span>
            </div>
          </div>
        </aside>

        <section className="profile-card">
          <h3 style={{margin:'0 0 12px 0'}}>Listings</h3>
          <div className="profile-grid">
            {videos.map((video) => (
              <div key={video._id} className="profile-video">
                <video src={video.video} muted controls playsInline />
                <div className="video-meta">
                  <div className="video-name">{video.name}</div>
                  {video.description && <div className="video-desc">{video.description}</div>}
                </div>
              </div>
            ))}
            {!loading && !error && videos.length === 0 && <div style={{padding:20,color:'#374151'}}>No listings yet.</div>}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Profile;

