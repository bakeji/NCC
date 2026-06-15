'use client';

import React, { useState } from 'react';

import { Search, Filter, Play } from 'lucide-react';
import PageHeader from '../pageHeader';
import Table from '../table';
import Modal from '../modal';
import SermonForm from './sermonForm';
import { useSermons } from '@/lib/hooks/useSermon';
import { type Sermon } from '@/lib/hooks/useSermon';
import DeleteSermonModal from './deleteSermonModal';


const SermonsPage = () => {
  const { sermons, deleteSermon } = useSermons()

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);
  const [sermonToDelete, setSermonToDelete] = useState<Sermon | null>(null)

  const columns = [
    {
      key: 'title',
      label: 'Title',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
            <Play className="h-4 w-4 text-purple-600" />
          </div>
          <span className="font-medium">{value}</span>
        </div>
      ),
    },
    { key: 'speaker', label: 'Speaker' },
    { key: 'date', label: 'Date' },
    { key: 'duration', label: 'Duration' },

  ];

  const handleEdit = (sermon: Sermon) => {
    setSelectedSermon(sermon);
    setIsModalOpen(true);
  };

  const handleDelete = (sermon: Sermon) => {
    setSermonToDelete(sermon)
  };

  const filteredSermons = sermons.filter((sermon) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      sermon.title?.toLowerCase().includes(term) ||
      sermon.speaker?.toLowerCase().includes(term) ||
      sermon.scriptures?.toLowerCase().includes(term) ||
      sermon.tags?.toLowerCase().includes(term)
    );
  });



  return (
    <div className="space-y-6">
      <PageHeader
        title="Sermons"
        description="Manage video sermons and messages"
        actionLabel="Upload Sermon"
        onAction={() => {
          setSelectedSermon(null);
          setIsModalOpen(true);
        }}
      />

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search sermons..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

      </div>

      {/* Table */}
      <Table
        columns={columns}
        data={filteredSermons}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedSermon(null);
        }}
        title={selectedSermon ? 'Edit Sermon' : 'Upload Sermon'}
        size="lg"
      >
        <SermonForm
          key={selectedSermon?.id ?? 'new'}
          initialData={selectedSermon}

          onSuccess={() => {
            setIsModalOpen(false)
            setSelectedSermon(null)
          }}

        />
      </Modal>

      <DeleteSermonModal
        sermon={sermonToDelete}
        isOpen={!!sermonToDelete}
        onClose={() => setSermonToDelete(null)}
        onConfirm={deleteSermon}

      />
    </div>
  );
};

export default SermonsPage;