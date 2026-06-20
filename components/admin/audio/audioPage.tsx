'use client';

import React, { useState } from 'react';
import { Search, Filter, Headphones } from 'lucide-react';
import PageHeader from '../pageHeader';
import Table from '../table';
import Modal from '../modal';
import Input from '../input';
import Select from '../select';
import FileUpload from '../fileUpload';
import Textarea from '../textarea';
import AudioForm from './audioForm';
import { useAudio } from '@/lib/hooks/useAudio';
import { type Audio } from '@/lib/hooks/useAudio';
import DeleteAudioModal from './deleteAudio';

const AudioPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAudio, setSelectedAudio] = useState<Audio | null>(null);
  const [audioToDelete, setAudioToDelete] = useState<Audio | null>(null)
  const { audios, deleteAudio} = useAudio()

  const columns = [
    {
      key: 'title',
      label: 'Title',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
            <Headphones className="h-4 w-4 text-orange-600" />
          </div>
          <span className="font-medium">{value}</span>
        </div>
      ),
    },
    { key: 'speaker', label: 'Speaker' },
    { key: 'date', label: 'Date' },
    { key: 'duration', label: 'Duration' },
    
  
  ];

  const handleEdit = (audio: Audio) => {
    setSelectedAudio(audio);
    setIsModalOpen(true);
  };

  const handleDelete = (audio: Audio) => {
   setAudioToDelete(audio)
  };

    
  const filteredAudios = audios.filter((audio) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      audio.title?.toLowerCase().includes(term) ||
      audio.speaker?.toLowerCase().includes(term) ||
      audio.scriptures?.toLowerCase().includes(term) ||
      audio.tags?.toLowerCase().includes(term)
    );
  });


  return (
    <div className="space-y-6">
      <PageHeader
        title="Audio Messages"
        description="Manage audio sermons and teachings"
        actionLabel="Upload Audio"
        onAction={() => {
          setSelectedAudio(null);
          setIsModalOpen(true);
        }}
      />

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search audio messages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
        </div>
       
      </div>

      {/* Table */}
      <Table
        columns={columns}
        data={filteredAudios}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedAudio(null);
        }}
        title={selectedAudio ? 'Edit Audio Message' : 'Upload Audio Message'}
        size="lg"
      >
        <AudioForm 
         key={selectedAudio?.id ?? 'new'}
          initialData={selectedAudio}

          onSuccess={() => {
            setIsModalOpen(false)
            setSelectedAudio(null)
          }}
        
        />
      </Modal>

      <DeleteAudioModal 
      audio={audioToDelete}
      isOpen={!!audioToDelete}
      onClose={()=> setAudioToDelete(null)}
      onConfirm={deleteAudio}
      
      />
    </div>
  );
};

export default AudioPage;
