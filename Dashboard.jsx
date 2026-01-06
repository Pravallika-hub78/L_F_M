import React from "react";
import {
  Calendar,
  Briefcase,
  Scale,
  FileText,
  Users,
  TrendingUp,
  AlertCircle,
  Clock,
  FolderLock,
  Brain,
  DollarSign,
  Shield,
  CheckCircle,
  CheckSquare,
  Plus,
  Bell,
  User,
  Filter,
} from "lucide-react";
import "../styles/Dashboard.css";
import { useNavigate } from "react-router-dom";


export default function Dashboard() {
  const todaysHearings = [
    { time: "10:00 AM", case: "WP/12345/2024 - M/s ABC Corp vs State", court: "High Court", lawyer: "Adv. Sharma" },
    { time: "11:30 AM", case: "CRL/8765/2023 - State vs John Doe", court: "Sessions Court", lawyer: "Adv. Kumar" },
    { time: "02:00 PM", case: "CA/4567/2024 - Tech Solutions Ltd", court: "NCLT", lawyer: "Adv. Patel" }
  ];

  const todaysTasks = [
    { title: "Draft reply affidavit", case: "WP/12345/2024", priority: "high", dueTime: "3:00 PM" },
    { title: "Review evidence documents", case: "CRL/8765/2023", priority: "medium", dueTime: "5:00 PM" },
    { title: "Client consultation prep", case: "CA/4567/2024", priority: "high", dueTime: "4:00 PM" }
  ];

  const metrics = [
    { label: "Active Cases", value: "47", icon: Briefcase },
    { label: "Pending Drafts", value: "12", icon: FileText },
    { label: "Awaiting Payment", value: "₹8.2L", icon: DollarSign },
    { label: "Overdue Bills", value: "₹2.1L", icon: AlertCircle }
  ];

  const quickActions = [
    { label: "New Case", icon: Plus },
    { label: "Add Hearing", icon: Calendar },
    { label: "Upload Document", icon: FileText },
    { label: "Create Task", icon: CheckCircle },
    { label: "Add Client", icon: Users},
    { label: "AI", icon: Brain}
  ];
  const navigate = useNavigate();
  return (
    <div className="dashboard">
      {/* Topbar */}
      <header className="topbar">
        <div className="brand">
          <Scale />
          <div>
            <h1>LawFirm CMS</h1>
            <span>Case Management + AI</span>
          </div>
        </div>

        <div className="top-actions">
          <Bell />
          <div className="user">
            <User />
            <span>Adv. Sharma</span>
          </div>
        </div>
      </header>

      <div className="dashboard-body">
        {/* Sidebar */}
        <aside className="sidebar">
          <button className="active"><TrendingUp /> Dashboard</button>
          <button classname="active"><Briefcase /> Cases</button>
          <button><Calendar /> Hearings & Calendar</button>
          <button><CheckSquare/> Tasks</button>
          <button><FileText /> Documents</button>
          <button><FolderLock/> Evidence</button>
          <button><Users/> Clients</button>
          <button><Brain/> AI</button>
          <button><DollarSign /> Billing</button>
          <button><Shield/> Admin</button>
        </aside>

        {/* Main Content */}
        <main className="content">
          <h2>Good Morning, Adv. Sharma</h2>
          <p className="subtitle">You have {todaysHearings.length} hearings today</p>

          {/* Metrics */}
          <div className="metricscards">
            {metrics.map((m, i) => (
              <div key={i} className="metric-card">
                <m.icon />
                <div>
                  <h3>{m.value}</h3>
                  <span>{m.label}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Today's Hearings */}
          <section className="card">
            <div className="card-header">
              <h3><Calendar /> Today’s Hearings</h3>
            </div>

            {todaysHearings.map((h, i) => (
              <div key={i} className="hearing">
                <div className="time"><Clock /> {h.time}</div>
                <div className="details">
                  <strong>{h.case}</strong>
                  <span>{h.court} • {h.lawyer}</span>
                </div>
              </div>
            ))}
          </section>

          {/* Today's Tasks */}
          <section className="card">
            <div className="card-header">
              <h3><CheckSquare /> Today’s Tasks</h3>
            </div>

            {todaysTasks.map((task, i) => (
              <div key={i} className={`task ${task.priority}`}>
                <div className="task-title">{task.title}</div>
                <div className="task-details">
                  <span>{task.case}</span>
                  <span>Due: {task.dueTime}</span>
                  <span className={`priority ${task.priority}`}>{task.priority === 'high' ? 'High' : 'Medium'}</span>
                </div>
              </div>
            ))}
          </section>

          {/* Upcoming Hearings */}
          <section className="card">
            <div className="card-header space">
              <h3>Upcoming Hearings</h3>
              <button className="filter"><Filter /> Filter</button>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Case</th>
                  <th>Court</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Jan 08</td>
                  <td>10:30 AM</td>
                  <td>Kumar vs Mehta</td>
                  <td>District Court</td>
                </tr>
              </tbody>
            </table>
          </section>

          {/* Quick Actions */}
          <section className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="quick-actions-grid">
              {quickActions.map((action, i) => (
                <button key={i} className="quick-action-card">
                  <div className="quick-action-icon">
                    <action.icon />
                  </div>
                  <span>{action.label}</span>
                </button>
              ))}
            </div>
          </section>

        </main>
      </div>

      {/* Floating Button */}
      <button className="fab">
        <Plus />
      </button>
    </div>
  );
}