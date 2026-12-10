import {  useState, type SubmitEvent } from 'react';
import { useUser } from '../../context/UserContext';
import './AuthModal.scss';

type Tab = 'signin' | 'signup';

export default function AuthModal() {
  const { isAuthOpen, closeAuth, signIn, signUp } = useUser();
  const [tab, setTab] = useState<Tab>('signin');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  if (!isAuthOpen) return null;

  const reset = () => {
    setError('');
    setEmail('');
    setPassword('');
    setName('');
    setUsername('');
    setConfirmPassword('');
  };

  const switchTab = (next: Tab) => {
    reset();
    setTab(next);
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result =
      tab === 'signin'
        ? signIn(email, password)
        : signUp({ name, username, email, password, confirmPassword });
    if (!result.ok) setError(result.error || 'Something went wrong');
    else reset();
  };

  return (
    <div className="auth-backdrop" onClick={closeAuth}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="auth-close-btn" onClick={closeAuth}>
          ×
        </button>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${tab === 'signin' ? 'active' : ''}`}
            onClick={() => switchTab('signin')}
          >
            Đăng nhập
          </button>
          <button
            className={`auth-tab ${tab === 'signup' ? 'active' : ''}`}
            onClick={() => switchTab('signup')}
          >
            Đăng ký
          </button>
        </div>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          {tab === 'signup' && (
            <>
              <label>
                Họ và tên
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label>
                Tên đăng nhập
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </label>
            </>
          )}

          <label>
            Địa chỉ email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label>
            Mật khẩu
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {tab === 'signup' && (
            <label>
              Xác nhận mật khẩu
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </label>
          )}

          <button type="submit" className="auth-submit-btn">
            Xác nhận
          </button>

          <p className="auth-switch">
            {tab === 'signin' ? 'Bạn cần tạo tài khoản mới ?' : 'Bạn cần tạo tài khoản mới ?'}{' '}
            <button
              type="button"
              className="auth-link"
              onClick={() => switchTab(tab === 'signin' ? 'signup' : 'signin')}
            >
              {tab === 'signin' ? 'Đăng ký' : 'Đăng nhập'}
            </button>
          </p>

          {tab === 'signin' && (
            <p className="auth-switch">
              Quên mật khẩu ?{' '}
              <button type="button" className="auth-link">
                Đặt lại mật khẩu
              </button>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}