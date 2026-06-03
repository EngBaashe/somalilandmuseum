'use client';

import { useState } from 'react';
import { FiSearch, FiDownload, FiFilter, FiCalendar } from 'react-icons/fi';

interface AuditEntry {
  id: string;
  user: string;
  action: string;
  entity: string;
  entityId: string;
  timestamp: string;
  ipAddress: string;
  status: 'success' | 'failed';
}

// Mock data – replace with API later
const mockLogs: AuditEntry[] = [
  { id: '1', user: 'Admin User', action: 'create', entity: 'artifact', entityId: 'ancient-rock-art-panel', timestamp: '2025-03-15 14:30:22', ipAddress: '192.168.1.1', status: 'success' },
  { id: '2', user: 'Fatima Jama', action: 'update', entity: 'news', entityId: 'new-exhibition-laas-geel', timestamp: '2025-03-15 10:15:45', ipAddress: '192.168.1.2', status: 'success' },
  { id: '3', user: 'Ahmed Dualeh', action: 'delete', entity: 'event', entityId: 'poetry-night', timestamp: '2025-03-14 16:20:10', ipAddress: '192.168.1.3', status: 'failed' },
  { id: '4', user: 'Admin User', action: 'login', entity: 'user', entityId: 'admin@museum.so', timestamp: '2025-03-14 09:00:00', ipAddress: '192.168.1.1', status: 'success' },
  { id: '5', user: 'Safia Abdi', action: 'update', entity: 'settings', entityId: 'general', timestamp: '2025-03-13 11:45:30', ipAddress: '192.168.1.4', status: 'success' },
];

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditEntry[]>(mockLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterUser, setFilterUser] = useState('');
  const [filterAction, setFilterAction] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const users = [...new Set(logs.map(l => l.user))];
  const actions = ['create', 'update', 'delete', 'login', 'logout', 'upload'];

  const filteredLogs = logs.filter(log => {
    if (searchTerm && !log.user.toLowerCase().includes(searchTerm.toLowerCase()) && !log.entity.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (filterUser && log.user !== filterUser) return false;
    if (filterAction && log.action !== filterAction) return false;
    if (startDate && log.timestamp.split(' ')[0] < startDate) return false;
    if (endDate && log.timestamp.split(' ')[0] > endDate) return false;
    return true;
  });

  const handleExportCSV = () => {
    const headers = ['ID', 'User', 'Action', 'Entity', 'Entity ID', 'Timestamp', 'IP Address', 'Status'];
    const rows = filteredLogs.map(log => [log.id, log.user, log.action, log.entity, log.entityId, log.timestamp, log.ipAddress, log.status]);
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-log-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getActionBadge = (action: string) => {
    const colors: Record<string, string> = {
      create: 'bg-green-100 text-green-800',
      update: 'bg-blue-100 text-blue-800',
      delete: 'bg-red-100 text-red-800',
      login: 'bg-purple-100 text-purple-800',
      logout: 'bg-gray-100 text-gray-800',
      upload: 'bg-yellow-100 text-yellow-800',
    };
    return <span className={`px-2 py-1 text-xs rounded-full ${colors[action] || 'bg-gray-100'}`}>{action}</span>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Audit Log</h1>
        <p className="text-gray-600 text-sm mt-1">Track all user actions, changes, and system events.</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input type="text" placeholder="Search user or entity..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input pl-9 w-full" />
          </div>
          <select value={filterUser} onChange={(e) => setFilterUser(e.target.value)} className="input">
            <option value="">All Users</option>
            {users.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
          <select value={filterAction} onChange={(e) => setFilterAction(e.target.value)} className="input">
            <option value="">All Actions</option>
            {actions.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} placeholder="Start date" className="input" />
          <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} placeholder="End date" className="input" />
        </div>
        <div className="flex justify-end mt-3">
          <button onClick={handleExportCSV} className="flex items-center gap-2 text-sm text-[var(--color-green)] hover:underline">
            <FiDownload size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Entity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Timestamp</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden xl:table-cell">IP Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{log.user}</td>
                  <td className="px-6 py-4">{getActionBadge(log.action)}</td>
                  <td className="px-6 py-4 hidden md:table-cell text-gray-600">{log.entity} ({log.entityId})</td>
                  <td className="px-6 py-4 hidden lg:table-cell text-gray-500">{log.timestamp}</td>
                  <td className="px-6 py-4 hidden xl:table-cell text-gray-500">{log.ipAddress}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs ${log.status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredLogs.length === 0 && (
          <div className="text-center py-12 text-gray-500">No logs found matching filters.</div>
        )}
      </div>
    </div>
  );
}