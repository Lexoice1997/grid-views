'use client';

import { useRef, useCallback, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { GridReadyEvent, ColumnState } from 'ag-grid-community';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { AGGridTableProps } from './types';
import { useViewManager } from './useViewManager';
import ViewManagerToolbar from './ViewManagerToolbar';

ModuleRegistry.registerModules([AllCommunityModule]);

export default function AGGridTable<T>({
                                         tableKey,
                                         rowData,
                                         columnDefs,
                                         onSortChanged,
                                         onFilterChanged,
                                       }: AGGridTableProps<T>) {
  const gridRef = useRef<AgGridReact<T>>(null);
  const {
    views,
    activeView,
    activeViewId,
    setActiveViewId,
    hasUnsavedChanges,
    setHasUnsavedChanges,
    saveView,
    saveAsNewView,
    deleteView,
  } = useViewManager(tableKey);

  const getGridState = useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return null;
    return {
      column_state: api.getColumnState() as unknown as Record<string, unknown>[],
      filter_model: api.getFilterModel() as Record<string, unknown>,
      sort_model: api.getColumnState()
        .filter((c: ColumnState) => c.sort)
        .map((c: ColumnState) => ({ colId: c.colId, sort: c.sort, sortIndex: c.sortIndex })) as unknown as Record<string, unknown>[],
    };
  }, []);

  const applyView = useCallback(
    (view: typeof activeView) => {
      const api = gridRef.current?.api;
      if (!api || !view) return;

      if (view.column_state) {
        api.applyColumnState({
          state: view.column_state as unknown as ColumnState[],
          applyOrder: true,
        });
      }
      if (view.filter_model) {
        api.setFilterModel(view.filter_model);
      }
    },
    []
  );

  useEffect(() => {
    if (activeView) {
      applyView(activeView);
      setHasUnsavedChanges(false);
    }
  }, [activeView, applyView, setHasUnsavedChanges]);

  const handleGridReady = useCallback(
    (_event: GridReadyEvent) => {
      if (activeView) {
        applyView(activeView);
      }
    },
    [activeView, applyView]
  );

  const handleStateChanged = useCallback(() => {
    setHasUnsavedChanges(true);
  }, [setHasUnsavedChanges]);

  const handleSortChanged = useCallback(() => {
    setHasUnsavedChanges(true);
    if (onSortChanged) {
      const api = gridRef.current?.api;
      if (api) {
        const sortModel = api.getColumnState()
          .filter((c: ColumnState) => c.sort)
          .map((c: ColumnState) => ({ colId: c.colId, sort: c.sort, sortIndex: c.sortIndex }));
        onSortChanged(sortModel as unknown as Record<string, unknown>[]);
      }
    }
  }, [onSortChanged, setHasUnsavedChanges]);

  const handleFilterChanged = useCallback(() => {
    setHasUnsavedChanges(true);
    if (onFilterChanged) {
      const api = gridRef.current?.api;
      if (api) {
        onFilterChanged(api.getFilterModel() as Record<string, unknown>);
      }
    }
  }, [onFilterChanged, setHasUnsavedChanges]);

  const handleSave = useCallback(() => {
    const state = getGridState();
    if (state) saveView(state);
  }, [getGridState, saveView]);

  const handleSaveAsNew = useCallback(
    (name: string) => {
      const state = getGridState();
      if (state) saveAsNewView(name, state);
    },
    [getGridState, saveAsNewView]
  );

  const handleReset = useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return;
    api.resetColumnState();
    api.setFilterModel(null);
    setHasUnsavedChanges(false);
    setActiveViewId(null);
  }, [setHasUnsavedChanges, setActiveViewId]);

  const handleSelectView = useCallback(
    (viewId: string) => {
      if (!viewId) {
        handleReset();
        return;
      }
      setActiveViewId(viewId);
    },
    [setActiveViewId, handleReset]
  );

  return (
    <div className="flex flex-col h-full">
      <ViewManagerToolbar
        views={views}
        activeViewId={activeViewId}
        hasUnsavedChanges={hasUnsavedChanges}
        onSelectView={handleSelectView}
        onSave={handleSave}
        onSaveAsNew={handleSaveAsNew}
        onDelete={deleteView}
        onReset={handleReset}
      />

      <div className="flex-1 ag-theme-alpine-dark">
        <AgGridReact<T>
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={{
            sortable: true,
            filter: true,
            resizable: true,
            floatingFilter: true,
          }}
          animateRows
          onGridReady={handleGridReady}
          onColumnMoved={handleStateChanged}
          onColumnResized={handleStateChanged}
          onColumnVisible={handleStateChanged}
          onSortChanged={handleSortChanged}
          onFilterChanged={handleFilterChanged}
        />
      </div>
    </div>
  );
}
