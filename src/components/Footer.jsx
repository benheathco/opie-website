import { Logo } from './Nav.jsx';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link to="/" aria-label="Opie home"><Logo light /></Link>
        <div className="footer-links">
          <a href="#">Blog</a>
          <Link to="/request-invite">Request an Invite</Link>
          <Link to="/privacy">Privacy policy</Link>
          <a href="#">Terms of service</a>
        </div>
        <span className="footer-credit">Designed by Wazowski Studios</span>
      </div>
    </footer>
  );
}
