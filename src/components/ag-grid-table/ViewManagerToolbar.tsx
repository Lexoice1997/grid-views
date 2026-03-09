'use client';

import { useState } from 'react';
import { GridViewData } from './types';

interface ViewManagerToolbarProps {
  views: GridViewData[];
  activeViewId: string | null;
  hasUnsavedChanges: boolean;
  onSelectView: (viewId: string) => void;
  onSave: () => void;
  onSaveAsNew: (name: string) => void;
  onDelete: (viewId: string) => void;
  onReset: () => void;
}

export default function ViewManagerToolbar({
                                             views,
                                             activeViewId,
                                             hasUnsavedChanges,
                                             onSelectView,
                                             onSave,
                                             onSaveAsNew,
                                             onDelete,
                                             onReset,
                                           }: ViewManagerToolbarProps) {
  const [showSaveAs, setShowSaveAs] = useState(false);
  const [newViewName, setNewViewName] = useState('');

  const handleSaveAs = () => {
    if (newViewName.trim()) {
      onSaveAsNew(newViewName.trim());
      setNewViewName('');
      setShowSaveAs(false);
    }
  };

  return (
    <div className="flex items-center gap-3 mb-3 flex-wrap">
      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-400">View:</label>
        <select
          value={activeViewId || ''}
          onChange={(e) => onSelectView(e.target.value)}
          className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-500"
        >
          <option value="">Default</option>
          {views.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ))}
        </select>
      </div>

      {hasUnsavedChanges && (
        <span className="text-xs text-yellow-400 flex items-center gap-1">
          <span className="w-2 h-2 bg-yellow-400 rounded-full inline-block" />
          Unsaved changes
        </span>
      )}

      <div className="flex items-center gap-2 ml-auto">
        {activeViewId && (
          <button
            onClick={onSave}
            className="px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            Save
          </button>
        )}

        {!showSaveAs ? (
          <button
            onClick={() => setShowSaveAs(true)}
            className="px-3 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            Save As...
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={newViewName}
              onChange={(e) => setNewViewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSaveAs()}
              placeholder="View name"
              className="px-3 py-1.5 text-sm bg-gray-800 border border-gray-600 text-white rounded-lg focus:outline-none focus:border-blue-500"
              autoFocus
            />
            <button
              onClick={handleSaveAs}
              className="px-3 py-1.5 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              Create
            </button>
            <button
              onClick={() => {
                setShowSaveAs(false);
                setNewViewName('');
              }}
              className="px-3 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        )}

        <button
          onClick={onReset}
          className="px-3 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
        >
          Reset
        </button>

        {activeViewId && (
          <button
            onClick={() => {
              if (confirm('Удалить этот view?')) {
                onDelete(activeViewId);
              }
            }}
            className="px-3 py-1.5 text-sm bg-red-600/20 hover:bg-red-600/40 text-red-400 rounded-lg transition-colors"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}
