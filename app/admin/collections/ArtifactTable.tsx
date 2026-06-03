'use client';

import { FiEdit2, FiTrash2, FiEye } from 'react-icons/fi';
import Image from 'next/image';
import type { Artifact } from '@/app/collections/data';

interface ArtifactTableProps {
  artifacts: Artifact[];
  onEdit: (artifact: Artifact) => void;
  onDelete: (slug: string) => void;
}

export default function ArtifactTable({ artifacts, onEdit, onDelete }: ArtifactTableProps) {
  if (artifacts.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No artifacts found in this collection.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-4 md:mx-0">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Category</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden lg:table-cell">Era</th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {artifacts.map((artifact) => (
            <tr key={artifact.slug} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 whitespace-nowrap">
                <div className="relative w-10 h-10 rounded-md overflow-hidden bg-gray-100">
                  <Image
                    src={artifact.image}
                    alt={artifact.nameEn}
                    fill
                    className="object-cover"
                  />
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="font-medium text-gray-900">{artifact.nameEn}</div>
                <div className="text-xs text-gray-500 md:hidden">{artifact.category}</div>
              </td>
              <td className="px-4 py-3 whitespace-nowrap hidden md:table-cell">
                <span className="capitalize text-sm text-gray-600">{artifact.category.replace('-', ' ')}</span>
              </td>
              <td className="px-4 py-3 whitespace-nowrap hidden lg:table-cell text-sm text-gray-500">
                {artifact.era || '—'}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => onEdit(artifact)}
                    className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
                    title="Edit"
                  >
                    <FiEdit2 size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(artifact.slug)}
                    className="p-1 text-gray-500 hover:text-red-600 transition-colors"
                    title="Delete"
                  >
                    <FiTrash2 size={18} />
                  </button>
                  <button
                    className="p-1 text-gray-500 hover:text-green-600 transition-colors"
                    title="View"
                  >
                    <FiEye size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}