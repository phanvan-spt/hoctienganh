import React, { useState } from "react";
import { auth } from "../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      alert("🎉 Logged in!");
      navigate('/dashboard');
    } catch (error: any) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="p-5">
      <h2>Login</h2>

      <input 
        className="border p-2 m-2"
        placeholder="Email"
        onChange={e=>setEmail(e.target.value)} 
      />
      <input 
        className="border p-2 m-2"
        type="password" 
        placeholder="Password"
        onChange={e=>setPass(e.target.value)} 
      />

      <button className="bg-blue-500 text-white p-2 rounded" onClick={login}>
        Login
      </button>
    </div>
  );
}
