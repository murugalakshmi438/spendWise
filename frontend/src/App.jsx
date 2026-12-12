
import { useEffect, useState } from "react";
import {
  Wallet,
  Mail,
  Lock,
  User,
  ArrowRight,
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Receipt,
  ChartNoAxesCombined,
  LogOut,
  Menu,
  X
} from "lucide-react";

import API from "./services/api.js";

import Dashboard from "./pages/Dashboard.jsx";
import Income from "./pages/Income.jsx";
import Expense from "./pages/Expense.jsx";
import Transactions from "./pages/Transactions.jsx";
import Analytics from "./pages/Analytics.jsx";

import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);

  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("token"))
  );
  const [authChecking, setAuthChecking] = useState(
    Boolean(localStorage.getItem("token"))
  );
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  const [activePage, setActivePage] = useState("dashboard");
  const [dashboardKey, setDashboardKey] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      return undefined;
    }

    let active = true;

    const verifySession = async () => {
      try {
        const response = await API.get("/users/profile");
        if (!active) return;

        setUser(response.data.user);
        localStorage.setItem("user", JSON.stringify(response.data.user));
      } catch (error) {
        if (!active) return;

        if ([401, 404].includes(error.response?.status)) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setIsAuthenticated(false);
          setUser(null);
        } else {
          setMessage(
            error.response?.data?.message ||
              "Unable to verify your session. Check that the backend is running."
          );
        }
      } finally {
        if (active) {
          setAuthChecking(false);
          setAccountOpen(false);
        }
      }
    };

    verifySession();

    return () => {
      active = false;
    };
  }, []);

  const navigation = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "income", label: "Income", icon: TrendingUp },
    { id: "expense", label: "Expenses", icon: TrendingDown },
    { id: "transactions", label: "Transactions", icon: Receipt },
    { id: "analytics", label: "Analytics", icon: ChartNoAxesCombined }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (isLogin) {
        const response = await API.post("/auth/login", {
          email: formData.email.trim(),
          password: formData.password
        });

        localStorage.setItem("token", response.data.token);
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        setUser(response.data.user);
        setIsAuthenticated(true);
        setMessage("");
        setActivePage("dashboard");
        setFormData({
          username: "",
          email: "",
          password: ""
        });
      } else {
        await API.post("/auth/signup", {
          ...formData,
          username: formData.username.trim(),
          email: formData.email.trim()
        });

        setMessage("Account created! Please log in.");
        setIsLogin(true);

        setFormData({
          username: "",
          email: "",
          password: ""
        });
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          (error.request
            ? "Unable to reach SpendWise. Check that the backend is running and the API URL is configured."
            : "Something went wrong. Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setIsAuthenticated(false);
    setAuthChecking(false);
    setActivePage("dashboard");
    setIsLogin(true);
    setMessage("");
  };

  const handleTransactionSuccess = () => {
    setDashboardKey((previous) => previous + 1);
    setActivePage("dashboard");
  };

  const handleNavigation = (page) => {
    setActivePage(page);
    setMobileMenu(false);
  };

  const renderPage = () => {
    switch (activePage) {
      case "income":
        return (
          <Income onSuccess={handleTransactionSuccess} />
        );

      case "expense":
        return (
          <Expense onSuccess={handleTransactionSuccess} />
        );

      case "transactions":
        return <Transactions />;

      case "analytics":
        return <Analytics />;

      default:
        return <Dashboard key={dashboardKey} onLogout={handleLogout} />;
    }
  };

  if (authChecking) {
    return (
      <div className="auth-container">
        <div className="auth-right">
          <div className="auth-card">
            <p className="form-description">Checking your session...</p>
          </div>
        </div>
      </div>
    );
  }

  // Login and Signup
  if (!isAuthenticated) {
    return (
      <div className="auth-container">
        <div className="auth-left">
          <div className="brand">
            <div className="brand-icon">
              <Wallet size={25} />
            </div>
            <h2>SpendWise</h2>
          </div>

          <div className="welcome-content">
            <span className="eyebrow">
              SMART MONEY MANAGEMENT
            </span>

            <h1>
              Take control of
              <br />
              your <span>finances.</span>
            </h1>

            <p>
              Track your income, manage expenses, and make
              smarter financial decisions with SpendWise.
            </p>

            <div className="feature-item">
              <span>✓</span> Track income and expenses
            </div>

            <div className="feature-item">
              <span>✓</span> Understand your spending habits
            </div>

            <div className="feature-item">
              <span>✓</span> Manage your financial goals
            </div>
          </div>

          <p className="left-footer">
            Your money. Your control. Your future.
          </p>
        </div>

        <div className="auth-right">
          <div className="auth-card">
            <div className="mobile-brand">
              <Wallet size={25} />
              <span>SpendWise</span>
            </div>

            <span className="form-label">
              {isLogin ? "WELCOME BACK" : "GET STARTED"}
            </span>

            <h2>
              {isLogin
                ? "Sign in to your account"
                : "Create your account"}
            </h2>

            <p className="form-description">
              {isLogin
                ? "Enter your details to continue."
                : "Join SpendWise and take charge of your money."}
            </p>

            <form onSubmit={handleSubmit}>
              {!isLogin && (
                <div className="input-group">
                  <label>Full Name</label>

                  <div className="input-wrapper">
                    <User size={18} />

                    <input
                      type="text"
                      name="username"
                      placeholder="Enter your name"
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="input-group">
                <label>Email Address</label>

                <div className="input-wrapper">
                  <Mail size={18} />

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Password</label>

                <div className="input-wrapper">
                  <Lock size={18} />

                  <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {message && (
                <p className="status-message">{message}</p>
              )}

              <button
                type="submit"
                className="submit-button"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isLogin
                  ? "Sign In"
                  : "Create Account"}

                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="switch-auth">
              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setMessage("");
                }}
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main SpendWise application
  return (
    <div className="app-layout">
      <aside
        className={`sidebar ${
          mobileMenu ? "sidebar-open" : ""
        }`}
      >
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Wallet size={24} />
          </div>

          <h2>SpendWise</h2>

          <button
            type="button"
            className="close-menu"
            onClick={() => setMobileMenu(false)}
          >
            <X size={22} />
          </button>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.id}
                className={`nav-item ${
                  activePage === item.id ? "active" : ""
                }`}
                onClick={() => handleNavigation(item.id)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button
            type="button"
            className="nav-item logout-nav"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {mobileMenu && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <div className="main-area">
        <header className="topbar">
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMobileMenu(true)}
          >
            <Menu size={23} />
          </button>

          <div className="topbar-title">
            Personal Finance Manager
          </div>

          <div className="account-menu">
            <button
              type="button"
              className="topbar-user"
              aria-expanded={accountOpen}
              aria-haspopup="dialog"
              onClick={() => setAccountOpen((open) => !open)}
            >
              <Wallet size={19} />
              <span>{user?.username || "My Account"}</span>
            </button>

            {accountOpen && (
              <section
                className="account-panel"
                role="dialog"
                aria-label="My Account"
              >
                <h2>My Account</h2>
                <p className="account-name">
                  {user?.username || "Name unavailable"}
                </p>
                <p className="account-email">
                  {user?.email || "Email unavailable"}
                </p>
                <button
                  type="button"
                  className="account-logout"
                  onClick={handleLogout}
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </section>
            )}
          </div>
        </header>

        <main className="page-content">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;
