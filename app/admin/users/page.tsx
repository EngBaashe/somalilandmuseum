'use client';

import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/app/admin/context/AuthContext';
import {
  FiPlus, FiEdit2, FiTrash2, FiUserCheck, FiUserX, FiSearch,
  FiChevronLeft, FiChevronRight, FiUsers
} from 'react-icons/fi';
import ConfirmModal from '@/app/admin/components/ConfirmModal';
import Toast from '@/app/admin/components/Toast';
import { usersApi } from '@/app/admin/api';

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

export default function UsersPage() {
  const { token, hasPermission } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<any>({
    name: '',
    email: '',
    password: '',
    role: 'editor',
    isActive: true,
  });

  // Confirmation modal state
  const [confirmModal, setConfirmModal] = useState({
    isOpen: false,
    userId: '',
    userName: '',
  });

  // Toast state
  const [toast, setToast] = useState({
    visible: false,
    message: '',
    type: 'success' as 'success' | 'error',
  });

  // Fetch users from backend via API layer
  const fetchUsers = async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    const response = await usersApi.getAll();
    if (response.error) {
      setError(response.error);
    } else if (response.data) {
      const mapped = response.data.map((u: any) => ({
        id: String(u.id),
        name: u.fullName,
        email: u.email,
        role: u.role,
        isActive: u.isActive,
        createdAt: u.createdAt?.split('T')[0] || new Date().toISOString().split('T')[0],
        lastLogin: u.lastLogin || 'Never',
      }));
      setUsers(mapped);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (token) fetchUsers();
  }, [token]);

  const filteredUsers = useMemo(() => {
    let filtered = users.filter(u => {
      const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = roleFilter === 'all' || u.role === roleFilter;
      const matchesStatus = statusFilter === 'all' ||
        (statusFilter === 'active' && u.isActive) ||
        (statusFilter === 'inactive' && !u.isActive);
      return matchesSearch && matchesRole && matchesStatus;
    });
    return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [users, searchTerm, roleFilter, statusFilter]);

  if (loading) return <div className="p-6 text-center">Loading users...</div>;
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;
  if (!hasPermission(['super_admin'])) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-lg text-red-700">
        <h2 className="text-lg font-semibold">Access Denied</h2>
        <p>Only Super Admins can manage users.</p>
      </div>
    );
  }

  // CRUD operations using API layer
  const handleSave = async () => {
    try {
      if (editingUser) {
        const response = await usersApi.update(editingUser.id, {
          fullName: formData.name,
          role: formData.role,
          isActive: formData.isActive,
        });
        if (response.error) throw new Error(response.error);
        setToast({ visible: true, message: 'User updated successfully', type: 'success' });
      } else {
        const response = await usersApi.create({
          email: formData.email,
          password: formData.password,
          fullName: formData.name,
          role: formData.role,
        });
        if (response.error) throw new Error(response.error);
        setToast({ visible: true, message: 'User created successfully', type: 'success' });
      }
      await fetchUsers();
      setShowModal(false);
      resetPagination();
    } catch (err: any) {
      setToast({ visible: true, message: err.message, type: 'error' });
    }
  };

  const handleDeleteClick = (id: string, name: string) => {
    setConfirmModal({
      isOpen: true,
      userId: id,
      userName: name,
    });
  };

  const handleConfirmDelete = async () => {
    const { userId } = confirmModal;
    try {
      const response = await usersApi.delete(userId);
      if (response.error) throw new Error(response.error);
      await fetchUsers();
      resetPagination();
      setToast({ visible: true, message: 'User deleted successfully', type: 'success' });
    } catch (err: any) {
      setToast({ visible: true, message: err.message || 'Delete failed', type: 'error' });
    } finally {
      setConfirmModal({ isOpen: false, userId: '', userName: '' });
    }
  };

  const handleCancelDelete = () => {
    setConfirmModal({ isOpen: false, userId: '', userName: '' });
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      const response = await usersApi.update(id, { isActive: !currentStatus });
      if (response.error) throw new Error(response.error);
      await fetchUsers();
      resetPagination();
      setToast({ visible: true, message: `User ${!currentStatus ? 'activated' : 'deactivated'}`, type: 'success' });
    } catch (err: any) {
      setToast({ visible: true, message: err.message, type: 'error' });
    }
  };

  const handleAdd = () => {
    setEditingUser(null);
    setFormData({ name: '', email: '', password: '', role: 'editor', isActive: true });
    setShowModal(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormData({ ...user, password: '' });
    setShowModal(true);
  };

  const totalItems = filteredUsers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const resetPagination = () => setCurrentPage(1);
  const handlePageChange = (page: number) => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const handleItemsPerPageChange = (newItemsPerPage: number) => { setItemsPerPage(newItemsPerPage); setCurrentPage(1); };

  const getRoleBadge = (role: UserRole) => {
    const colors = {
      super_admin: 'bg-red-100 text-red-800',
      editor: 'bg-blue-100 text-blue-800',
      curator: 'bg-green-100 text-green-800',
      viewer: 'bg-gray-100 text-gray-800',
    };
    const labels = {
      super_admin: 'Super Admin',
      editor: 'Editor',
      curator: 'Curator',
      viewer: 'Viewer',
    };
    return <span className={`px-2 py-1 text-xs rounded-full ${colors[role]}`}>{labels[role]}</span>;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-green-50 to-white rounded-2xl p-6 md:p-8 border border-green-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-green-600 rounded-full" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Users & Roles</h1>
            </div>
            <p className="text-gray-600 text-sm md:text-base">Manage staff accounts, roles, and permissions.</p>
          </div>
          <button
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition shadow-md hover:shadow-lg bg-green-700 text-white"
          >
            <FiPlus size={18} />
            <span>Add User</span>
          </button>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
          <FiUsers size={120} className="text-green-800" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-xs text-gray-500 uppercase">Total Users</p>
          <p className="text-2xl font-bold">{users.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-xs text-gray-500 uppercase">Active</p>
          <p className="text-2xl font-bold text-green-600">{users.filter(u => u.isActive).length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-xs text-gray-500 uppercase">Admins</p>
          <p className="text-2xl font-bold text-red-600">{users.filter(u => u.role === 'super_admin').length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-xs text-gray-500 uppercase">Editors</p>
          <p className="text-2xl font-bold text-blue-600">{users.filter(u => u.role === 'editor').length}</p>
        </div>
      </div>

      {/* Filters - Fully responsive */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); resetPagination(); }}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value as any); resetPagination(); }}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="all">All Roles</option>
              <option value="super_admin">Super Admin</option>
              <option value="editor">Editor</option>
              <option value="curator">Curator</option>
              <option value="viewer">Viewer</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value as any); resetPagination(); }}
              className="px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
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
              {paginatedUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium whitespace-nowrap">{user.name}</td>
                  <td className="px-6 py-4 hidden md:table-cell text-gray-500">{user.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap">{getRoleBadge(user.role)}</td>
                  <td className="px-6 py-4 hidden lg:table-cell whitespace-nowrap">
                    {user.isActive ? (
                      <span className="text-green-600 flex items-center gap-1"><FiUserCheck size={14} /> Active</span>
                    ) : (
                      <span className="text-red-600 flex items-center gap-1"><FiUserX size={14} /> Inactive</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleToggleActive(user.id, user.isActive)}
                        className="p-1 text-gray-500 hover:text-yellow-600 transition"
                        title={user.isActive ? 'Deactivate' : 'Activate'}
                      >
                        {user.isActive ? <FiUserX size={18} /> : <FiUserCheck size={18} />}
                      </button>
                      <button onClick={() => handleEdit(user)} className="p-1 text-gray-500 hover:text-blue-600 transition"><FiEdit2 size={18} /></button>
                      <button onClick={() => handleDeleteClick(user.id, user.name)} className="p-1 text-gray-500 hover:text-red-600 transition"><FiTrash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalItems === 0 && <div className="text-center py-12 text-gray-500">No users found.</div>}
        {totalItems > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-6 py-4 border-t">
            <div className="flex items-center gap-3">
              <span className="text-sm">Show</span>
              <select
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className="px-2 py-1 border rounded-md focus:ring-green-500 focus:border-green-500"
              >
                <option>10</option><option>25</option><option>50</option>
              </select>
              <span className="text-sm">entries</span>
            </div>
            <div className="text-sm">Showing {startItem} to {endItem} of {totalItems}</div>
            <div className="flex gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-md border disabled:opacity-50 focus:ring-green-500"
              >
                <FiChevronLeft />
              </button>
              <span className="text-sm">Page {currentPage} of {totalPages}</span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-md border focus:ring-green-500"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Modal - Responsive + Green theme */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)}
        >
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 sm:mx-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-serif font-bold">{editingUser ? 'Edit User' : 'Add New User'}</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">✕</button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name *</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  required
                />
              </div>
              {!editingUser && (
                <div>
                  <label className="block text-sm font-medium mb-1">Password *</label>
                  <input
                    name="password"
                    type="password"
                    value={formData.password || ''}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    required
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium mb-1">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                >
                  <option value="super_admin">Super Admin (full access)</option>
                  <option value="editor">Editor (create/edit content)</option>
                  <option value="curator">Curator (manage collections)</option>
                  <option value="viewer">Viewer (read only)</option>
                </select>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="rounded border-gray-300 text-green-600 focus:ring-green-500 accent-green-600 w-4 h-4"
                />
                <span className="text-sm text-gray-700">Active (can log in)</span>
              </label>
            </div>
            <div className="flex justify-end gap-3 p-6 pt-0">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition">
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 rounded-lg bg-green-700 text-white font-semibold hover:opacity-90 transition"
              >
                {editingUser ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title="Delete User"
        message={`Are you sure you want to delete "${confirmModal.userName}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        isDanger={true}
      />

      {/* Toast Notifications */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.visible}
        onClose={() => setToast({ ...toast, visible: false })}
      />
    </div>
  );
}