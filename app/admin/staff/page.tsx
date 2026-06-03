'use client';

import { useState } from 'react';
import { FiPlus, FiSearch, FiEdit2, FiUserX, FiUserCheck, FiEye } from 'react-icons/fi';
import Image from 'next/image';
import StaffFormModal from './StaffFormModal';
import type { StaffMember, Department, StaffStatus } from './types'; // Import shared types

// Mock data with all required fields
const mockStaff: StaffMember[] = [
  {
    id: '1',
    employeeId: 'STF001',
    fullName: 'Dr. Ahmed Dualeh',
    jobTitle: 'Director',
    department: 'Museum Management',
    workEmail: 'ahmed.dualeh@museum.so',
    status: 'Active',
    photo: '',
    phone: '+252 63 123 4567',
    personalEmail: 'ahmed.dualeh@gmail.com',
    employmentType: 'Full-time',
    startDate: '2015-03-01',
  },
  {
    id: '2',
    employeeId: 'STF002',
    fullName: 'Prof. Fatima Jama',
    jobTitle: 'Deputy Director - Collections',
    department: 'Curatorial (Collections & Research)',
    workEmail: 'fatima.jama@museum.so',
    status: 'Active',
    photo: '',
    phone: '+252 63 234 5678',
    personalEmail: 'fatima.jama@gmail.com',
    employmentType: 'Full-time',
    startDate: '2018-06-15',
  },
  {
    id: '3',
    employeeId: 'STF003',
    fullName: 'Safia Abdi',
    jobTitle: 'Head of Education',
    department: 'Education & Public Programs',
    workEmail: 'safia.abdi@museum.so',
    status: 'On Leave',
    photo: '',
    phone: '+252 63 345 6789',
    personalEmail: 'safia.abdi@gmail.com',
    employmentType: 'Part-time',
    startDate: '2020-01-10',
  },
];

export default function StaffPage() {
  const [staff, setStaff] = useState<StaffMember[]>(mockStaff);
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<Department | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StaffStatus | 'all'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);

  const departments: Department[] = [
    'Museum Management',
    'Curatorial (Collections & Research)',
    'Conservation & Restoration',
    'Education & Public Programs',
    'IT & Digital',
    'Security & Facilities',
    'Finance & Administration',
    'Marketing & Communications',
  ];

  const filteredStaff = staff.filter((s) => {
    if (search && !s.fullName.toLowerCase().includes(search.toLowerCase()) && !s.workEmail.toLowerCase().includes(search.toLowerCase()))
      return false;
    if (departmentFilter !== 'all' && s.department !== departmentFilter) return false;
    if (statusFilter !== 'all' && s.status !== statusFilter) return false;
    return true;
  });

  const handleAdd = () => {
    setEditingStaff(null);
    setModalOpen(true);
  };

  const handleEdit = (member: StaffMember) => {
    setEditingStaff(member);
    setModalOpen(true);
  };

  const handleSave = (data: Partial<StaffMember>) => {
    if (editingStaff) {
      // Update existing
      setStaff(staff.map((s) => (s.id === editingStaff.id ? { ...s, ...data } as StaffMember : s)));
    } else {
      // Create new – ensure all required fields are present
      const newId = (staff.length + 1).toString();
      const newStaff: StaffMember = {
        id: newId,
        employeeId: `STF${newId.padStart(3, '0')}`,
        fullName: data.fullName || '',
        jobTitle: data.jobTitle || '',
        department: data.department || 'Museum Management',
        workEmail: data.workEmail || '',
        status: data.status || 'Active',
        photo: data.photo || '',
        phone: data.phone || '',
        personalEmail: data.personalEmail || '',
        employmentType: data.employmentType || 'Full-time',
        startDate: data.startDate || new Date().toISOString().split('T')[0],
      };
      setStaff([newStaff, ...staff]);
    }
    setModalOpen(false);
  };

  const handleDeactivate = (id: string) => {
    if (confirm('Deactivate this staff member?')) {
      setStaff(staff.map((s) => (s.id === id ? { ...s, status: 'Resigned' } : s)));
    }
  };

  const handleActivate = (id: string) => {
    setStaff(staff.map((s) => (s.id === id ? { ...s, status: 'Active' } : s)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Staff Directory</h1>
          <p className="text-gray-600 text-sm mt-1">Manage museum employees, roles, and employment details.</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
          <FiPlus size={18} /> Add Employee
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input pl-9 w-full"
            />
          </div>
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value as Department | 'all')}
            className="input"
          >
            <option value="all">All Departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StaffStatus | 'all')}
            className="input"
          >
            <option value="all">All Status</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Resigned">Resigned</option>
            <option value="Terminated">Terminated</option>
          </select>
        </div>
      </div>

      {/* Staff Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Photo</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name & Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Work Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredStaff.map((member) => (
                <tr key={member.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                      {member.photo ? (
                        <Image src={member.photo} alt={member.fullName} width={40} height={40} className="rounded-full object-cover" />
                      ) : (
                        <span className="text-gray-500 text-sm">{member.fullName.charAt(0)}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">{member.fullName}</div>
                    <div className="text-sm text-gray-500">{member.jobTitle}</div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell text-gray-600">{member.department}</td>
                  <td className="px-6 py-4 hidden lg:table-cell text-gray-500">{member.workEmail}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        member.status === 'Active'
                          ? 'bg-green-100 text-green-800'
                          : member.status === 'On Leave'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleEdit(member)} className="text-gray-500 hover:text-blue-600">
                        <FiEdit2 size={18} />
                      </button>
                      {member.status === 'Active' ? (
                        <button onClick={() => handleDeactivate(member.id)} className="text-gray-500 hover:text-red-600">
                          <FiUserX size={18} />
                        </button>
                      ) : (
                        <button onClick={() => handleActivate(member.id)} className="text-gray-500 hover:text-green-600">
                          <FiUserCheck size={18} />
                        </button>
                      )}
                      <button className="text-gray-500 hover:text-gray-700">
                        <FiEye size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredStaff.length === 0 && <div className="text-center py-12 text-gray-500">No staff found.</div>}
      </div>

      {/* Modal – now passes correctly typed `staff` */}
      {modalOpen && (
        <StaffFormModal staff={editingStaff} onClose={() => setModalOpen(false)} onSave={handleSave} />
      )}
    </div>
  );
}