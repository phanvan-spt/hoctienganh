import React, { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export function Register() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
      alert("✅ Registered!");
      navigate('/dashboard');
    } catch (error: any) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div className="p-5">
      <h2>Register</h2>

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

      <button className="bg-blue-500 text-white p-2 rounded" onClick={register}>
        Register
      </button>
    </div>
  );
}
