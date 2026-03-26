import { useState, useEffect } from "react";

// ─── DATA STORE ────────────────────────────────────────────────────────────────
const initialData = {
  clients: [
    { id: 1, name: "Priya Sharma", phone: "9876543210", email: "priya@email.com", dob: "1990-05-15", gender: "Female", address: "12 Anna Nagar, Chennai", joinDate: "2025-01-10", type: "Package" },
    { id: 2, name: "Rajesh Kumar", phone: "9812345678", email: "rajesh@email.com", dob: "1985-08-22", gender: "Male", address: "45 T Nagar, Chennai", joinDate: "2025-02-14", type: "Regular" },
    { id: 3, name: "Meena Iyer", phone: "9934567890", email: "meena@email.com", dob: "1978-11-03", gender: "Female", address: "7 Adyar, Chennai", joinDate: "2025-03-01", type: "Package" },
  ],
  staff: [
    { id: 1, name: "Dr. Anand Raj", role: "Senior Therapist", phone: "9845678901", email: "anand@kyochi.com", joinDate: "2024-06-01", status: "Active", salary: 35000 },
    { id: 2, name: "Lakshmi Devi", role: "Therapist", phone: "9712345678", email: "lakshmi@kyochi.com", joinDate: "2024-08-15", status: "Active", salary: 28000 },
    { id: 3, name: "Suresh Babu", role: "Receptionist", phone: "9667890123", email: "suresh@kyochi.com", joinDate: "2024-09-01", status: "Active", salary: 18000 },
  ],
  therapies: [
    { id: 1, name: "Basic Foot Reflexology", duration: 45, price: 800, description: "Gentle pressure on reflex points" },
    { id: 2, name: "Deep Tissue Reflexology", duration: 60, price: 1200, description: "Intensive deep pressure therapy" },
    { id: 3, name: "Aromatherapy Reflexology", duration: 60, price: 1500, description: "Combined with essential oils" },
    { id: 4, name: "Hot Stone Reflexology", duration: 75, price: 1800, description: "Warm stones with reflexology" },
  ],
  packages: [
    { id: 1, name: "Wellness Starter", sessions: 5, price: 3500, validity: 30, description: "Perfect for beginners" },
    { id: 2, name: "Healing Journey", sessions: 10, price: 6500, validity: 60, description: "Deep therapeutic journey" },
    { id: 3, name: "Monthly Bliss", sessions: 15, price: 9000, validity: 90, description: "Complete wellness program" },
  ],
  clientEntries: [
    { id: 1, clientId: 1, clientName: "Priya Sharma", therapyId: 1, therapyName: "Basic Foot Reflexology", therapist: "Dr. Anand Raj", date: "2026-03-25", time: "10:00", amount: 800, type: "Regular", status: "Completed", notes: "First visit" },
    { id: 2, clientId: 2, clientName: "Rajesh Kumar", therapyId: 2, therapyName: "Deep Tissue Reflexology", therapist: "Lakshmi Devi", date: "2026-03-25", time: "11:30", amount: 1200, type: "Regular", status: "Completed", notes: "" },
    { id: 3, clientId: 3, clientName: "Meena Iyer", therapyId: 3, therapyName: "Aromatherapy Reflexology", therapist: "Dr. Anand Raj", date: "2026-03-26", time: "09:00", amount: 0, type: "Package", status: "Completed", notes: "Session 3 of 10" },
    { id: 4, clientId: 1, clientName: "Priya Sharma", therapyId: 1, therapyName: "Basic Foot Reflexology", therapist: "Lakshmi Devi", date: "2026-03-26", time: "14:00", amount: 800, type: "Regular", status: "Scheduled", notes: "" },
  ],
  clientTracker: [
    { id: 1, clientId: 1, clientName: "Priya Sharma", packageName: "Wellness Starter", totalSessions: 5, usedSessions: 2, startDate: "2026-02-01", expiryDate: "2026-03-01" },
    { id: 2, clientId: 3, clientName: "Meena Iyer", packageName: "Healing Journey", totalSessions: 10, usedSessions: 3, startDate: "2026-01-15", expiryDate: "2026-03-15" },
  ],
  payments: [
    { id: 1, clientName: "Priya Sharma", date: "2026-03-25", amount: 800, mode: "UPI", type: "Regular Session", status: "Paid" },
    { id: 2, clientName: "Rajesh Kumar", date: "2026-03-25", amount: 1200, mode: "Cash", type: "Regular Session", status: "Paid" },
    { id: 3, clientName: "Meena Iyer", date: "2026-03-20", amount: 6500, mode: "Card", type: "Package Purchase", status: "Paid" },
    { id: 4, clientName: "Priya Sharma", date: "2026-03-26", amount: 800, mode: "UPI", type: "Regular Session", status: "Pending" },
  ],
  expenses: [
    { id: 1, date: "2026-03-25", category: "Rent", description: "Monthly rent payment", amount: 25000, type: "Fixed" },
    { id: 2, date: "2026-03-25", category: "Electricity", description: "Monthly electricity bill", amount: 3200, type: "Fixed" },
    { id: 3, date: "2026-03-25", category: "Supplies", description: "Essential oils & massage creams", amount: 2400, type: "Variable" },
    { id: 4, date: "2026-03-26", category: "Marketing", description: "Instagram ads", amount: 1500, type: "Variable" },
    { id: 5, date: "2026-03-26", category: "Maintenance", description: "AC service", amount: 800, type: "Variable" },
  ],
  incomes: [
    { id: 1, date: "2026-03-25", source: "Regular Sessions", description: "2 sessions collected", amount: 2000, mode: "Mixed" },
    { id: 2, date: "2026-03-25", source: "Package Sale", description: "Healing Journey sold", amount: 6500, mode: "Card" },
    { id: 3, date: "2026-03-26", source: "Regular Sessions", description: "Morning sessions", amount: 800, mode: "UPI" },
  ],
};

// ─── ICONS ─────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 18 }) => {
  const icons = {
    dashboard: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    clients: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    staff: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    entry: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>,
    therapy: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    package: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
    tracker: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    payment: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
    reports: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    finance: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    chevron: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
    trash: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    close: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    foot: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22c-4 0-7-3.5-7-8V8a5 5 0 0 1 10 0v6c0 4.5-3 8-3 8z"/></svg>,
    trending_up: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
    trending_down: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>,
    calendar: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    income: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    expense: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
    eye: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>,
  };
  return icons[name] || null;
};

