'use client';

import React, { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import type { StaffMember, Department, StaffStatus } from './types'; // Import shared types

// Define the props the modal will receive
interface StaffFormModalProps {
  staff: StaffMember | null;          // If editing, pass the staff object; if creating, pass null
  onClose: () => void;                 // Function to close the modal
  onSave: (data: Partial<StaffMember>) => void; // Function to call when saving (sends form data)
}

export default function StaffFormModal({ staff, onClose, onSave }: StaffFormModalProps) {
  // Initialize form state with empty or pre-filled values
  const [form, setForm] = useState<Partial<StaffMember>>({
    fullName: '',
    jobTitle: '',
    department: 'Museum Management',
    workEmail: '',
    status: 'Active',
  });

  // Populate form when editing an existing staff member
  useEffect(() => {
    if (staff) {
      setForm(staff);
    } else {
      // Reset form when adding a new staff member
      setForm({
        fullName: '',
        jobTitle: '',
        department: 'Museum Management',
        workEmail: '',
        status: 'Active',
      });
    }
  }, [staff]);

  // List of departments for the dropdown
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

  // Handle changes to form inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    // Modal overlay (background)
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Modal container */}
      <div className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        {/* Modal header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-serif font-bold">{staff ? 'Edit Employee' : 'Add New Employee'}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-8">
          {/* Personal Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Full name *</label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  className="input w-full"
                />
              </div>
              {/* Add more personal fields as needed */}
            </div>
          </div>

          {/* Employment Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Employment Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Job title *</label>
                <input
                  name="jobTitle"
                  value={form.jobTitle}
                  onChange={handleChange}
                  required
                  className="input w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Department</label>
                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  className="input w-full"
                >
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium">Work email *</label>
                <input
                  name="workEmail"
                  type="email"
                  value={form.workEmail}
                  onChange={handleChange}
                  required
                  className="input w-full"
                />
              </div>
            </div>
          </div>

          {/* Status Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">Status</h3>
            <div>
              <label className="block text-sm font-medium">Employment status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="input w-full"
              >
                <option>Active</option>
                <option>On Leave</option>
                <option>Resigned</option>
                <option>Terminated</option>
              </select>
            </div>
          </div>

          {/* Form actions */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {staff ? 'Update' : 'Create'} Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}