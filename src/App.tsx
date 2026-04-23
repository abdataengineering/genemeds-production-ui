import React, { useState } from "react";

const roles = [
  "Admin",
  "HCP",
  "Receptionist",
  "Lab",
  "Patient",
];

export default function GenemedsLogin() {
  const [selectedRole, setSelectedRole] = useState("HCP");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [formData, setFormData] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (name: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      let endpoint = "";

      if (mode === "signin") {
        endpoint = "/auth/login";
      } else {
        if (selectedRole === "HCP") endpoint = "/auth/signup/hcp";
        if (selectedRole === "Receptionist") endpoint = "/auth/signup/receptionist";
        if (selectedRole === "Lab") endpoint = "/auth/signup/lab";
      }

      const res = await fetch(`http://127.0.0.1:8000${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (mode === "signin") {
        if (res.ok) {
          localStorage.setItem("token", data.access_token || "");
          localStorage.setItem("role", selectedRole);
          alert("Login successful");
          window.location.href = "/dashboard";
        } else {
          alert(data.detail || "Login failed");
        }
      } else {
        if (res.ok) {
          alert("Account created successfully");
          setMode("signin");
        } else {
          alert(data.detail || "Signup failed");
        }
      }
    } catch (err) {
      console.error("API Error:", err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const renderForm = () => {
    switch (selectedRole) {
      case "Admin":
        return (
          <>
            <Input label="Email" name="email" onChange={handleChange} />
            <Input label="Password" name="password" type="password" onChange={handleChange} />
            <PrimaryButton text={loading ? "Signing in..." : "Sign In"} onClick={handleSubmit} />
          </>
        );

      case "Patient":
        return (
          <>
            <Input label="Email" name="email" onChange={handleChange} />
            <Input label="Password" name="password" type="password" onChange={handleChange} />
            <LinkText text="Forgot password?" />
            <PrimaryButton text={loading ? "Signing in..." : "Sign In"} onClick={handleSubmit} />
          </>
        );

      case "HCP":
        if (mode === "signin") {
          return (
            <>
              <Input label="Email" name="email" onChange={handleChange} />
              <Input label="Password" name="password" type="password" onChange={handleChange} />
              <LinkText text="Forgot password?" />
              <PrimaryButton text={loading ? "Signing in..." : "Sign In"} onClick={handleSubmit} />
            </>
          );
        }
        return (
          <>
            <Input label="Full Name" name="full_name" onChange={handleChange} />
            <Input label="Email" name="email" onChange={handleChange} />
            <Input label="Password" name="password" type="password" onChange={handleChange} />
            <Input label="Confirm Password" name="confirm_password" type="password" onChange={handleChange} />
            <Input label="Mobile Number" name="mobile" onChange={handleChange} />
            <Input label="Degree" name="degree" onChange={handleChange} />
            <Input label="Specialisation" name="specialisation" onChange={handleChange} />
            <Input label="Years of Experience" name="experience" onChange={handleChange} />
            <Input label="Hospital / Clinic" name="hospital" onChange={handleChange} />
            <Input label="Medical Registration Number" name="registration_number" onChange={handleChange} />
            <Input label="State Medical Council" name="council" onChange={handleChange} />
            <Input label="Year of Registration" name="registration_year" onChange={handleChange} />
            <Checkbox label="Accept Terms & Privacy" />
            <PrimaryButton text={loading ? "Creating..." : "Create Account"} onClick={handleSubmit} />
          </>
        );

      case "Receptionist":
        if (mode === "signin") {
          return (
            <>
              <Input label="Email" name="email" onChange={handleChange} />
              <Input label="Password" name="password" type="password" onChange={handleChange} />
              <LinkText text="Forgot password?" />
              <PrimaryButton text={loading ? "Signing in..." : "Sign In"} onClick={handleSubmit} />
            </>
          );
        }
        return (
          <>
            <Input label="Full Name" name="full_name" onChange={handleChange} />
            <Input label="Email" name="email" onChange={handleChange} />
            <Input label="Mobile Number" name="mobile" onChange={handleChange} />
            <Input label="Password" name="password" type="password" onChange={handleChange} />
            <Input label="Confirm Password" name="confirm_password" type="password" onChange={handleChange} />
            <Input label="Clinic Name" name="clinic" onChange={handleChange} />
            <Input label="Clinic Code" name="clinic_code" onChange={handleChange} />
            <Checkbox label="Accept Terms & Privacy" />
            <PrimaryButton text={loading ? "Creating..." : "Create Account"} onClick={handleSubmit} />
          </>
        );

      case "Lab":
        if (mode === "signin") {
          return (
            <>
              <Input label="Email" name="email" onChange={handleChange} />
              <Input label="Password" name="password" type="password" onChange={handleChange} />
              <LinkText text="Forgot password?" />
              <PrimaryButton text={loading ? "Signing in..." : "Sign In"} onClick={handleSubmit} />
            </>
          );
        }
        return (
          <>
            <Input label="Lab Name" name="lab_name" onChange={handleChange} />
            <Input label="Contact Person" name="contact_person" onChange={handleChange} />
            <Input label="Email" name="email" onChange={handleChange} />
            <Input label="Mobile Number" name="mobile" onChange={handleChange} />
            <Input label="Password" name="password" type="password" onChange={handleChange} />
            <Input label="Confirm Password" name="confirm_password" type="password" onChange={handleChange} />
            <Input label="License ID" name="license_id" onChange={handleChange} />
            <Input label="Address" name="address" onChange={handleChange} />
            <Input label="City" name="city" onChange={handleChange} />
            <Input label="State" name="state" onChange={handleChange} />
            <Input label="Pincode" name="pincode" onChange={handleChange} />
            <Checkbox label="Accept Terms & Privacy" />
            <PrimaryButton text={loading ? "Creating..." : "Create Account"} onClick={handleSubmit} />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="flex justify-between items-center px-8 py-4 bg-white border-b">
        <div className="font-semibold text-lg">Genemeds</div>
        <div className="text-sm space-x-4 text-gray-600">
          <span>Support</span>
          <span>Privacy</span>
        </div>
      </div>

      <div className="grid grid-cols-2 min-h-[calc(100vh-64px)]">
        <div className="flex items-center justify-center">
          <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm">
            <h2 className="text-xl font-semibold mb-6">
              Secure Access to Genemeds
            </h2>

            <div className="flex flex-wrap gap-2 mb-6">
              {roles.map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    setSelectedRole(role);
                    setMode("signin");
                  }}
                  className={`px-3 py-1 rounded-full text-sm border ${
                    selectedRole === role
                      ? "bg-blue-900 text-white"
                      : "text-gray-600"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>

            {selectedRole !== "Admin" && selectedRole !== "Patient" && (
              <div className="flex gap-4 mb-4 text-sm">
                <button
                  onClick={() => setMode("signin")}
                  className={mode === "signin" ? "font-semibold" : ""}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setMode("signup")}
                  className={mode === "signup" ? "font-semibold" : ""}
                >
                  Sign Up
                </button>
              </div>
            )}

            <div className="space-y-3">{renderForm()}</div>
          </div>
        </div>

        <div className="hidden md:flex flex-col justify-center px-16 bg-gradient-to-br from-blue-900 to-teal-600 text-white">
          <h1 className="text-3xl font-semibold mb-4">
            Precision prescribing powered by genetics
          </h1>
          <p className="text-sm opacity-90 mb-6">
            Genemeds enables clinicians to make safer, data-driven medication
            decisions using pharmacogenomics.
          </p>

          <div className="space-y-2 text-sm opacity-90">
            <div>1. Prescribe</div>
            <div>2. Analyze gene-drug interaction</div>
            <div>3. Get recommendation</div>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 py-4">
        Privacy · Terms · Contact
      </div>
    </div>
  );
}

function Input({ label, type = "text", name, onChange }: any) {
  return (
    <input
      type={type}
      placeholder={label}
      onChange={(e) => onChange(name, e.target.value)}
      className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-800"
    />
  );
}

function PrimaryButton({ text, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-blue-900 text-white py-2 rounded-lg text-sm hover:opacity-90"
    >
      {text}
    </button>
  );
}

function LinkText({ text }: any) {
  return <div className="text-xs text-blue-700 cursor-pointer">{text}</div>;
}

function Checkbox({ label }: any) {
  return (
    <label className="flex items-center gap-2 text-xs">
      <input type="checkbox" /> {label}
    </label>
  );
}
