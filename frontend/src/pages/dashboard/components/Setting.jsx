import { useState } from "react";
import {
  Camera,
  Loader2,
  LogOut,
  Mail,
  Save,
  User,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { useUser } from "../../../hooks/redux";
import { logout, setUser } from "../../../redux/slices/authSlices";
import { updateProfileApi } from "../../../api/Me";

const Setting = () => {
  const user = useUser();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || "",
    username: user?.username || "",
    email: user?.email || "",
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(user?.avatar || "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const avatar = preview || user?.avatar;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const data = new FormData();
      data.append("name", form.name);
      data.append("username", form.username);
      data.append("email", form.email);

      if (image) data.append("image", image);

      const response = await updateProfileApi(data);

      if (response.success) {
        dispatch(setUser(response.user));
        setMessage("Profile updated successfully");
      } else {
        setError(response.message || "Failed to update profile");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-full px-4 py-5 pb-20 sm:px-6 sm:py-6 md:px-8 lg:px-10 lg:py-8">
      <div className="mx-auto w-full max-w-5xl">
        {/* Header */}
        <div className="border-b border-white/10 pb-6">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Settings
          </h2>

          <p className="mt-1 text-sm text-gray-400 sm:text-base">
            Manage your account and profile information
          </p>
        </div>

        <div className="grid gap-5 py-6 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* Main form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5 self-start rounded-xl border border-white/10 bg-[#15181e] p-4 sm:p-6"
          >
            <div>
              <h3 className="text-lg font-semibold text-white">Profile</h3>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Update your basic information
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-white/10 bg-[#101216] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#ADC6FF]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Username
                </label>

                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-white/10 bg-[#101216] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#ADC6FF]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Email
                </label>

                <div className="relative">
                  <Mail
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-md border border-white/10 bg-[#101216] py-2.5 pl-9 pr-3 text-sm text-white outline-none transition focus:border-[#ADC6FF]"
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-400">{error}</p>
              )}

              {message && (
                <p className="text-sm text-green-400">{message}</p>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex h-9 items-center gap-2 rounded-md bg-[#ADC6FF] px-4 text-sm font-medium text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Save size={15} />
                )}
                Save Changes
              </button>
            </div>
          </form>

          {/* Right sidebar */}
          <div className="space-y-5 self-start">
            {/* Avatar */}
            <div className="rounded-xl border border-white/10 bg-[#15181e] p-4 text-center sm:p-6">
              <h3 className="mb-4 text-left text-sm font-medium text-gray-300">
                Profile Picture
              </h3>

              <div className="relative mx-auto h-24 w-24">
                {avatar ? (
                  <img
                    src={avatar}
                    alt="Profile"
                    className="h-24 w-24 rounded-full border-2 border-[#ADC6FF]/40 object-cover object-center"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#ADC6FF]/40 bg-[#30343d]">
                    <User size={36} className="text-gray-400" />
                  </div>
                )}

                <label className="absolute -bottom-1 -right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#ADC6FF] text-black transition hover:opacity-90">
                  <Camera size={15} />

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>
              </div>

              <p className="mt-3 text-sm font-medium text-white">
                {form.name || "Unnamed"}
              </p>

              <p className="text-xs text-gray-500">
                @{form.username || "username"}
              </p>
            </div>

            {/* Account */}
            <div className="rounded-xl border border-red-500/20 bg-red-500/[0.03] p-4 sm:p-6">
              <h3 className="font-semibold text-red-400">Account</h3>

              <p className="mt-2 text-sm leading-5 text-gray-500">
                Sign out of your account on this device.
              </p>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-md border border-red-500/20 px-3 py-2.5 text-sm text-red-400 transition hover:bg-red-500/10"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Setting;