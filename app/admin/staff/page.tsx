'use client';

import { useState, useMemo } from 'react';
import {
  FiPlus, FiSearch, FiEdit2, FiUserX, FiUserCheck, FiEye, FiUsers,
  FiChevronLeft, FiChevronRight, FiBriefcase, FiClock
} from 'react-icons/fi';
import Image from 'next/image';
import StaffFormModal from './StaffFormModal';
import type { StaffMember, Department, StaffStatus } from './types';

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
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<Department | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StaffStatus | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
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

  // Filter staff
  const filteredStaff = useMemo(() => {
    let filtered = staff.filter(s => {
      const matchesSearch = s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.workEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.jobTitle.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDepartment = departmentFilter === 'all' || s.department === departmentFilter;
      const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
      return matchesSearch && matchesDepartment && matchesStatus;
    });
    return filtered.sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
  }, [staff, searchTerm, departmentFilter, statusFilter]);

  // Pagination
  const totalItems = filteredStaff.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStaff = filteredStaff.slice(startIndex, startIndex + itemsPerPage);

  const resetPagination = () => setCurrentPage(1);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    resetPagination();
  };

  const handleDepartmentFilter = (dept: Department | 'all') => {
    setDepartmentFilter(dept);
    resetPagination();
  };

  const handleStatusFilter = (status: StaffStatus | 'all') => {
    setStatusFilter(status);
    resetPagination();
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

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
      setStaff(staff.map(s => (s.id === editingStaff.id ? { ...s, ...data } as StaffMember : s)));
    } else {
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
    resetPagination();
  };

  const handleDeactivate = (id: string) => {
    if (confirm('Deactivate this staff member?')) {
      setStaff(staff.map(s => (s.id === id ? { ...s, status: 'Resigned' } : s)));
      resetPagination();
    }
  };

  const handleActivate = (id: string) => {
    setStaff(staff.map(s => (s.id === id ? { ...s, status: 'Active' } : s)));
    resetPagination();
  };

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const activeCount = staff.filter(s => s.status === 'Active').length;
  const onLeaveCount = staff.filter(s => s.status === 'On Leave').length;

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="relative bg-gradient-to-r from-green-50 to-white rounded-2xl p-6 md:p-8 border border-green-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-green-600 rounded-full" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Staff Directory</h1>
            </div>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl">
              Manage museum employees, roles, and employment details.
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition shadow-md hover:shadow-lg"
            style={{ backgroundColor: 'var(--color-green, #4A7C59)', color: 'white' }}
          >
            <FiPlus size={18} />
            <span>Add Employee</span>
          </button>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
          <FiUsers size={120} className="text-green-800" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Total Staff</p>
          <p className="text-2xl font-bold text-gray-900">{staff.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Active</p>
          <p className="text-2xl font-bold text-green-600">{activeCount}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">On Leave</p>
          <p className="text-2xl font-bold text-yellow-600">{onLeaveCount}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Departments</p>
          <p className="text-2xl font-bold text-blue-600">{new Set(staff.map(s => s.department)).size}</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search by name, email or job title..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <select
            value={departmentFilter}
            onChange={(e) => handleDepartmentFilter(e.target.value as Department | 'all')}
            className="px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All Departments</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => handleStatusFilter(e.target.value as StaffStatus | 'all')}
            className="px-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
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
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Photo</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name & Title</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Department</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Work Email</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedStaff.map((member) => (
                <tr key={member.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                      {member.photo ? (
                        <Image src={member.photo} alt={member.fullName} width={40} height={40} className="rounded-full object-cover" />
                      ) : (
                        <span className="text-gray-500 text-sm font-medium">{member.fullName.charAt(0)}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{member.fullName}</div>
                    <div className="text-sm text-gray-500">{member.jobTitle}</div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-gray-600">{member.department}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-gray-500">{member.workEmail}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      member.status === 'Active' ? 'bg-green-100 text-green-800' :
                      member.status === 'On Leave' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleEdit(member)} className="p-1 text-gray-500 hover:text-blue-600 transition" title="Edit">
                        <FiEdit2 size={18} />
                      </button>
                      {member.status === 'Active' ? (
                        <button onClick={() => handleDeactivate(member.id)} className="p-1 text-gray-500 hover:text-red-600 transition" title="Deactivate">
                          <FiUserX size={18} />
                        </button>
                      ) : (
                        <button onClick={() => handleActivate(member.id)} className="p-1 text-gray-500 hover:text-green-600 transition" title="Activate">
                          <FiUserCheck size={18} />
                        </button>
                      )}
                      <button className="p-1 text-gray-500 hover:text-gray-700 transition" title="View">
                        <FiEye size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalItems === 0 && (
          <div className="text-center py-12 text-gray-500">
            No staff found. Try adjusting your filters or add a new employee.
          </div>
        )}

        {/* Pagination Controls */}
        {totalItems > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 py-3 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Show</span>
              <select
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className="px-2 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span className="text-sm text-gray-600">entries</span>
            </div>
            <div className="text-sm text-gray-600">
              Showing {startItem} to {endItem} of {totalItems} results
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <FiChevronLeft size={16} />
              </button>
              <span className="text-sm text-gray-700">Page {currentPage} of {totalPages}</span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <FiChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {modalOpen && (
        <StaffFormModal staff={editingStaff} onClose={() => setModalOpen(false)} onSave={handleSave} />
      )}
    </div>
  );
}