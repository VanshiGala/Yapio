import { useAuthStore } from "../store/useAuthStore";
import { useState, useRef } from "react";
import { CameraIcon } from "lucide-react"

function Profile() {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();

  const [previewImage, setPreviewImage] = useState<string | null>(null); //temporary img preview before saving it to backend
  //initialise form fields
  const [formData, setFormData] = useState({
    fullName: authUser?.fullName || "",
    email: authUser?.email || "",
    //bio: authUser?.bio || "",
    profilePic: authUser?.profilePic || "",
  });

  const fileInputRef = useRef<HTMLInputElement>(null); //trigger file I/P programmatically ; avoid unnecessary re-render

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];//user selected file
    if (file) {
      const reader = new FileReader(); //read files from user's system
      reader.onloadend = () => { //run when file reading is complete
        const result = reader.result as string; //contains Base64 encoded image
        setPreviewImage(result);
        setFormData((prev) => ({ ...prev, profilePic: result }));
      };
      reader.readAsDataURL(file); //converts to Base64
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile(formData); // calling backend update()
  };

  const avatarSrc = previewImage || formData.profilePic || "https://via.placeholder.com/150?text=User";

  return (
    <div className="min-h-screen bg-gray-950 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Edit Profile</h1>

        <form onSubmit={handleSubmit} className="bg-white  shadow-lg rounded-xl p-8">
          {/* Avatar Section */}
          <div className="flex flex-col items-center mb-10">
            <div className="relative group">
              <img
                src={avatarSrc}
                alt="Profile"
                className="w-40 h-40 rounded-full object-cover border-4 border-gray-200"
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <CameraIcon className="w-10 h-10 text-white" />
              </div>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />
            <p className="mt-4 text-sm text-gray-600">Click the avatar to upload a new photo</p>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="@username"
              />
            </div>
          </div>

          {/* <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Tell us about yourself..."
            />
          </div> */}

          {/* Submit Button */}
          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={isUpdatingProfile}
              className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-70 disabled:cursor-not-allowed transition"
            >
              {isUpdatingProfile ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Profile;