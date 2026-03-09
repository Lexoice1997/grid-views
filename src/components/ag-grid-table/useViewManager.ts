'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { GridViewData } from './types';

export function useViewManager(tableKey: string) {
  const [views, setViews] = useState<GridViewData[]>([]);
  const [activeViewId, setActiveViewId] = useState<string | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchViews = useCallback(async () => {
    const { data } = await supabase
      .from('views')
      .select('id, name, column_state, filter_model, sort_model, is_default')
      .eq('table_key', tableKey)
      .order('created_at', { ascending: true });

    if (data) {
      setViews(data);
      // Выбрать default view или первый
      const defaultView = data.find((v) => v.is_default) || data[0];
      if (defaultView && !activeViewId) {
        setActiveViewId(defaultView.id);
      }
    }
    setLoading(false);
  }, [tableKey, supabase, activeViewId]);

  useEffect(() => {
     fetchViews();
  }, [fetchViews]);

  const saveView = useCallback(
    async (state: {
      column_state: Record<string, unknown>[];
      filter_model: Record<string, unknown>;
      sort_model: Record<string, unknown>[];
    }) => {
      if (!activeViewId) return;
      await supabase
        .from('views')
        .update({
          column_state: state.column_state,
          filter_model: state.filter_model,
          sort_model: state.sort_model,
          updated_at: new Date().toISOString(),
        })
        .eq('id', activeViewId);

      setHasUnsavedChanges(false);
      await fetchViews();
    },
    [activeViewId, supabase, fetchViews]
  );

  const saveAsNewView = useCallback(
    async (
      name: string,
      state: {
        column_state: Record<string, unknown>[];
        filter_model: Record<string, unknown>;
        sort_model: Record<string, unknown>[];
      }
    ) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from('views')
        .insert({
          user_id: user.id,
          table_key: tableKey,
          name,
          column_state: state.column_state,
          filter_model: state.filter_model,
          sort_model: state.sort_model,
        })
        .select('id')
        .single();

      if (data) {
        setActiveViewId(data.id);
        setHasUnsavedChanges(false);
        await fetchViews();
      }
    },
    [tableKey, supabase, fetchViews]
  );

  const deleteView = useCallback(
    async (viewId: string) => {
      await supabase.from('views').delete().eq('id', viewId);

      if (activeViewId === viewId) {
        setActiveViewId(null);
      }
      await fetchViews();
    },
    [activeViewId, supabase, fetchViews]
  );

  const activeView = views.find((v) => v.id === activeViewId) || null;

  return {
    views,
    activeView,
    activeViewId,
    setActiveViewId,
    hasUnsavedChanges,
    setHasUnsavedChanges,
    saveView,
    saveAsNewView,
    deleteView,
    loading,
  };
}