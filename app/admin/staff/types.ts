export type Department = 
  | 'Museum Management'
  | 'Curatorial (Collections & Research)'
  | 'Conservation & Restoration'
  | 'Education & Public Programs'
  | 'IT & Digital'
  | 'Security & Facilities'
  | 'Finance & Administration'
  | 'Marketing & Communications';

export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Volunteer';
export type StaffStatus = 'Active' | 'On Leave' | 'Resigned' | 'Terminated';
export type Role = 'super_admin' | 'hr_manager' | 'department_head' | 'editor';

export interface StaffMember {
  id: string;
  employeeId: string;
  fullName: string;
  dateOfBirth?: string;
  gender?: 'Male' | 'Female' | 'Other';
  phone: string;
  personalEmail: string;
  homeAddress?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  jobTitle: string;
  department: Department;
  employmentType: EmploymentType;
  startDate: string;
  endDate?: string;
  workEmail: string;
  officeLocation?: string;
  status: StaffStatus;
  salary?: number; // Super Admin only
  photo?: string;
}