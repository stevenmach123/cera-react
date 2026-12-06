import { useState } from 'react';
import { useUser } from '../../context/UserContext';
import './UserSidebar.scss';

export default function UserSidebar() {
  const { session, isUserMenuOpen, closeUserMenu, logout } = useUser();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <div
        className={`user-sidebar-backdrop ${isUserMenuOpen ? 'active' : ''}`}
        onClick={() => {
          closeUserMenu();
          setSettingsOpen(false);
        }}
      />

      <div className={`user-sidebar ${isUserMenuOpen ? 'open' : ''}`}>
        <button className="close-btn" onClick={closeUserMenu}>
          <span className="close-icon">×</span>
        </button>

        <div className="user-sidebar-header">
          <span className="headsize">Chào {session?.name}</span>
        </div>

        <ul className="user-sidebar-menu">
          <li
            className={`menu-item ${settingsOpen ? 'active' : ''}`}
            onClick={() => setSettingsOpen(true)}
          >
            <i className="bi bi-gear" />
            <span>Setting</span>
          </li>
          <li className="menu-item" onClick={logout}>
            <i className="bi bi-box-arrow-right" />
            <span>Logout</span>
          </li>
        </ul>
      </div>

      {isUserMenuOpen && settingsOpen && session && (
        <div className="settings-backdrop" onClick={() => setSettingsOpen(false)}>
          <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
            <div className="settings-header">
              <h3>Settings</h3>
              <button className="settings-close" onClick={() => setSettingsOpen(false)}>
                Close ×
              </button>
            </div>
            <div className="settings-body">
              <div className="settings-field">
                <span className="field-label">Name</span>
                <span className="field-value">{session.name}</span>
              </div>
              <div className="settings-field">
                <span className="field-label">Username</span>
                <span className="field-value">{session.username}</span>
              </div>
              <div className="settings-field">
                <span className="field-label">Password</span>
                <span className="field-value">{session.password}</span>
              </div>
              <div className="settings-field">
                <span className="field-label">Email address</span>
                <span className="field-value">{session.email}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}