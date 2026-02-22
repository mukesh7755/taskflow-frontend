import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

export default function ProfileModal({ user, onClose, onUpdate }) {
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio || "");
  const [image, setImage] = useState(user.profileImage || "");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setLoading(true);

    try {
      const res = await API.put("/auth/profile", {
        name,
        bio,
        profileImage: image,
      });

      toast.success("Profile updated successfully");

      // Update parent state
      onUpdate(res.data);

      // Update localStorage user
      const storedUser = JSON.parse(localStorage.getItem("user"));
      const updatedUser = { ...storedUser, ...res.data };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      onClose();
    } catch {
      toast.error("Failed to update profile");
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-96 shadow-lg space-y-4">
        <h2 className="text-lg font-semibold">Edit Profile</h2>

        {/* Name */}
        <input
          type="text"
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Bio */}
        <textarea
          placeholder="Write your bio..."
          className="w-full border p-2 rounded"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        {/* Upload Photo */}
        <input type="file" onChange={handleImageChange} />

        {image && (
          <img
            src={image}
            alt="preview"
            className="h-20 w-20 rounded-full object-cover"
          />
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button onClick={onClose} className="text-gray-600">
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
