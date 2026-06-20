'use client';

import { useState, useEffect } from 'react';
import {
  FiSearch, FiDownload, FiCalendar, FiShield, FiUser, FiActivity,
  FiChevronLeft, FiChevronRight, FiAlertCircle
} from 'react-icons/fi';
import { logsApi, type AuditEntry, type LogsResponse } from '@/app/admin/api';

export default function AuditLogsPage() {
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterUser, setFilterUser] = useState('');
  const [filterAction, setFilterAction] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchLogs = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await logsApi.getLogs({
        action: filterAction || undefined,
        userId: filterUser ? parseInt(filterUser) : undefined,
        startDate: startDate ? `${startDate}T00:00:00` : undefined,
        endDate: endDate ? `${endDate}T23:59:59` : undefined,
        search: searchTerm || undefined,
        page: currentPage,
        size: itemsPerPage,
      });
      if (response.error) throw new Error(response.error);
      if (response.data) {
        setLogs(response.data.content);
        setTotalItems(response.data.totalElements);
        setTotalPages(response.data.totalPages);
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [currentPage, itemsPerPage, filterAction, filterUser, startDate, endDate, searchTerm]);

  const resetPagination = () => setCurrentPage(0);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    resetPagination();
  };

  const handleUserFilter = (userId: string) => {
    setFilterUser(userId);
    resetPagination();
  };

  const handleActionFilter = (action: string) => {
    setFilterAction(action);
    resetPagination();
  };

  const handleStartDate = (date: string) => {
    setStartDate(date);
    resetPagination();
  };

  const handleEndDate = (date: string) => {
    setEndDate(date);
    resetPagination();
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newSize: number) => {
    setItemsPerPage(newSize);
    setCurrentPage(0);
  };

  // Helper to get details string safely
  const getDetails = (log: AuditEntry): string => {
    // Try to find the actual property – adjust based on your API response
    return (log as any).detailsText || (log as any).details || (log as any).message || '';
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Admin ID', 'Action', 'Details', 'Timestamp', 'IP Address'];
    const rows = logs.map(log => [
      log.id,
      log.adminId,
      log.action,
      getDetails(log),
      log.timestamp,
      log.ipAddress
    ]);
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
    return <span className={`px-2 py-1 text-xs rounded-full ${colors[action] || 'bg-gray-100 text-gray-700'}`}>{action}</span>;
  };

  // Stats – use getDetails for failed events
  const totalEvents = totalItems;
  const uniqueUsers = new Set(logs.map(l => l.adminId)).size;
  const todayEvents = logs.filter(l => l.timestamp?.split('T')[0] === new Date().toISOString().split('T')[0]).length;
  const failedEvents = logs.filter(l => getDetails(l).toLowerCase().includes('fail')).length;

  const startItem = currentPage * itemsPerPage + 1;
  const endItem = Math.min((currentPage + 1) * itemsPerPage, totalItems);

  if (loading && logs.length === 0) return <div className="p-6 text-center">Loading audit logs...</div>;
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-green-50 to-white rounded-2xl p-6 md:p-8 border border-green-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1 h-8 bg-green-600 rounded-full" />
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">Audit Log</h1>
            </div>
            <p className="text-gray-600 text-sm md:text-base">Track all user actions, changes, and system events.</p>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none">
          <FiShield size={120} className="text-green-800" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-xs text-gray-500 uppercase">Total Events</p>
          <p className="text-2xl font-bold text-gray-900">{totalEvents}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-xs text-gray-500 uppercase">Unique Users</p>
          <p className="text-2xl font-bold text-blue-600">{uniqueUsers}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-xs text-gray-500 uppercase">Today</p>
          <p className="text-2xl font-bold text-green-600">{todayEvents}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <p className="text-xs text-gray-500 uppercase">Failed Actions</p>
          <p className="text-2xl font-bold text-red-600">{failedEvents}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
            <input
              type="text"
              placeholder="Search details or action..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
            />
          </div>
          <input
            type="text"
            placeholder="Admin ID (optional)"
            value={filterUser}
            onChange={(e) => handleUserFilter(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
          />
          <select
            value={filterAction}
            onChange={(e) => handleActionFilter(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-green-500"
          >
            <option value="">All Actions</option>
            <option value="create">Create</option>
            <option value="update">Update</option>
            <option value="delete">Delete</option>
            <option value="login">Login</option>
            <option value="logout">Logout</option>
            <option value="upload">Upload</option>
          </select>
          <input
            type="date"
            value={startDate}
            onChange={(e) => handleStartDate(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => handleEndDate(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500"
          />
        </div>
        <div className="flex justify-end mt-3">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 text-sm text-green-700 hover:text-green-800 transition"
          >
            <FiDownload size={14} /> Export CSV (Current Page)
          </button>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Admin ID</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Details</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">Timestamp</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden xl:table-cell">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{log.adminId}</td>
                  <td className="px-4 py-3">{getActionBadge(log.action)}</td>
                  <td className="px-4 py-3 hidden md:table-cell text-gray-600 break-words max-w-xs">{getDetails(log)}</td>
                  <td className="px-4 py-3 hidden lg:table-cell text-gray-500">{new Date(log.timestamp).toLocaleString()}</td>
                  <td className="px-4 py-3 hidden xl:table-cell text-gray-500 font-mono text-sm">{log.ipAddress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {logs.length === 0 && !loading && (
          <div className="text-center py-12 text-gray-500 flex flex-col items-center gap-2">
            <FiAlertCircle size={32} className="text-gray-400" />
            <p>No logs found matching your filters.</p>
          </div>
        )}

        {/* Pagination */}
        {totalItems > 0 && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 py-3 border-t">
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Show</span>
              <select
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                className="px-2 py-1 border rounded-md focus:ring-green-500"
              >
                <option>25</option><option>50</option><option>100</option>
              </select>
              <span className="text-sm text-gray-600">entries</span>
            </div>
            <div className="text-sm text-gray-600">
              Showing {startItem} to {endItem} of {totalItems} results
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 0}
                className="p-2 rounded-md border disabled:opacity-50"
              >
                <FiChevronLeft />
              </button>
              <span className="text-sm">Page {currentPage + 1} of {totalPages}</span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage + 1 >= totalPages}
                className="p-2 rounded-md border"
              >
                <FiChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}