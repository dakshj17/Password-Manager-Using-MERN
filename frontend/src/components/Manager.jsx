import React, { useState, useRef, useEffect } from "react";
import add_icon from "../assets/add_icon.png";
import eye_icon from "../assets/eye_icon.png";
import eye_cross from "../assets/eye_cross.png";
import copy_icon from "../assets/copy_icon.png";
import edit_icon from "../assets/edit.svg";
import delete_icon from "../assets/delete.png";
import { v4 as uuidv4 } from 'uuid';

import { ToastContainer, toast } from 'react-toastify';

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);
  
  const getPasswords=async ()=>{
  let req=await fetch("http://localhost:3000/")
  let passwords = await req.json();
  console.log(passwords);
  setPasswordArray(passwords);
  }

  useEffect(() => {
    getPasswords();
  }, []);

  const copyText = (text) => {
    toast('Copied to ClipBoard!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      });
  navigator.clipboard.writeText(text);
  }
  const showPassword = () => {
    if (ref.current.src.includes(eye_cross)) 
      {
        ref.current.src = eye_icon;
        passwordRef.current.type="password"
      }
    else
    {
      ref.current.src = eye_cross;
       passwordRef.current.type="text"
    }
  };
  const savePassword = async () => {
    toast('Saved Successfully!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      });
      await fetch("http://localhost:3000/",{method:"DELETE",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({...form,id:form.id})});
    setPasswordArray([...passwordArray, {...form,id:uuidv4()}]);
    await fetch("http://localhost:3000/",{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({...form,id:uuidv4()})});
    // localStorage.setItem("passwords", JSON.stringify([...passwordArray,{...form,id:uuidv4()}]));
    setForm({ site: "", username: "", password: "" });
  };
  const deletePassword =async (id) => {
  let c=confirm("Are you sure you want to delete this password?");
  if(c)
  {
    toast('Deleted Successfully!', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      });
   setPasswordArray(passwordArray.filter(item=>item.id!==id));
   let res=await fetch("http://localhost:3000/",{method:"DELETE",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({...form,id})});
  //  localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item=>item.id!==id)));
  }
  };
  const editPassword = (id) => {
    setForm({...passwordArray.filter(item=>item.id===id)[0],id:id});
    setPasswordArray(passwordArray.filter(item=>item.id!==id));
   };
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  return (
    <>
        <ToastContainer
    position="top-right"
    autoClose={5000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick={false}
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme="light"
    transition="Bounce"
    />
      <div
        className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800_1px, transparent_1px), linear-gradient(to_bottom, #8080800a_1px,transparent_1px)] bg-
[size: 14px_
24px]"
      >
        <div
          className="absolute left-0 right-0 top-0 -z-10
m-auto h- [310px]
w-[310px] rounded-full
bg-green-400 opacity-20
blur-[100px]"
        ></div>
      </div>
      <div className="p-2 md:p-0 md:mycontainer min-h-[89vh]">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-700">&lt;</span>
          Pass
          <span className="text-green-500">OP/ &gt;</span>
        </h1>
        <p className="text-green-900 text-lg text-center">
          Your own Password Manager.
        </p>
        <div className="text-black flex flex-col p-4 gap-8 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter Website URL"
            className="rounded-full border border-green-500 w-full  p-4 py-1"
            type="text"
            name="site"
            id=""
          />
          <div className="flex flex-col md:flex-row w-full justify-between gap-8">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="rounded-full border border-green-500 w-full p-4 py-1"
              type="text"
              name="username"
              id=""
            />
            <div className="relative">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="rounded-full border border-green-500 w-full p-4 py-1"
                type="password"
                name="password"
                id=""
              />
              <span
                className="absolute right-[3px] top-[3px] cursor-pointer"
                onClick={showPassword}
              >
                <img ref={ref} src={eye_icon} className="p-1" width={30} />
              </span>
            </div>
          </div>
          <button
            onClick={savePassword}
            className="flex justify-center items-center bg-green-400 rounded-full px-8 py-2 w-fit hover:bg-green-300 gap-2 border
        border-green-900"
          >
            <img src={add_icon} className="w-8 h-8" />
            Save Password
          </button>
        </div>
        <div className="passwords">
          <h2 className="font-bold text-2xl py-4">Your Passwords</h2>
          {passwordArray.length===0 && <div> No passwords to show </div>}
          {passwordArray.length!=0 && 
          <table className="table-auto w-full rounded-md overflow-hidden">
            <thead className=" bg-green-800 text-white">
              <tr>
                <th className="py-2">Site</th>
                <th className="py-2">Username</th>
                <th className="py-2">Password</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-green-100">
              {passwordArray.map((item,index) => {
              return <tr key={index}>
                <td className="text-center w-32 py-2 border border-white">
                  <div className="flex items-center gap-2">
                   <a href={item.site} target='_blank'>{item.site}</a><img src={copy_icon} className="w-4 h-4 cursor-pointer lordiconcopy" onClick={()=>{copyText(item.site)}}/> 
                  </div>
                  </td>
                <td className="text-center w-32 py-2 border border-white">
                 <div className="flex items-center gap-2">
                  {item.username} <img src={copy_icon} className="w-4 h-4 cursor-pointer lordiconcopy" onClick={()=>{copyText(item.username)}} />
                  </div>
                  </td>
                <td className="text-center w-32 py-2 border border-white ">
                  <div className="flex items-center gap-2">
                  {"*".repeat(item.password.length)} <img src={copy_icon} className="w-4 h-4 cursor-pointer lordiconcopy" onClick={()=>{copyText(item.password)}} />
                    </div>
                    </td>
                    <td className="text-center w-32 py-2 border border-white ">
                  <div className="flex items-center gap-2 mx-1">
                  <img src={edit_icon} className="w-4 h-4 cursor-pointer lordiconcopy" onClick={()=>editPassword(item.id)} />
                  <img src={delete_icon} className="w-4 h-4 cursor-pointer lordiconcopy" onClick={()=>deletePassword(item.id)} />
                    </div>
                    </td>
              </tr>
              })}   
            </tbody>
          </table>
}
        </div>
      </div>
    </>
  );
};

export default Manager;
