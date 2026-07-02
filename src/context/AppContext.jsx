import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const AppContext = createContext(null);

const LS_KEYS = {
  theme: 'tvk_theme',
  complaints: 'tvk_complaints',
  appointments: 'tvk_appointments',
  volunteers: 'tvk_volunteers',
};

function readLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLS(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — fail silently, app still works in-memory */
  }
}

export function generateId(prefix) {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const stamp = Date.now().toString().slice(-5);
  return `${prefix}-${stamp}${rand}`;
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => readLS(LS_KEYS.theme, 'light'));
  const [complaints, setComplaints] = useState(() => readLS(LS_KEYS.complaints, []));
  const [appointments, setAppointments] = useState(() => readLS(LS_KEYS.appointments, []));
  const [volunteers, setVolunteers] = useState(() => readLS(LS_KEYS.volunteers, []));
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeLS(LS_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => writeLS(LS_KEYS.complaints, complaints), [complaints]);
  useEffect(() => writeLS(LS_KEYS.appointments, appointments), [appointments]);
  useEffect(() => writeLS(LS_KEYS.volunteers, volunteers), [volunteers]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }, []);

  const pushToast = useCallback((message, type = 'success') => {
    const id = generateId('toast');
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const addComplaint = useCallback((data) => {
    const complaint = {
      id: generateId('TVK'),
      ...data,
      status: 'Submitted',
      createdAt: new Date().toISOString(),
      history: [{ status: 'Submitted', at: new Date().toISOString() }],
    };
    setComplaints((prev) => [complaint, ...prev]);
    return complaint;
  }, []);

  const addAppointment = useCallback((data, complaintId) => {
    const appointment = {
      token: generateId('APT'),
      complaintId: complaintId || null,
      ...data,
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [appointment, ...prev]);
    if (complaintId) {
      setComplaints((prev) =>
        prev.map((c) =>
          c.id === complaintId
            ? {
                ...c,
                status: 'Appointment Requested',
                history: [...c.history, { status: 'Appointment Requested', at: new Date().toISOString() }],
              }
            : c
        )
      );
    }
    return appointment;
  }, []);

  const addVolunteer = useCallback((data) => {
    const volunteer = { id: generateId('VOL'), ...data, joinedAt: new Date().toISOString() };
    setVolunteers((prev) => [volunteer, ...prev]);
    return volunteer;
  }, []);

  const findComplaint = useCallback(
    (id) => complaints.find((c) => c.id.toLowerCase() === id.trim().toLowerCase()),
    [complaints]
  );

  const value = {
    theme,
    toggleTheme,
    toasts,
    pushToast,
    complaints,
    addComplaint,
    appointments,
    addAppointment,
    volunteers,
    addVolunteer,
    findComplaint,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