// ─── STYLES ────────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --gold: #B5A020;
    --gold-dark: #8A7A18;
    --gold-light: #D4BE3A;
    --gold-pale: #F7F2D9;
    --sidebar-bg: #2C2808;
    --sidebar-text: #E8D87F;
    --sidebar-hover: rgba(181,160,32,0.18);
    --sidebar-active: #B5A020;
    --bg: #F4F3EE;
    --surface: #FFFFFF;
    --surface2: #F9F8F4;
    --text-primary: #1A1A14;
    --text-secondary: #6B6B52;
    --text-muted: #9B9B7A;
    --border: #E5E2D0;
    --success: #3D9E6B;
    --danger: #E05252;
    --warning: #E8A030;
    --info: #4A86C8;
    --radius: 14px;
    --shadow: 0 2px 16px rgba(0,0,0,0.08);
    --shadow-lg: 0 8px 32px rgba(0,0,0,0.12);
    --transition: all 0.22s cubic-bezier(0.4,0,0.2,1);
  }

  body { font-family: 'DM Sans', sans-serif; background: var(--bg); color: var(--text-primary); }

  .app { display: flex; height: 100vh; overflow: hidden; }

  /* SIDEBAR */
  .sidebar {
    width: 240px; min-width: 240px; background: var(--sidebar-bg);
    display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden;
    transition: var(--transition); z-index: 100;
  }
  .sidebar.collapsed { width: 72px; min-width: 72px; }
  .sidebar-logo {
    padding: 22px 20px 18px; display: flex; align-items: center; gap: 12px;
    border-bottom: 1px solid rgba(181,160,32,0.2);
  }
  .logo-icon {
    width: 42px; height: 42px; background: var(--gold); border-radius: 12px;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
    color: var(--sidebar-bg); font-size: 20px;
  }
  .logo-text { overflow: hidden; }
  .logo-name { font-family: 'Playfair Display', serif; color: #fff; font-size: 18px; font-weight: 700; white-space: nowrap; }
  .logo-sub { color: var(--gold-light); font-size: 10px; letter-spacing: 2px; text-transform: uppercase; white-space: nowrap; }

  .sidebar-nav { padding: 12px 0; flex: 1; }
  .nav-section-label {
    color: rgba(181,160,32,0.5); font-size: 10px; letter-spacing: 2px;
    text-transform: uppercase; padding: 10px 20px 4px; font-weight: 600;
    white-space: nowrap; overflow: hidden;
  }
  .nav-item {
    display: flex; align-items: center; gap: 12px; padding: 10px 20px;
    color: rgba(232,216,127,0.75); cursor: pointer; transition: var(--transition);
    border-radius: 0; position: relative; white-space: nowrap;
    text-decoration: none; font-size: 14px; font-weight: 400;
  }
  .nav-item:hover { background: var(--sidebar-hover); color: var(--sidebar-text); }
  .nav-item.active {
    background: var(--gold); color: var(--sidebar-bg);
    font-weight: 600;
  }
  .nav-item.active svg { stroke: var(--sidebar-bg); }
  .nav-item .nav-icon { flex-shrink: 0; }
  .nav-label { flex: 1; }
  .nav-chevron { transition: transform 0.2s; flex-shrink: 0; }
  .nav-chevron.open { transform: rotate(180deg); }
  .sub-nav { overflow: hidden; transition: max-height 0.25s ease; }
  .sub-nav-item {
    display: flex; align-items: center; gap: 8px;
    padding: 8px 20px 8px 52px; color: rgba(232,216,127,0.6);
    cursor: pointer; transition: var(--transition); font-size: 13px;
    white-space: nowrap;
  }
  .sub-nav-item:hover { color: var(--sidebar-text); background: var(--sidebar-hover); }
  .sub-nav-item.active { color: var(--gold-light); font-weight: 500; }

  /* MAIN */
  .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }

  .topbar {
    background: var(--surface); border-bottom: 1px solid var(--border);
    padding: 0 28px; height: 62px; display: flex; align-items: center;
    justify-content: space-between; gap: 16px; flex-shrink: 0;
    box-shadow: 0 1px 8px rgba(0,0,0,0.05);
  }
  .topbar-left { display: flex; align-items: center; gap: 14px; }
  .topbar-title { font-family: 'Playfair Display', serif; font-size: 20px; color: var(--text-primary); }
  .topbar-right { display: flex; align-items: center; gap: 12px; }
  .topbar-date { font-size: 13px; color: var(--text-secondary); background: var(--surface2); padding: 6px 12px; border-radius: 8px; border: 1px solid var(--border); }
  .avatar { width: 36px; height: 36px; background: var(--gold); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; font-weight: 700; font-size: 14px; cursor: pointer; }
  .icon-btn { width: 36px; height: 36px; border: none; background: var(--surface2); border-radius: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; color: var(--text-secondary); transition: var(--transition); }
  .icon-btn:hover { background: var(--gold-pale); color: var(--gold); }

  .content { flex: 1; overflow-y: auto; padding: 28px; }

  /* CARDS */
  .stat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-bottom: 20px; }
  .stat-card {
    border-radius: var(--radius); padding: 22px 24px; position: relative; overflow: hidden;
    display: flex; flex-direction: column; gap: 8px; transition: var(--transition);
    cursor: default;
  }
  .stat-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
  .stat-card.gold { background: linear-gradient(135deg, #B5A020 0%, #8A7A18 100%); color: #fff; }
  .stat-card.light { background: linear-gradient(135deg, #C8C4B0 0%, #A8A490 100%); color: #fff; }
  .stat-card.dark { background: linear-gradient(135deg, #5A584A 0%, #3A3830 100%); color: #fff; }
  .stat-card.success { background: linear-gradient(135deg, #3D9E6B 0%, #2A7A52 100%); color: #fff; }
  .stat-card.info { background: linear-gradient(135deg, #4A86C8 0%, #2D6BAA 100%); color: #fff; }
  .stat-icon { position: absolute; right: 20px; top: 20px; opacity: 0.35; }
  .stat-label { font-size: 13px; font-weight: 500; opacity: 0.85; letter-spacing: 0.3px; }
  .stat-value { font-size: 32px; font-family: 'Playfair Display', serif; font-weight: 700; }
  .stat-sub { font-size: 12px; opacity: 0.7; }

  .collection-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 20px; }
  .collection-card {
    background: var(--surface); border-radius: var(--radius); padding: 22px 28px;
    border: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between;
    transition: var(--transition); box-shadow: var(--shadow);
  }
  .collection-card:hover { border-color: var(--gold); box-shadow: 0 4px 20px rgba(181,160,32,0.12); }
  .collection-label { font-weight: 600; font-size: 15px; color: var(--text-primary); }
  .collection-stats { display: flex; gap: 32px; }
  .collection-stat { text-align: center; }
  .collection-num { font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 700; color: var(--gold); }
  .collection-sub { font-size: 12px; color: var(--text-muted); margin-top: 2px; }

  /* TABLE */
  .card { background: var(--surface); border-radius: var(--radius); border: 1px solid var(--border); box-shadow: var(--shadow); overflow: hidden; }
  .card-header { padding: 18px 22px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .card-title { font-weight: 600; font-size: 15px; color: var(--text-primary); }
  .card-body { padding: 0; }

  .table { width: 100%; border-collapse: collapse; }
  .table th { background: var(--surface2); padding: 11px 16px; text-align: left; font-size: 12px; font-weight: 600; color: var(--text-muted); letter-spacing: 0.5px; text-transform: uppercase; border-bottom: 1px solid var(--border); }
  .table td { padding: 13px 16px; border-bottom: 1px solid var(--border); font-size: 14px; color: var(--text-primary); vertical-align: middle; }
  .table tr:last-child td { border-bottom: none; }
  .table tbody tr { transition: var(--transition); }
  .table tbody tr:hover { background: var(--surface2); }

  /* BADGES */
  .badge { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; letter-spacing: 0.3px; }
  .badge-success { background: #DCFCE7; color: #166534; }
  .badge-warning { background: #FEF3C7; color: #92400E; }
  .badge-danger { background: #FFE4E6; color: #9F1239; }
  .badge-info { background: #DBEAFE; color: #1E40AF; }
  .badge-gold { background: var(--gold-pale); color: var(--gold-dark); }
  .badge-gray { background: #F3F4F6; color: #374151; }
  .badge-fixed { background: #EDE9FE; color: #5B21B6; }
  .badge-variable { background: #FEF3C7; color: #92400E; }

  /* FORMS */
  .page-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 22px; }
  .page-title { font-family: 'Playfair Display', serif; font-size: 26px; color: var(--text-primary); }
  .page-subtitle { font-size: 13px; color: var(--text-muted); margin-top: 3px; }

  .btn { display: inline-flex; align-items: center; gap: 8px; padding: 9px 18px; border-radius: 10px; font-size: 14px; font-weight: 500; cursor: pointer; border: none; transition: var(--transition); font-family: 'DM Sans', sans-serif; }
  .btn-primary { background: var(--gold); color: var(--sidebar-bg); }
  .btn-primary:hover { background: var(--gold-dark); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(181,160,32,0.3); }
  .btn-secondary { background: var(--surface2); color: var(--text-primary); border: 1px solid var(--border); }
  .btn-secondary:hover { background: var(--gold-pale); border-color: var(--gold); }
  .btn-danger { background: #FFE4E6; color: var(--danger); }
  .btn-danger:hover { background: var(--danger); color: #fff; }
  .btn-sm { padding: 6px 12px; font-size: 12px; border-radius: 8px; }
  .btn-icon { width: 32px; height: 32px; padding: 0; border-radius: 8px; justify-content: center; }

  .search-bar { display: flex; align-items: center; gap: 10px; background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 8px 14px; }
  .search-bar input { border: none; background: transparent; outline: none; font-size: 14px; color: var(--text-primary); width: 220px; font-family: 'DM Sans', sans-serif; }
  .search-bar input::placeholder { color: var(--text-muted); }

  /* MODAL */
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 20px; }
  .modal { background: var(--surface); border-radius: var(--radius); width: 100%; max-width: 560px; max-height: 85vh; overflow-y: auto; box-shadow: var(--shadow-lg); }
  .modal-header { padding: 20px 24px 0; display: flex; align-items: center; justify-content: space-between; }
  .modal-title { font-family: 'Playfair Display', serif; font-size: 20px; }
  .modal-body { padding: 20px 24px; }
  .modal-footer { padding: 0 24px 20px; display: flex; gap: 10px; justify-content: flex-end; }

  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .form-grid.single { grid-template-columns: 1fr; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-group.full { grid-column: 1 / -1; }
  .form-label { font-size: 13px; font-weight: 500; color: var(--text-secondary); }
  .form-input { padding: 10px 14px; border: 1.5px solid var(--border); border-radius: 10px; font-size: 14px; outline: none; background: var(--surface2); transition: var(--transition); font-family: 'DM Sans', sans-serif; color: var(--text-primary); }
  .form-input:focus { border-color: var(--gold); background: var(--surface); box-shadow: 0 0 0 3px rgba(181,160,32,0.1); }
  select.form-input { cursor: pointer; }
  textarea.form-input { resize: vertical; min-height: 80px; }

  /* TABS */
  .tabs { display: flex; gap: 4px; background: var(--surface2); padding: 4px; border-radius: 10px; border: 1px solid var(--border); }
  .tab { padding: 8px 18px; border-radius: 8px; font-size: 13px; font-weight: 500; cursor: pointer; transition: var(--transition); color: var(--text-secondary); border: none; background: transparent; font-family: 'DM Sans', sans-serif; }
  .tab.active { background: var(--gold); color: var(--sidebar-bg); }
  .tab:hover:not(.active) { background: var(--gold-pale); color: var(--gold-dark); }

  /* PROGRESS */
  .progress-bar { width: 100%; height: 8px; background: var(--border); border-radius: 4px; overflow: hidden; }
  .progress-fill { height: 100%; background: var(--gold); border-radius: 4px; transition: width 0.5s ease; }
  .progress-fill.danger { background: var(--danger); }
  .progress-fill.success { background: var(--success); }

  /* FINANCE */
  .finance-overview { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; margin-bottom: 20px; }
  .finance-card { background: var(--surface); border-radius: var(--radius); padding: 20px; border: 1px solid var(--border); box-shadow: var(--shadow); transition: var(--transition); }
  .finance-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
  .finance-card-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
  .finance-icon { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
  .finance-icon.income-icon { background: #DCFCE7; color: var(--success); }
  .finance-icon.expense-icon { background: #FFE4E6; color: var(--danger); }
  .finance-icon.fixed-icon { background: #EDE9FE; color: #7C3AED; }
  .finance-icon.variable-icon { background: #FEF3C7; color: #B45309; }
  .finance-amount { font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 700; }
  .finance-amount.income { color: var(--success); }
  .finance-amount.expense { color: var(--danger); }
  .finance-amount.net-positive { color: var(--success); }
  .finance-amount.net-negative { color: var(--danger); }
  .finance-label { font-size: 13px; color: var(--text-muted); margin-top: 2px; }

  /* DATE FILTER */
  .date-filter { display: flex; align-items: center; gap: 10px; }
  .date-filter input { padding: 8px 14px; border: 1.5px solid var(--border); border-radius: 10px; font-size: 13px; outline: none; background: var(--surface2); font-family: 'DM Sans', sans-serif; color: var(--text-primary); transition: var(--transition); }
  .date-filter input:focus { border-color: var(--gold); background: var(--surface); }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }

  /* EMPTY STATE */
  .empty-state { text-align: center; padding: 48px 24px; color: var(--text-muted); }
  .empty-state svg { opacity: 0.3; margin-bottom: 12px; }
  .empty-state p { font-size: 14px; }

  /* RESPONSIVE pill */
  .pill-row { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; }
  .pill { padding: 6px 16px; border-radius: 20px; font-size: 13px; font-weight: 500; cursor: pointer; border: 1.5px solid var(--border); background: var(--surface); color: var(--text-secondary); transition: var(--transition); }
  .pill.active { background: var(--gold); border-color: var(--gold); color: var(--sidebar-bg); }
  .pill:hover:not(.active) { border-color: var(--gold); color: var(--gold); }

  /* CHART BARS */
  .mini-chart { display: flex; align-items: flex-end; gap: 4px; height: 60px; }
  .mini-bar { flex: 1; background: var(--gold); border-radius: 3px 3px 0 0; opacity: 0.8; transition: var(--transition); }
  .mini-bar:hover { opacity: 1; }
  .mini-bar.expense-bar { background: var(--danger); }

  /* RESPONSIVE adjustments */
  @media (max-width: 1200px) {
    .finance-overview { grid-template-columns: repeat(2, 1fr); }
    .stat-grid { grid-template-columns: repeat(2, 1fr); }
  }
`;

// ─── MODALS ────────────────────────────────────────────────────────────────────
const Modal = ({ title, onClose, children, footer }) => (
  <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
    <div className="modal">
      <div className="modal-header">
        <h3 className="modal-title">{title}</h3>
        <button className="icon-btn" onClick={onClose}><Icon name="close" size={16} /></button>
      </div>
      <div className="modal-body">{children}</div>
      {footer && <div className="modal-footer">{footer}</div>}
    </div>
  </div>
);

// ─── PAGES ─────────────────────────────────────────────────────────────────────

// DASHBOARD
const DashboardPage = ({ data }) => {
  const today = "2026-03-26";
  const yesterday = "2026-03-25";
  const todayEntries = data.clientEntries.filter(e => e.date === today && e.status === "Completed");
  const yestEntries = data.clientEntries.filter(e => e.date === yesterday && e.status === "Completed");
  const todayAmt = todayEntries.reduce((s, e) => s + e.amount, 0);
  const yestAmt = yestEntries.reduce((s, e) => s + e.amount, 0);
  const packageClients = data.clientTracker.length;
  const regularClients = data.clients.filter(c => c.type === "Regular").length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Welcome back — here's what's happening today</p>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat-card gold">
          <div className="stat-icon"><Icon name="clients" size={40} /></div>
          <div className="stat-label">Total Clients</div>
          <div className="stat-value">{data.clients.length}</div>
          <div className="stat-sub">↑ 3 this month</div>
        </div>
        <div className="stat-card light">
          <div className="stat-icon"><Icon name="package" size={40} /></div>
          <div className="stat-label">Package Clients</div>
          <div className="stat-value">{packageClients}</div>
          <div className="stat-sub">Active packages</div>
        </div>
        <div className="stat-card dark">
          <div className="stat-icon"><Icon name="payment" size={40} /></div>
          <div className="stat-label">Regular Sessions</div>
          <div className="stat-value">{regularClients}</div>
          <div className="stat-sub">Walk-in clients</div>
        </div>
      </div>

      <div className="collection-grid">
        <div className="collection-card">
          <div className="collection-label">Yesterday's Collection</div>
          <div className="collection-stats">
            <div className="collection-stat">
              <div className="collection-num">{yestEntries.length}</div>
              <div className="collection-sub">Sessions</div>
            </div>
            <div className="collection-stat">
              <div className="collection-num">₹{yestAmt.toLocaleString()}</div>
              <div className="collection-sub">Revenue</div>
            </div>
          </div>
        </div>
        <div className="collection-card">
          <div className="collection-label">Today's Collection</div>
          <div className="collection-stats">
            <div className="collection-stat">
              <div className="collection-num">{todayEntries.length}</div>
              <div className="collection-sub">Sessions</div>
            </div>
            <div className="collection-stat">
              <div className="collection-num">₹{todayAmt.toLocaleString()}</div>
              <div className="collection-sub">Revenue</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Today's Sessions</span>
          <span className="badge badge-gold">{today}</span>
        </div>
        <div className="card-body">
          <table className="table">
            <thead><tr>
              <th>Client</th><th>Therapy</th><th>Therapist</th><th>Time</th><th>Amount</th><th>Status</th>
            </tr></thead>
            <tbody>
              {data.clientEntries.filter(e => e.date === today).map(e => (
                <tr key={e.id}>
                  <td><strong>{e.clientName}</strong></td>
                  <td>{e.therapyName}</td>
                  <td>{e.therapist}</td>
                  <td>{e.time}</td>
                  <td>{e.type === "Package" ? <span className="badge badge-info">Package</span> : `₹${e.amount}`}</td>
                  <td><span className={`badge badge-${e.status === "Completed" ? "success" : "warning"}`}>{e.status}</span></td>
                </tr>
              ))}
              {data.clientEntries.filter(e => e.date === today).length === 0 && (
                <tr><td colSpan={6}><div className="empty-state"><p>No sessions today yet</p></div></td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// CLIENT MANAGEMENT
const ClientManagement = ({ data, setData }) => {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editClient, setEditClient] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", dob: "", gender: "Female", address: "", type: "Regular" });

  const filtered = data.clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  );

  const openAdd = () => { setEditClient(null); setForm({ name: "", phone: "", email: "", dob: "", gender: "Female", address: "", type: "Regular" }); setShowModal(true); };
  const openEdit = (c) => { setEditClient(c); setForm({ ...c }); setShowModal(true); };
  const save = () => {
    if (!form.name || !form.phone) return;
    if (editClient) {
      setData(d => ({ ...d, clients: d.clients.map(c => c.id === editClient.id ? { ...c, ...form } : c) }));
    } else {
      setData(d => ({ ...d, clients: [...d.clients, { ...form, id: Date.now(), joinDate: new Date().toISOString().split("T")[0] }] }));
    }
    setShowModal(false);
  };
  const del = (id) => setData(d => ({ ...d, clients: d.clients.filter(c => c.id !== id) }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Client Management</h1>
          <p className="page-subtitle">{data.clients.length} registered clients</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={16} />Add Client</button>
      </div>

      <div className="card">
        <div className="card-header">
          <span className="card-title">All Clients</span>
          <div className="search-bar">
            <Icon name="search" size={16} /><input placeholder="Search by name or phone..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="card-body">
          <table className="table">
            <thead><tr><th>#</th><th>Name</th><th>Phone</th><th>Email</th><th>Gender</th><th>Type</th><th>Joined</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id}>
                  <td>{i + 1}</td>
                  <td><strong>{c.name}</strong></td>
                  <td>{c.phone}</td>
                  <td>{c.email}</td>
                  <td>{c.gender}</td>
                  <td><span className={`badge badge-${c.type === "Package" ? "gold" : "info"}`}>{c.type}</span></td>
                  <td>{c.joinDate}</td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn btn-sm btn-secondary btn-icon" onClick={() => openEdit(c)}><Icon name="edit" size={13} /></button>
                      <button className="btn btn-sm btn-danger btn-icon" onClick={() => del(c.id)}><Icon name="trash" size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal title={editClient ? "Edit Client" : "Add New Client"} onClose={() => setShowModal(false)}
          footer={<><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={save}>Save Client</button></>}>
          <div className="form-grid">
            {[["Full Name","name","text"],["Phone","phone","tel"],["Email","email","email"],["Date of Birth","dob","date"]].map(([l,k,t]) => (
              <div className="form-group" key={k}>
                <label className="form-label">{l}</label>
                <input className="form-input" type={t} value={form[k] || ""} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
              </div>
            ))}
            <div className="form-group">
              <label className="form-label">Gender</label>
              <select className="form-input" value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}>
                <option>Female</option><option>Male</option><option>Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Client Type</label>
              <select className="form-input" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                <option>Regular</option><option>Package</option>
              </select>
            </div>
            <div className="form-group full">
              <label className="form-label">Address</label>
              <textarea className="form-input" value={form.address || ""} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// STAFF MANAGEMENT
const StaffManagement = ({ data, setData }) => {
  const [showModal, setShowModal] = useState(false);
  const [editStaff, setEditStaff] = useState(null);
  const [form, setForm] = useState({ name: "", role: "Therapist", phone: "", email: "", joinDate: "", status: "Active", salary: "" });

  const openAdd = () => { setEditStaff(null); setForm({ name: "", role: "Therapist", phone: "", email: "", joinDate: "", status: "Active", salary: "" }); setShowModal(true); };
  const openEdit = (s) => { setEditStaff(s); setForm({ ...s }); setShowModal(true); };
  const save = () => {
    if (!form.name) return;
    if (editStaff) {
      setData(d => ({ ...d, staff: d.staff.map(s => s.id === editStaff.id ? { ...s, ...form } : s) }));
    } else {
      setData(d => ({ ...d, staff: [...d.staff, { ...form, id: Date.now() }] }));
    }
    setShowModal(false);
  };
  const del = (id) => setData(d => ({ ...d, staff: d.staff.filter(s => s.id !== id) }));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Staff Management</h1>
          <p className="page-subtitle">{data.staff.length} team members</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={16} />Add Staff</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 20 }}>
        {data.staff.map(s => (
          <div className="card" key={s.id} style={{ padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 20, fontFamily: "Playfair Display, serif", flexShrink: 0 }}>
                {s.name[0]}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{s.name}</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{s.role}</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13, color: "var(--text-secondary)" }}>
              <div>📞 {s.phone}</div>
              <div>📧 {s.email}</div>
              <div>💰 ₹{Number(s.salary).toLocaleString()}/mo</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <span className={`badge badge-${s.status === "Active" ? "success" : "danger"}`}>{s.status}</span>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="btn btn-sm btn-secondary btn-icon" onClick={() => openEdit(s)}><Icon name="edit" size={13} /></button>
                  <button className="btn btn-sm btn-danger btn-icon" onClick={() => del(s.id)}><Icon name="trash" size={13} /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title={editStaff ? "Edit Staff" : "Add Staff Member"} onClose={() => setShowModal(false)}
          footer={<><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={save}>Save</button></>}>
          <div className="form-grid">
            {[["Full Name","name","text"],["Phone","phone","tel"],["Email","email","email"],["Join Date","joinDate","date"],["Salary (₹)","salary","number"]].map(([l,k,t]) => (
              <div className="form-group" key={k}>
                <label className="form-label">{l}</label>
                <input className="form-input" type={t} value={form[k] || ""} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
              </div>
            ))}
            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-input" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
                <option>Senior Therapist</option><option>Therapist</option><option>Receptionist</option><option>Manager</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-input" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option>Active</option><option>On Leave</option><option>Inactive</option>
              </select>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// CLIENT ENTRY
const ClientEntry = ({ data, setData, subPage }) => {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ clientId: "", therapyId: "", therapist: "", date: new Date().toISOString().split("T")[0], time: "", amount: "", type: "Regular", status: "Completed", notes: "" });

  const filtered = data.clientEntries.filter(e =>
    e.clientName.toLowerCase().includes(search.toLowerCase()) ||
    e.therapyName.toLowerCase().includes(search.toLowerCase())
  );

  const save = () => {
    const client = data.clients.find(c => c.id === Number(form.clientId));
    const therapy = data.therapies.find(t => t.id === Number(form.therapyId));
    if (!client || !therapy) return;
    setData(d => ({ ...d, clientEntries: [...d.clientEntries, {
      id: Date.now(), clientId: client.id, clientName: client.name,
      therapyId: therapy.id, therapyName: therapy.name,
      therapist: form.therapist, date: form.date, time: form.time,
      amount: Number(form.amount), type: form.type, status: form.status, notes: form.notes,
    }] }));
    setShowModal(false);
  };

  const del = (id) => setData(d => ({ ...d, clientEntries: d.clientEntries.filter(e => e.id !== id) }));

  if (subPage === "add") return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Add Client Entry</h1><p className="page-subtitle">Record a new therapy session</p></div>
      </div>
      <div className="card" style={{ maxWidth: 680 }}>
        <div className="card-header"><span className="card-title">Session Details</span></div>
        <div className="card-body" style={{ padding: 24 }}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Client</label>
              <select className="form-input" value={form.clientId} onChange={e => setForm(f => ({ ...f, clientId: e.target.value }))}>
                <option value="">Select client...</option>
                {data.clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Therapy</label>
              <select className="form-input" value={form.therapyId} onChange={e => {
                const th = data.therapies.find(t => t.id === Number(e.target.value));
                setForm(f => ({ ...f, therapyId: e.target.value, amount: th ? th.price : "" }));
              }}>
                <option value="">Select therapy...</option>
                {data.therapies.map(t => <option key={t.id} value={t.id}>{t.name} — ₹{t.price}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Therapist</label>
              <select className="form-input" value={form.therapist} onChange={e => setForm(f => ({ ...f, therapist: e.target.value }))}>
                <option value="">Select therapist...</option>
                {data.staff.filter(s => s.role.includes("Therapist")).map(s => <option key={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Session Type</label>
              <select className="form-input" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                <option>Regular</option><option>Package</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input type="date" className="form-input" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Time</label>
              <input type="time" className="form-input" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Amount (₹)</label>
              <input type="number" className="form-input" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-input" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option>Completed</option><option>Scheduled</option><option>Cancelled</option>
              </select>
            </div>
            <div className="form-group full">
              <label className="form-label">Notes</label>
              <textarea className="form-input" value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Optional notes..." />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <button className="btn btn-primary" onClick={save}><Icon name="check" size={16} />Save Entry</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Client Entries</h1><p className="page-subtitle">{data.clientEntries.length} total entries</p></div>
        <div className="search-bar"><Icon name="search" size={16} /><input placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} /></div>
      </div>
      <div className="card">
        <div className="card-body">
          <table className="table">
            <thead><tr><th>Client</th><th>Therapy</th><th>Therapist</th><th>Date</th><th>Time</th><th>Amount</th><th>Type</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id}>
                  <td><strong>{e.clientName}</strong></td>
                  <td>{e.therapyName}</td>
                  <td>{e.therapist}</td>
                  <td>{e.date}</td>
                  <td>{e.time}</td>
                  <td>{e.type === "Package" ? <span className="badge badge-info">Package</span> : `₹${e.amount}`}</td>
                  <td><span className={`badge badge-${e.type === "Package" ? "gold" : "info"}`}>{e.type}</span></td>
                  <td><span className={`badge badge-${e.status === "Completed" ? "success" : e.status === "Scheduled" ? "warning" : "danger"}`}>{e.status}</span></td>
                  <td><button className="btn btn-sm btn-danger btn-icon" onClick={() => del(e.id)}><Icon name="trash" size={13} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// THERAPY
const TherapyPage = ({ data, setData, subPage }) => {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ name: "", duration: "", price: "", description: "" });

  const openAdd = () => { setEditItem(null); setForm({ name: "", duration: "", price: "", description: "" }); setShowModal(true); };
  const openEdit = (t) => { setEditItem(t); setForm({ ...t }); setShowModal(true); };
  const save = () => {
    if (!form.name) return;
    if (editItem) {
      setData(d => ({ ...d, therapies: d.therapies.map(t => t.id === editItem.id ? { ...t, ...form, price: Number(form.price), duration: Number(form.duration) } : t) }));
    } else {
      setData(d => ({ ...d, therapies: [...d.therapies, { ...form, id: Date.now(), price: Number(form.price), duration: Number(form.duration) }] }));
    }
    setShowModal(false);
  };
  const del = (id) => setData(d => ({ ...d, therapies: d.therapies.filter(t => t.id !== id) }));

  if (subPage === "add") return (
    <div>
      <div className="page-header"><div><h1 className="page-title">Add Therapy</h1></div></div>
      <div className="card" style={{ maxWidth: 560 }}>
        <div className="card-body" style={{ padding: 24 }}>
          <div className="form-grid">
            <div className="form-group full"><label className="form-label">Therapy Name</label><input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Duration (mins)</label><input type="number" className="form-input" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Price (₹)</label><input type="number" className="form-input" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} /></div>
            <div className="form-group full"><label className="form-label">Description</label><textarea className="form-input" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></div>
          </div>
          <button className="btn btn-primary" onClick={save}><Icon name="check" size={16} />Save Therapy</button>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Therapies</h1><p className="page-subtitle">{data.therapies.length} available therapies</p></div>
        <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={16} />Add Therapy</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 16 }}>
        {data.therapies.map(t => (
          <div className="card" key={t.id} style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className="finance-icon" style={{ background: "var(--gold-pale)", color: "var(--gold)" }}><Icon name="therapy" size={20} /></div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{t.duration} minutes</div>
                </div>
              </div>
              <div style={{ fontFamily: "Playfair Display, serif", fontSize: 22, fontWeight: 700, color: "var(--gold)" }}>₹{t.price}</div>
            </div>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 14 }}>{t.description}</p>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-sm btn-secondary" onClick={() => openEdit(t)}><Icon name="edit" size={13} />Edit</button>
              <button className="btn btn-sm btn-danger" onClick={() => del(t.id)}><Icon name="trash" size={13} />Delete</button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <Modal title={editItem ? "Edit Therapy" : "Add Therapy"} onClose={() => setShowModal(false)}
          footer={<><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={save}>Save</button></>}>
          <div className="form-grid">
            <div className="form-group full"><label className="form-label">Therapy Name</label><input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Duration (mins)</label><input type="number" className="form-input" value={form.duration} onChange={e => setForm(f => ({ ...f, duration: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Price (₹)</label><input type="number" className="form-input" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} /></div>
            <div className="form-group full"><label className="form-label">Description</label><textarea className="form-input" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// PACKAGE MANAGEMENT
const PackageManagement = ({ data, setData }) => {
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ name: "", sessions: "", price: "", validity: "", description: "" });

  const openAdd = () => { setEditItem(null); setForm({ name: "", sessions: "", price: "", validity: "", description: "" }); setShowModal(true); };
  const openEdit = (p) => { setEditItem(p); setForm({ ...p }); setShowModal(true); };
  const save = () => {
    if (!form.name) return;
    if (editItem) {
      setData(d => ({ ...d, packages: d.packages.map(p => p.id === editItem.id ? { ...p, ...form, sessions: Number(form.sessions), price: Number(form.price), validity: Number(form.validity) } : p) }));
    } else {
      setData(d => ({ ...d, packages: [...d.packages, { ...form, id: Date.now(), sessions: Number(form.sessions), price: Number(form.price), validity: Number(form.validity) }] }));
    }
    setShowModal(false);
  };
  const del = (id) => setData(d => ({ ...d, packages: d.packages.filter(p => p.id !== id) }));

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Package Management</h1><p className="page-subtitle">{data.packages.length} packages available</p></div>
        <button className="btn btn-primary" onClick={openAdd}><Icon name="plus" size={16} />Add Package</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {data.packages.map(p => (
          <div className="card" key={p.id} style={{ padding: 22 }}>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "var(--gold)", fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>Package</div>
              <div style={{ fontFamily: "Playfair Display, serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{p.description}</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
              {[["Sessions", p.sessions], ["Validity", `${p.validity} days`], ["Price", `₹${p.price}`], ["Per Session", `₹${Math.round(p.price/p.sessions)}`]].map(([l,v]) => (
                <div key={l} style={{ background: "var(--surface2)", padding: "10px 14px", borderRadius: 10 }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>{l}</div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-sm btn-secondary" onClick={() => openEdit(p)}><Icon name="edit" size={13} />Edit</button>
              <button className="btn btn-sm btn-danger" onClick={() => del(p.id)}><Icon name="trash" size={13} />Delete</button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <Modal title={editItem ? "Edit Package" : "Add Package"} onClose={() => setShowModal(false)}
          footer={<><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={save}>Save Package</button></>}>
          <div className="form-grid">
            <div className="form-group full"><label className="form-label">Package Name</label><input className="form-input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Sessions</label><input type="number" className="form-input" value={form.sessions} onChange={e => setForm(f => ({ ...f, sessions: e.target.value }))} /></div>
            <div className="form-group"><label className="form-label">Price (₹)</label><input type="number" className="form-input" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} /></div>
            <div className="form-group full"><label className="form-label">Validity (days)</label><input type="number" className="form-input" value={form.validity} onChange={e => setForm(f => ({ ...f, validity: e.target.value }))} /></div>
            <div className="form-group full"><label className="form-label">Description</label><textarea className="form-input" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} /></div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// CLIENT TRACKER
const ClientTracker = ({ data }) => (
  <div>
    <div className="page-header">
      <div><h1 className="page-title">Client Tracker</h1><p className="page-subtitle">Monitor package session usage</p></div>
    </div>
    <div className="card">
      <div className="card-body">
        <table className="table">
          <thead><tr><th>Client</th><th>Package</th><th>Sessions Used</th><th>Progress</th><th>Start Date</th><th>Expiry</th><th>Status</th></tr></thead>
          <tbody>
            {data.clientTracker.map(t => {
              const pct = Math.round((t.usedSessions / t.totalSessions) * 100);
              const remaining = t.totalSessions - t.usedSessions;
              const expiry = new Date(t.expiryDate);
              const expired = expiry < new Date();
              return (
                <tr key={t.id}>
                  <td><strong>{t.clientName}</strong></td>
                  <td>{t.packageName}</td>
                  <td>{t.usedSessions} / {t.totalSessions}</td>
                  <td style={{ minWidth: 160 }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <div className="progress-bar">
                        <div className={`progress-fill ${pct > 80 ? "danger" : pct > 50 ? "" : "success"}`} style={{ width: `${pct}%` }} />
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{remaining} sessions left ({pct}% used)</div>
                    </div>
                  </td>
                  <td>{t.startDate}</td>
                  <td>{t.expiryDate}</td>
                  <td>
                    <span className={`badge badge-${expired ? "danger" : remaining <= 2 ? "warning" : "success"}`}>
                      {expired ? "Expired" : remaining <= 2 ? "Almost Done" : "Active"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

// PAYMENT DETAILS
const PaymentDetails = ({ data, setData }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const filtered = data.payments.filter(p =>
    (filter === "All" || p.status === filter) &&
    p.clientName.toLowerCase().includes(search.toLowerCase())
  );
  const totalPaid = data.payments.filter(p => p.status === "Paid").reduce((s, p) => s + p.amount, 0);
  const totalPending = data.payments.filter(p => p.status === "Pending").reduce((s, p) => s + p.amount, 0);

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Payment Details</h1><p className="page-subtitle">Track all transactions</p></div>
        <div className="search-bar"><Icon name="search" size={16} /><input placeholder="Search client..." value={search} onChange={e => setSearch(e.target.value)} /></div>
      </div>

      <div className="stat-grid" style={{ gridTemplateColumns: "repeat(3,1fr)", marginBottom: 20 }}>
        <div className="stat-card gold"><div className="stat-label">Total Transactions</div><div className="stat-value">{data.payments.length}</div></div>
        <div className="stat-card success"><div className="stat-label">Total Collected</div><div className="stat-value">₹{totalPaid.toLocaleString()}</div></div>
        <div className="stat-card dark"><div className="stat-label">Pending</div><div className="stat-value">₹{totalPending.toLocaleString()}</div></div>
      </div>

      <div className="pill-row">
        {["All","Paid","Pending"].map(f => <button key={f} className={`pill${filter===f?" active":""}`} onClick={() => setFilter(f)}>{f}</button>)}
      </div>

      <div className="card">
        <div className="card-body">
          <table className="table">
            <thead><tr><th>Client</th><th>Date</th><th>Type</th><th>Mode</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td><strong>{p.clientName}</strong></td>
                  <td>{p.date}</td>
                  <td>{p.type}</td>
                  <td><span className="badge badge-gray">{p.mode}</span></td>
                  <td style={{ fontWeight: 600 }}>₹{p.amount.toLocaleString()}</td>
                  <td><span className={`badge badge-${p.status === "Paid" ? "success" : "warning"}`}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// REPORTS
const Reports = ({ data, subPage }) => {
  const today = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedMonth, setSelectedMonth] = useState(today.slice(0, 7));

  const dailyEntries = data.clientEntries.filter(e => e.date === selectedDate);
  const dailyRevenue = dailyEntries.filter(e => e.status === "Completed").reduce((s, e) => s + e.amount, 0);
  const dailyExpenses = data.expenses.filter(e => e.date === selectedDate).reduce((s, e) => s + e.amount, 0);

  const monthEntries = data.clientEntries.filter(e => e.date.startsWith(selectedMonth));
  const monthRevenue = monthEntries.filter(e => e.status === "Completed").reduce((s, e) => s + e.amount, 0);
  const monthExpenses = data.expenses.filter(e => e.date.startsWith(selectedMonth)).reduce((s, e) => s + e.amount, 0);

  if (subPage === "monthly") return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Monthly Report</h1></div>
        <div className="date-filter"><label style={{ fontSize: 13, color: "var(--text-muted)" }}>Month</label><input type="month" value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 20 }}>
        {[["Revenue", `₹${monthRevenue.toLocaleString()}`, "success"], ["Expenses", `₹${monthExpenses.toLocaleString()}`, "dark"], ["Profit", `₹${(monthRevenue - monthExpenses).toLocaleString()}`, "gold"], ["Sessions", monthEntries.length, "light"]].map(([l,v,c]) => (
          <div className={`stat-card ${c}`} key={l}><div className="stat-label">{l}</div><div className="stat-value">{v}</div></div>
        ))}
      </div>
      <div className="card">
        <div className="card-header"><span className="card-title">Sessions — {selectedMonth}</span></div>
        <div className="card-body">
          <table className="table">
            <thead><tr><th>Date</th><th>Client</th><th>Therapy</th><th>Therapist</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              {monthEntries.map(e => (
                <tr key={e.id}>
                  <td>{e.date}</td><td>{e.clientName}</td><td>{e.therapyName}</td><td>{e.therapist}</td>
                  <td>{e.type === "Package" ? <span className="badge badge-info">Package</span> : `₹${e.amount}`}</td>
                  <td><span className={`badge badge-${e.status === "Completed" ? "success" : "warning"}`}>{e.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Daily Report</h1></div>
        <div className="date-filter"><label style={{ fontSize: 13, color: "var(--text-muted)" }}>Date</label><input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 20 }}>
        {[["Revenue", `₹${dailyRevenue.toLocaleString()}`, "gold"], ["Expenses", `₹${dailyExpenses.toLocaleString()}`, "dark"], ["Net", `₹${(dailyRevenue - dailyExpenses).toLocaleString()}`, dailyRevenue - dailyExpenses >= 0 ? "success" : "light"], ["Sessions", dailyEntries.length, "light"]].map(([l,v,c]) => (
          <div className={`stat-card ${c}`} key={l}><div className="stat-label">{l}</div><div className="stat-value">{v}</div></div>
        ))}
      </div>
      <div className="card">
        <div className="card-header"><span className="card-title">Sessions — {selectedDate}</span></div>
        <div className="card-body">
          <table className="table">
            <thead><tr><th>Client</th><th>Therapy</th><th>Therapist</th><th>Time</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              {dailyEntries.length === 0 ? (
                <tr><td colSpan={6}><div className="empty-state"><p>No sessions on this date</p></div></td></tr>
              ) : dailyEntries.map(e => (
                <tr key={e.id}>
                  <td>{e.clientName}</td><td>{e.therapyName}</td><td>{e.therapist}</td><td>{e.time}</td>
                  <td>{e.type === "Package" ? <span className="badge badge-info">Package</span> : `₹${e.amount}`}</td>
                  <td><span className={`badge badge-${e.status === "Completed" ? "success" : "warning"}`}>{e.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// INCOME & EXPENSE PAGE
const IncomeExpense = ({ data, setData }) => {
  const [tab, setTab] = useState("overview");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("income");
  const [incomeForm, setIncomeForm] = useState({ date: new Date().toISOString().split("T")[0], source: "", description: "", amount: "", mode: "Cash" });
  const [expenseForm, setExpenseForm] = useState({ date: new Date().toISOString().split("T")[0], category: "", description: "", amount: "", type: "Variable" });
  const [expenseFilter, setExpenseFilter] = useState("All");

  const dayIncomes = data.incomes.filter(i => i.date === selectedDate);
  const dayExpenses = data.expenses.filter(e => e.date === selectedDate);
  const dayIncome = dayIncomes.reduce((s, i) => s + i.amount, 0);
  const dayExpense = dayExpenses.reduce((s, e) => s + e.amount, 0);
  const dayFixed = dayExpenses.filter(e => e.type === "Fixed").reduce((s, e) => s + e.amount, 0);
  const dayVariable = dayExpenses.filter(e => e.type === "Variable").reduce((s, e) => s + e.amount, 0);
  const dayNet = dayIncome - dayExpense;

  const totalIncome = data.incomes.reduce((s, i) => s + i.amount, 0);
  const totalExpense = data.expenses.reduce((s, e) => s + e.amount, 0);
  const totalFixed = data.expenses.filter(e => e.type === "Fixed").reduce((s, e) => s + e.amount, 0);
  const totalVariable = data.expenses.filter(e => e.type === "Variable").reduce((s, e) => s + e.amount, 0);

  const saveIncome = () => {
    if (!incomeForm.source || !incomeForm.amount) return;
    setData(d => ({ ...d, incomes: [...d.incomes, { ...incomeForm, id: Date.now(), amount: Number(incomeForm.amount) }] }));
    setShowModal(false);
  };

  const saveExpense = () => {
    if (!expenseForm.category || !expenseForm.amount) return;
    setData(d => ({ ...d, expenses: [...d.expenses, { ...expenseForm, id: Date.now(), amount: Number(expenseForm.amount) }] }));
    setShowModal(false);
  };

  const delIncome = (id) => setData(d => ({ ...d, incomes: d.incomes.filter(i => i.id !== id) }));
  const delExpense = (id) => setData(d => ({ ...d, expenses: d.expenses.filter(e => e.id !== id) }));

  const filteredExpenses = expenseFilter === "All" ? data.expenses : data.expenses.filter(e => e.type === expenseFilter);

  const openModal = (type) => {
    setModalType(type);
    const today = new Date().toISOString().split("T")[0];
    if (type === "income") setIncomeForm({ date: selectedDate, source: "", description: "", amount: "", mode: "Cash" });
    else setExpenseForm({ date: selectedDate, category: "", description: "", amount: "", type: "Variable" });
    setShowModal(true);
  };

  // Group dates for summary view
  const allDates = [...new Set([...data.incomes.map(i => i.date), ...data.expenses.map(e => e.date)])].sort((a,b) => b.localeCompare(a));

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Income & Expenses</h1><p className="page-subtitle">Daily financial tracking</p></div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-secondary" onClick={() => openModal("expense")}><Icon name="trending_down" size={16} />Add Expense</button>
          <button className="btn btn-primary" onClick={() => openModal("income")}><Icon name="trending_up" size={16} />Add Income</button>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="finance-overview">
        <div className="finance-card">
          <div className="finance-card-top">
            <div className="finance-icon income-icon"><Icon name="trending_up" size={20} /></div>
            <span className="badge badge-success">All Time</span>
          </div>
          <div className="finance-amount income">₹{totalIncome.toLocaleString()}</div>
          <div className="finance-label">Total Income</div>
        </div>
        <div className="finance-card">
          <div className="finance-card-top">
            <div className="finance-icon expense-icon"><Icon name="trending_down" size={20} /></div>
            <span className="badge badge-danger">All Time</span>
          </div>
          <div className="finance-amount expense">₹{totalExpense.toLocaleString()}</div>
          <div className="finance-label">Total Expenses</div>
        </div>
        <div className="finance-card">
          <div className="finance-card-top">
            <div className="finance-icon fixed-icon"><Icon name="package" size={20} /></div>
            <span className="badge badge-fixed">Fixed</span>
          </div>
          <div className="finance-amount" style={{ color: "#7C3AED" }}>₹{totalFixed.toLocaleString()}</div>
          <div className="finance-label">Fixed Expenses</div>
        </div>
        <div className="finance-card">
          <div className="finance-card-top">
            <div className="finance-icon variable-icon"><Icon name="expense" size={20} /></div>
            <span className="badge badge-variable">Variable</span>
          </div>
          <div className="finance-amount" style={{ color: "#B45309" }}>₹{totalVariable.toLocaleString()}</div>
          <div className="finance-label">Variable Expenses</div>
        </div>
      </div>

      {/* Net profit card */}
      <div style={{ marginBottom: 20 }}>
        <div className="card" style={{ padding: "18px 24px", borderLeft: `4px solid ${totalIncome - totalExpense >= 0 ? "var(--success)" : "var(--danger)"}` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 4 }}>Overall Net Profit / Loss</div>
              <div style={{ fontFamily: "Playfair Display, serif", fontSize: 32, fontWeight: 700, color: totalIncome - totalExpense >= 0 ? "var(--success)" : "var(--danger)" }}>
                {totalIncome - totalExpense >= 0 ? "+" : ""}₹{(totalIncome - totalExpense).toLocaleString()}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Profit Margin</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "var(--gold)" }}>
                {totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div className="tabs">
          {["overview","daily","incomes","expenses"].map(t => (
            <button key={t} className={`tab${tab===t?" active":""}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        {(tab === "daily") && (
          <div className="date-filter">
            <label style={{ fontSize: 13, color: "var(--text-muted)" }}>Date</label>
            <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
          </div>
        )}
      </div>

      {/* OVERVIEW TAB */}
      {tab === "overview" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {allDates.map(date => {
            const dInc = data.incomes.filter(i => i.date === date).reduce((s, i) => s + i.amount, 0);
            const dExp = data.expenses.filter(e => e.date === date).reduce((s, e) => s + e.amount, 0);
            const dFixed = data.expenses.filter(e => e.date === date && e.type === "Fixed").reduce((s, e) => s + e.amount, 0);
            const dVar = data.expenses.filter(e => e.date === date && e.type === "Variable").reduce((s, e) => s + e.amount, 0);
            const net = dInc - dExp;
            return (
              <div className="card" key={date} style={{ padding: "16px 22px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="finance-icon" style={{ background: "var(--gold-pale)", color: "var(--gold)", width: 36, height: 36 }}><Icon name="calendar" size={16} /></div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{new Date(date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>Income</div>
                      <div style={{ fontWeight: 700, color: "var(--success)", fontSize: 16 }}>+₹{dInc.toLocaleString()}</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>Fixed</div>
                      <div style={{ fontWeight: 700, color: "#7C3AED", fontSize: 16 }}>-₹{dFixed.toLocaleString()}</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>Variable</div>
                      <div style={{ fontWeight: 700, color: "#B45309", fontSize: 16 }}>-₹{dVar.toLocaleString()}</div>
                    </div>
                    <div style={{ textAlign: "center", minWidth: 80 }}>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>Net</div>
                      <div style={{ fontWeight: 700, color: net >= 0 ? "var(--success)" : "var(--danger)", fontSize: 16 }}>{net >= 0 ? "+" : ""}₹{net.toLocaleString()}</div>
                    </div>
                    <button className="btn btn-sm btn-secondary" onClick={() => { setSelectedDate(date); setTab("daily"); }}>View Details</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* DAILY TAB */}
      {tab === "daily" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
            {[["Income", `₹${dayIncome.toLocaleString()}`, "var(--success)"], ["Total Expense", `₹${dayExpense.toLocaleString()}`, "var(--danger)"], ["Fixed", `₹${dayFixed.toLocaleString()}`, "#7C3AED"], ["Variable", `₹${dayVariable.toLocaleString()}`, "#B45309"]].map(([l,v,c]) => (
              <div key={l} className="card" style={{ padding: "16px 20px" }}>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 6 }}>{l}</div>
                <div style={{ fontFamily: "Playfair Display, serif", fontSize: 22, fontWeight: 700, color: c }}>{v}</div>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: "16px 22px", marginBottom: 16, borderLeft: `4px solid ${dayNet >= 0 ? "var(--success)" : "var(--danger)"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 600 }}>Net for {selectedDate}</span>
              <span style={{ fontFamily: "Playfair Display, serif", fontSize: 24, fontWeight: 700, color: dayNet >= 0 ? "var(--success)" : "var(--danger)" }}>
                {dayNet >= 0 ? "+" : ""}₹{dayNet.toLocaleString()}
              </span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div className="card">
              <div className="card-header">
                <span className="card-title" style={{ color: "var(--success)" }}>📈 Income</span>
              </div>
              <div className="card-body">
                <table className="table">
                  <thead><tr><th>Source</th><th>Description</th><th>Mode</th><th>Amount</th><th></th></tr></thead>
                  <tbody>
                    {dayIncomes.length === 0 ? (
                      <tr><td colSpan={5}><div className="empty-state"><p>No income recorded</p></div></td></tr>
                    ) : dayIncomes.map(i => (
                      <tr key={i.id}>
                        <td><strong>{i.source}</strong></td>
                        <td style={{ color: "var(--text-secondary)", fontSize: 13 }}>{i.description}</td>
                        <td><span className="badge badge-gray">{i.mode}</span></td>
                        <td style={{ color: "var(--success)", fontWeight: 600 }}>+₹{i.amount.toLocaleString()}</td>
                        <td><button className="btn btn-sm btn-danger btn-icon" onClick={() => delIncome(i.id)}><Icon name="trash" size={12} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card">
              <div className="card-header">
                <span className="card-title" style={{ color: "var(--danger)" }}>📉 Expenses</span>
              </div>
              <div className="card-body">
                <table className="table">
                  <thead><tr><th>Category</th><th>Description</th><th>Type</th><th>Amount</th><th></th></tr></thead>
                  <tbody>
                    {dayExpenses.length === 0 ? (
                      <tr><td colSpan={5}><div className="empty-state"><p>No expenses recorded</p></div></td></tr>
                    ) : dayExpenses.map(e => (
                      <tr key={e.id}>
                        <td><strong>{e.category}</strong></td>
                        <td style={{ color: "var(--text-secondary)", fontSize: 13 }}>{e.description}</td>
                        <td><span className={`badge badge-${e.type === "Fixed" ? "fixed" : "variable"}`}>{e.type}</span></td>
                        <td style={{ color: "var(--danger)", fontWeight: 600 }}>-₹{e.amount.toLocaleString()}</td>
                        <td><button className="btn btn-sm btn-danger btn-icon" onClick={() => delExpense(e.id)}><Icon name="trash" size={12} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* INCOMES TAB */}
      {tab === "incomes" && (
        <div className="card">
          <div className="card-header"><span className="card-title">All Income Records</span></div>
          <div className="card-body">
            <table className="table">
              <thead><tr><th>Date</th><th>Source</th><th>Description</th><th>Payment Mode</th><th>Amount</th><th></th></tr></thead>
              <tbody>
                {[...data.incomes].sort((a,b) => b.date.localeCompare(a.date)).map(i => (
                  <tr key={i.id}>
                    <td>{i.date}</td>
                    <td><strong>{i.source}</strong></td>
                    <td style={{ color: "var(--text-secondary)" }}>{i.description}</td>
                    <td><span className="badge badge-gray">{i.mode}</span></td>
                    <td style={{ color: "var(--success)", fontWeight: 600 }}>+₹{i.amount.toLocaleString()}</td>
                    <td><button className="btn btn-sm btn-danger btn-icon" onClick={() => delIncome(i.id)}><Icon name="trash" size={12} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* EXPENSES TAB */}
      {tab === "expenses" && (
        <div>
          <div className="pill-row">
            {["All","Fixed","Variable"].map(f => <button key={f} className={`pill${expenseFilter===f?" active":""}`} onClick={() => setExpenseFilter(f)}>{f}</button>)}
          </div>
          <div className="card">
            <div className="card-header">
              <span className="card-title">All Expenses</span>
              <div style={{ display: "flex", gap: 8 }}>
                <span className="badge badge-fixed">Fixed: ₹{totalFixed.toLocaleString()}</span>
                <span className="badge badge-variable">Variable: ₹{totalVariable.toLocaleString()}</span>
              </div>
            </div>
            <div className="card-body">
              <table className="table">
                <thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Type</th><th>Amount</th><th></th></tr></thead>
                <tbody>
                  {[...filteredExpenses].sort((a,b) => b.date.localeCompare(a.date)).map(e => (
                    <tr key={e.id}>
                      <td>{e.date}</td>
                      <td><strong>{e.category}</strong></td>
                      <td style={{ color: "var(--text-secondary)" }}>{e.description}</td>
                      <td><span className={`badge badge-${e.type === "Fixed" ? "fixed" : "variable"}`}>{e.type}</span></td>
                      <td style={{ color: "var(--danger)", fontWeight: 600 }}>-₹{e.amount.toLocaleString()}</td>
                      <td><button className="btn btn-sm btn-danger btn-icon" onClick={() => delExpense(e.id)}><Icon name="trash" size={12} /></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODALS */}
      {showModal && modalType === "income" && (
        <Modal title="Add Income Entry" onClose={() => setShowModal(false)}
          footer={<><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={saveIncome}><Icon name="check" size={16} />Save Income</button></>}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Date</label>
              <input type="date" className="form-input" value={incomeForm.date} onChange={e => setIncomeForm(f => ({ ...f, date: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Source</label>
              <select className="form-input" value={incomeForm.source} onChange={e => setIncomeForm(f => ({ ...f, source: e.target.value }))}>
                <option value="">Select source...</option>
                <option>Regular Sessions</option><option>Package Sale</option><option>Walk-in</option><option>Other</option>
              </select>
            </div>
            <div className="form-group full">
              <label className="form-label">Description</label>
              <input className="form-input" value={incomeForm.description} onChange={e => setIncomeForm(f => ({ ...f, description: e.target.value }))} placeholder="Brief description..." />
            </div>
            <div className="form-group">
              <label className="form-label">Amount (₹)</label>
              <input type="number" className="form-input" value={incomeForm.amount} onChange={e => setIncomeForm(f => ({ ...f, amount: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Payment Mode</label>
              <select className="form-input" value={incomeForm.mode} onChange={e => setIncomeForm(f => ({ ...f, mode: e.target.value }))}>
                <option>Cash</option><option>UPI</option><option>Card</option><option>Mixed</option><option>Bank Transfer</option>
              </select>
            </div>
          </div>
        </Modal>
      )}
      {showModal && modalType === "expense" && (
        <Modal title="Add Expense Entry" onClose={() => setShowModal(false)}
          footer={<><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={saveExpense}><Icon name="check" size={16} />Save Expense</button></>}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Date</label>
              <input type="date" className="form-input" value={expenseForm.date} onChange={e => setExpenseForm(f => ({ ...f, date: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Expense Type</label>
              <select className="form-input" value={expenseForm.type} onChange={e => setExpenseForm(f => ({ ...f, type: e.target.value }))}>
                <option>Fixed</option><option>Variable</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-input" value={expenseForm.category} onChange={e => setExpenseForm(f => ({ ...f, category: e.target.value }))}>
                <option value="">Select...</option>
                {expenseForm.type === "Fixed"
                  ? ["Rent", "Salaries", "Electricity", "Internet", "Insurance"].map(c => <option key={c}>{c}</option>)
                  : ["Supplies", "Marketing", "Maintenance", "Transport", "Miscellaneous", "Food", "Printing"].map(c => <option key={c}>{c}</option>)
                }
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Amount (₹)</label>
              <input type="number" className="form-input" value={expenseForm.amount} onChange={e => setExpenseForm(f => ({ ...f, amount: e.target.value }))} />
            </div>
            <div className="form-group full">
              <label className="form-label">Description</label>
              <input className="form-input" value={expenseForm.description} onChange={e => setExpenseForm(f => ({ ...f, description: e.target.value }))} placeholder="Brief description..." />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [data, setData] = useState(initialData);
  const [activePage, setActivePage] = useState("dashboard");
  const [activeSubPage, setActiveSubPage] = useState("");
  const [openMenus, setOpenMenus] = useState({ entry: true, therapy: false, reports: false });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const navigate = (page, sub = "") => { setActivePage(page); setActiveSubPage(sub); };
  const toggleMenu = (key) => setOpenMenus(m => ({ ...m, [key]: !m[key] }));

  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: "dashboard" },
    { key: "clients", label: "Client Management", icon: "clients" },
    { key: "staff", label: "Staff Management", icon: "staff" },
    {
      key: "entry", label: "Client Entry", icon: "entry", children: [
        { key: "entry-add", label: "Add Client Entry", sub: "add" },
        { key: "entry-view", label: "View Client Entry", sub: "view" },
      ]
    },
    {
      key: "therapy", label: "Therapy", icon: "therapy", children: [
        { key: "therapy-add", label: "Add Therapy", sub: "add" },
        { key: "therapy-view", label: "View Therapy", sub: "view" },
      ]
    },
    { key: "packages", label: "Package Management", icon: "package" },
    { key: "tracker", label: "Client Tracker", icon: "tracker" },
    { key: "payments", label: "Payment Details", icon: "payment" },
    { key: "finance", label: "Income & Expenses", icon: "finance" },
    {
      key: "reports", label: "Reports", icon: "reports", children: [
        { key: "reports-daily", label: "Daily Report", sub: "daily" },
        { key: "reports-monthly", label: "Monthly Report", sub: "monthly" },
      ]
    },
  ];

  const today = new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <DashboardPage data={data} />;
      case "clients": return <ClientManagement data={data} setData={setData} />;
      case "staff": return <StaffManagement data={data} setData={setData} />;
      case "entry": return <ClientEntry data={data} setData={setData} subPage={activeSubPage} />;
      case "therapy": return <TherapyPage data={data} setData={setData} subPage={activeSubPage} />;
      case "packages": return <PackageManagement data={data} setData={setData} />;
      case "tracker": return <ClientTracker data={data} />;
      case "payments": return <PaymentDetails data={data} setData={setData} />;
      case "finance": return <IncomeExpense data={data} setData={setData} />;
      case "reports": return <Reports data={data} subPage={activeSubPage || "daily"} />;
      default: return <DashboardPage data={data} />;
    }
  };

  const pageTitle = () => {
    const map = { dashboard: "Dashboard", clients: "Client Management", staff: "Staff Management", entry: "Client Entry", therapy: "Therapy", packages: "Package Management", tracker: "Client Tracker", payments: "Payment Details", finance: "Income & Expenses", reports: "Reports" };
    return map[activePage] || "Dashboard";
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* SIDEBAR */}
        <div className={`sidebar${sidebarCollapsed ? " collapsed" : ""}`}>
          <div className="sidebar-logo">
            <div className="logo-icon">🦶</div>
            {!sidebarCollapsed && <div className="logo-text"><div className="logo-name">kyochi</div><div className="logo-sub">Foot Reflexology</div></div>}
          </div>
          <nav className="sidebar-nav">
            {navItems.map(item => item.children ? (
              <div key={item.key}>
                <div className={`nav-item${activePage === item.key ? " active" : ""}`} onClick={() => { toggleMenu(item.key); navigate(item.key); }}>
                  <span className="nav-icon"><Icon name={item.icon} size={18} /></span>
                  {!sidebarCollapsed && <><span className="nav-label">{item.label}</span><span className={`nav-chevron${openMenus[item.key] ? " open" : ""}`}><Icon name="chevron" size={14} /></span></>}
                </div>
                {!sidebarCollapsed && openMenus[item.key] && (
                  <div className="sub-nav">
                    {item.children.map(child => (
                      <div key={child.key} className={`sub-nav-item${activePage === item.key && activeSubPage === child.sub ? " active" : ""}`} onClick={() => navigate(item.key, child.sub)}>
                        {child.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div key={item.key} className={`nav-item${activePage === item.key ? " active" : ""}`} onClick={() => navigate(item.key)}>
                <span className="nav-icon"><Icon name={item.icon} size={18} /></span>
                {!sidebarCollapsed && <span className="nav-label">{item.label}</span>}
              </div>
            ))}
          </nav>
        </div>

        {/* MAIN CONTENT */}
        <div className="main">
          <div className="topbar">
            <div className="topbar-left">
              <button className="icon-btn" onClick={() => setSidebarCollapsed(c => !c)}><Icon name="menu" size={18} /></button>
              <span className="topbar-title">{pageTitle()}</span>
            </div>
            <div className="topbar-right">
              <div className="topbar-date"><Icon name="calendar" size={13} /> {today}</div>
              <div className="avatar">K</div>
            </div>
          </div>
          <div className="content">{renderPage()}</div>
        </div>
      </div>
    </>
  );
}
