'use client';

import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiUserCheck, FiUserX, FiClock } from 'react-icons/fi';

type UserRole = 'super_admin' | 'editor' | 'curator' | 'viewer';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
}

const mockUsers: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@museum.so', role: 'super_admin', isActive: true, lastLogin: '2025-03-15 14:30', createdAt: '2024-01-01' },
  { id: '2', name: 'Fatima Jama', email: 'fatima@museum.so', role: 'editor', isActive: true, lastLogin: '2025-03-14 09:15', createdAt: '2024-02-10' },
  { id: '3', name: 'Ahmed Dualeh', email: 'ahmed@museum.so', role: 'curator', isActive: true, lastLogin: '2025-03-13 16:45', createdAt: '2024-03-05' },
  { id: '4', name: 'Safia Abdi', email: 'safia@museum.so', role: 'viewer', isActive: false, lastLogin: '2025-02-28 11:00', createdAt: '2024-04-20' },
];

const loginHistory = [
  { user: 'Admin User', email: 'admin@museum.so', ip: '192.168.1.1', timestamp: '2025-03-15 14:30', status: 'Success' },
  { user: 'Fatima Jama', email: 'fatima@museum.so', ip: '192.168.1.2', timestamp: '2025-03-14 09:15', status: 'Success' },
  { user: 'Ahmed Dualeh', email: 'ahmed@museum.so', ip: '192.168.1.3', timestamp: '2025-03-13 16:45', status: 'Failed - wrong password' },
  { user: 'Admin User', email: 'admin@museum.so', ip: '192.168.1.1', timestamp: '2025-03-12 10:20', status: 'Success' },
];

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [formData, setFormData] = useState<Partial<User>>({
    name: '',
    email: '',
    role: 'editor',
    isActive: true,
  });

  const handleAdd = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '', role: 'editor', isActive: true });
    setShowModal(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData(user);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this user permanently?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleToggleActive = (id: string, currentStatus: boolean) => {
    setUsers(users.map(u => u.id === id ? { ...u, isActive: !currentStatus } : u));
  };

  const handleSave = () => {
    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...formData } as User : u));
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        name: formData.name!,
        email: formData.email!,
        role: formData.role as UserRole,
        isActive: formData.isActive ?? true,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setUsers([newUser, ...users]);
    }
    setShowModal(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const getRoleBadge = (role: UserRole) => {
    const colors = {
      super_admin: 'bg-red-100 text-red-800',
      editor: 'bg-blue-100 text-blue-800',
      curator: 'bg-green-100 text-green-800',
      viewer: 'bg-gray-100 text-gray-800',
    };
    return <span className={`px-2 py-1 text-xs rounded-full ${colors[role]}`}>{role.replace('_', ' ')}</span>;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Users & Roles</h1>
          <p className="text-gray-600 text-sm mt-1">Manage staff accounts, roles, and permissions.</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
          <FiPlus size={18} /> Add User
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{user.name}</td>
                  <td className="px-6 py-4 hidden md:table-cell text-gray-500">{user.email}</td>
                  <td className="px-6 py-4">{getRoleBadge(user.role)}</td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    {user.isActive ? (
                      <span className="text-green-600 flex items-center gap-1"><FiUserCheck size={14} /> Active</span>
                    ) : (
                      <span className="text-red-600 flex items-center gap-1"><FiUserX size={14} /> Inactive</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleToggleActive(user.id, user.isActive)} className="text-gray-500 hover:text-yellow-600" title={user.isActive ? 'Deactivate' : 'Activate'}>
                        {user.isActive ? <FiUserX size={18} /> : <FiUserCheck size={18} />}
                      </button>
                      <button onClick={() => handleEdit(user)} className="text-gray-500 hover:text-blue-600"><FiEdit2 size={18} /></button>
                      <button onClick={() => handleDelete(user.id)} className="text-gray-500 hover:text-red-600"><FiTrash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {users.length === 0 && <div className="text-center py-12 text-gray-500">No users found.</div>}
      </div>

      {/* Login History Section */}
      <div className="mt-6">
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="flex items-center gap-2 text-[var(--color-green)] hover:text-[var(--color-deep-green)] font-medium"
        >
          <FiClock size={18} />
          {showHistory ? 'Hide' : 'Show'} Login History
        </button>
        {showHistory && (
          <div className="mt-4 bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Email</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">IP Address</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Timestamp</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loginHistory.map((entry, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{entry.user}</td>
                      <td className="px-6 py-4 hidden md:table-cell text-gray-500">{entry.email}</td>
                      <td className="px-6 py-4 text-gray-500">{entry.ip}</td>
                      <td className="px-6 py-4 hidden lg:table-cell text-gray-500">{entry.timestamp}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs ${entry.status === 'Success' ? 'text-green-600' : 'text-red-600'}`}>
                          {entry.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md p-6">
            <h2 className="text-xl font-serif font-bold mb-4">{editingUser ? 'Edit User' : 'Add New User'}</h2>
            <div className="space-y-4">
              <input name="name" value={formData.name} onChange={handleChange} placeholder="Full name" className="input w-full" required />
              <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email address" className="input w-full" required />
              <select name="role" value={formData.role} onChange={handleChange} className="input w-full">
                <option value="super_admin">Super Admin (full access)</option>
                <option value="editor">Editor (create/edit content)</option>
                <option value="curator">Curator (manage collections)</option>
                <option value="viewer">Viewer (read only)</option>
              </select>
              <label className="flex items-center gap-2">
                <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} />
                <span className="text-sm">Active (can log in)</span>
              </label>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-md">Cancel</button>
              <button onClick={handleSave} className="btn-primary">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}