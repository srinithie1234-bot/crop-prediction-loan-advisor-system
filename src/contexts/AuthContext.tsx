import { createContext, useContext, useState, ReactNode } from 'react';

interface UserProfile {
  full_name: string;
  user_level: string;
  preferred_language: string;
  phone?: string;
  location?: string;
}

interface AuthContextType {
  user: any;
  profile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, userData: Partial<UserProfile>) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading] = useState(false);

  // ✅ SIGNUP
  const signUp = async (
    email: string,
    password: string,
    userData: Partial<UserProfile>
  ) => {
    const response = await fetch("http://127.0.0.1:5001/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        fullName: userData.full_name,
        user_level: userData.user_level,
        preferred_language: userData.preferred_language,
        phone: userData.phone,
        location: userData.location,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Signup failed");
    }

    setUser(data.user);
    setProfile(userData as UserProfile);
  };

  // ✅ LOGIN
  const signIn = async (email: string, password: string) => {
    const response = await fetch("http://127.0.0.1:5001/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    setUser(data.user);
    setProfile(data.profile);
  };

  // ✅ LOGOUT
  const signOut = async () => {
    setUser(null);
    setProfile(null);
  };

  // ✅ UPDATE PROFILE
  const updateProfile = async (data: Partial<UserProfile>) => {
    setProfile((prev) => ({
      ...prev!,
      ...data,
    }));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        signUp,
        signIn,
        signOut,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ✅ useAuth Hook
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}