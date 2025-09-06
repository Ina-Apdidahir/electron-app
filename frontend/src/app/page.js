
'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Home() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [editingUser, setEditingUser] = useState(null);
  const [updateForm, setUpdateForm] = useState({ name: '', email: '', phone: '' });

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/users');
      setUsers(response.data);
    } catch (error) {
      console.error('Failed to fetch users:', error.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdateChange = (e) => {
    setUpdateForm({ ...updateForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/users', form);
      setForm({ name: '', email: '', phone: '' });
      fetchUsers();
    } catch (error) {
      console.error('Failed to add user:', error.message);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/users/${editingUser._id}`, updateForm);
      setEditingUser(null);
      setUpdateForm({ name: '', email: '', phone: '' });
      fetchUsers();
    } catch (error) {
      console.error('Failed to update user:', error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/users/${id}`);
      fetchUsers();
    } catch (error) {
      console.error('Failed to delete user:', error.message);
    }
  };

  const startEdit = (user) => {
    setEditingUser(user);
    setUpdateForm({ name: user.name, email: user.email, phone: user.phone });
  };

  return (
    <div className="p-5 font-sans bg-gray-100 min-h-screen">
      <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-md">
        <h1 className="text-center text-3xl font-extrabold text-gray-800 mb-6">User Management</h1>

        {editingUser ? (
          <form onSubmit={handleUpdate} className="mb-6 flex flex-col gap-4">
            <h2 className="text-xl font-bold">Edit User</h2>
            <input name="name" value={updateForm.name} onChange={handleUpdateChange} placeholder="Name" required className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input name="email" value={updateForm.email} onChange={handleUpdateChange} placeholder="Email" required className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input name="phone" value={updateForm.phone} onChange={handleUpdateChange} placeholder="Phone" required className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <div className="flex gap-2">
              <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 ease-in-out">Update User</button>
              <button type="button" onClick={() => setEditingUser(null)} className="bg-gray-400 hover:bg-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 ease-in-out">Cancel</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-4">
            <h2 className="text-xl font-bold">Add User</h2>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" required className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 ease-in-out">Add User</button>
          </form>
        )}

        <ul className="space-y-4">
          {users?.length > 0 ? (
            users.map((user) => (
              <li key={user._id} className="p-4 bg-gray-50 border border-gray-200 rounded-lg shadow-sm flex justify-between items-center transition duration-200 hover:bg-gray-100">
                <span className="text-gray-700">
                  <span className="font-medium">{user.name}</span> - {user.email} - {user.phone}
                </span>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(user)} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200">Edit</button>
                  <button onClick={() => handleDelete(user._id)} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition duration-200">Delete</button>
                </div>
              </li>
            ))
          ) : (
            <p className="text-center text-gray-500">No users found.</p>
          )}
        </ul>
      </div>
    </div>
  );
}