'use client';

import { useState } from 'react';
import { useLeads } from '../hooks/useLeads';
import LeadForm from '../components/LeadForm';
import LeadList from '../components/LeadList';

export default function Home() {
  const { 
    leads, 
    loading, 
    error, 
    filters, 
    setFilters, 
    addLead, 
    updateLead, 
    deleteLead 
  } = useLeads();

  const [editingLead, setEditingLead] = useState(null);

  const handleEdit = (lead) => {
    setEditingLead(lead);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdate = async (formData) => {
    const result = await updateLead(editingLead._id, formData);
    if (result.success) {
      setEditingLead(null);
    }
    return result;
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-gray-200 pb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
              Lead Manager
            </h1>
            <p className="mt-3 text-lg text-gray-500 max-w-2xl">
              Track and manage your business leads with precision.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-blue-100 text-blue-800 shadow-sm">
              <span className="w-2 h-2 mr-2 bg-blue-500 rounded-full animate-pulse"></span>
              {leads.length} {leads.length === 1 ? 'Lead' : 'Leads'}
            </span>
          </div>
        </header>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border-l-4 border-red-400 text-red-700 rounded-md shadow-sm flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span className="font-medium">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-4">
            <div className="sticky top-8">
              <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden transition-all hover:shadow-gray-200">
                <div className="px-6 py-6 border-b border-gray-50 bg-gray-50/50">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    {editingLead ? 'Edit Lead' : 'New Lead'}
                  </h2>
                </div>
                <div className="p-6">
                  <LeadForm 
                    key={editingLead ? editingLead._id : 'new'}
                    onSubmit={editingLead ? handleUpdate : addLead} 
                    loading={loading}
                    initialData={editingLead}
                    onCancel={editingLead ? () => setEditingLead(null) : null}
                  />
                </div>
              </div>
            </div>
          </aside>

          <section className="lg:col-span-8">
            <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
              <div className="px-8 py-6 border-b border-gray-50 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Active Pipeline</h2>
                  <div className="flex items-center gap-4">
                    <label htmlFor="sort-leads" className="sr-only">Sort Leads</label>
                    <select
                      id="sort-leads"
                      value={`${filters.sortBy}-${filters.order}`}
                      onChange={(e) => {
                        const [sortBy, order] = e.target.value.split('-');
                        setFilters({ ...filters, sortBy, order });
                      }}
                      className="text-sm border-none bg-transparent font-medium text-gray-500 focus:ring-0 cursor-pointer hover:text-blue-600 transition-colors"
                    >
                      <option value="createdAt-desc">Newest First</option>
                      <option value="createdAt-asc">Oldest First</option>
                      <option value="name-asc">Name (A-Z)</option>
                      <option value="name-desc">Name (Z-A)</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <label htmlFor="search-leads" className="sr-only">Search name or email</label>
                    <input
                      type="text"
                      id="search-leads"
                      placeholder="Search name or email..."
                      value={filters.search}
                      onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                      className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <label htmlFor="filter-status" className="sr-only">Filter by status</label>
                  <select
                    id="filter-status"
                    value={filters.status}
                    onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                    className="block w-full sm:w-48 px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%236b7280%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem_1.25rem] bg-[right_0.5rem_center] bg-no-repeat"
                  >
                    <option value="">All Statuses</option>
                    <option value="New">New</option>
                    <option value="Engaged">Engaged</option>
                    <option value="Proposal Sent">Proposal Sent</option>
                    <option value="Closed-Won">Closed-Won</option>
                    <option value="Closed-Lost">Closed-Lost</option>
                  </select>
                </div>
              </div>
              <div className="p-0">
                <LeadList 
                  leads={leads} 
                  loading={loading} 
                  onEdit={handleEdit} 
                  onDelete={deleteLead} 
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
