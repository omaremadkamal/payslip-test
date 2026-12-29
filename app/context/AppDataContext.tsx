"use client";

import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import {
  Employee,
  Member,
  PayrollRun,
  sampleEmployees,
  sampleMembers,
  sampleRuns,
} from "../lib/data";

interface AppData {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  runs: PayrollRun[];
  setRuns: React.Dispatch<React.SetStateAction<PayrollRun[]>>;
  members: Member[];
  setMembers: React.Dispatch<React.SetStateAction<Member[]>>;
  organizations: string[];
  setOrganizations: React.Dispatch<React.SetStateAction<string[]>>;
  branches: string[];
  setBranches: React.Dispatch<React.SetStateAction<string[]>>;
  pendingImport: { file: string; rows: Employee[] } | null;
  setPendingImport: (value: { file: string; rows: Employee[] } | null) => void;
  notify: (message: string) => void;
}

const AppDataContext = createContext<AppData | undefined>(undefined);

/**
 * Demo state for the app screens. It lives in memory only, so a page refresh
 * restores the sample data. Swap the setters for API calls when there is a backend.
 */
export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [employees, setEmployees] = useState(sampleEmployees);
  const [runs, setRuns] = useState(sampleRuns);
  const [members, setMembers] = useState(sampleMembers);
  const [organizations, setOrganizations] = useState(["dliver.io"]);
  const [branches, setBranches] = useState(["Cairo", "Alexandria"]);
  const [pendingImport, setPendingImport] = useState<AppData["pendingImport"]>(null);
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const notify = useCallback((message: string) => {
    clearTimeout(timer.current);
    setToast(message);
    timer.current = setTimeout(() => setToast(""), 3500);
  }, []);

  const value = useMemo(
    () => ({
      employees, setEmployees, runs, setRuns, members, setMembers,
      organizations, setOrganizations, branches, setBranches,
      pendingImport, setPendingImport, notify,
    }),
    [employees, runs, members, organizations, branches, pendingImport, notify],
  );

  return (
    <AppDataContext.Provider value={value}>
      {children}
      <div aria-live="polite" className="no-print fixed inset-x-4 bottom-6 z-[100] flex justify-center pointer-events-none">
        {toast && (
          <div className="rounded-xl bg-gray-900 px-5 py-3 text-sm font-medium text-white shadow-lg">
            {toast}
          </div>
        )}
      </div>
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(AppDataContext);
  if (!context) throw new Error("useAppData must be used within an AppDataProvider");
  return context;
}
