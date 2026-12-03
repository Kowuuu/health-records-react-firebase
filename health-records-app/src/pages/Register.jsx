import {Link, useNavigate} from 'react-router-dom';
import {useState} from 'react';
import {useAuth} from '../context/AuthContext';
import {toast} from 'react-toastify';

export default function Register() {
    const {register} = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [busy, setBusy] = useState(false);

    async function submit(e) {
        e.preventDefault();
        if (password.length < 6) return toast.error('Lozinka mora imati najmanje 6 karaktera.');
        if (password !== confirm) return toast.error('Lozinke se ne poklapaju.');
        setBusy(true);
        try {
            await register(email, password, name);
            toast.success('Nalog je kreiran.');
            navigate('/');
        } catch (error) {
            toast.error(error.code === 'auth/email-already-in-use' ? 'Email je već registrovan.' : 'Registracija nije uspela.');
        } finally {
            setBusy(false);
        }
    }

    return <div className="auth-layout">
        <div className="auth-panel">
            <div className="brand center"><span className="brand-icon">♥</span>
                <div><strong>Zdravstveni</strong><span>Dnevnik</span></div>
            </div>
            <h1>Kreiraj nalog</h1><p className="muted">Podaci su vezani za vaš Firebase nalog.</p>
            <form onSubmit={submit} className="auth-form"><label>Ime<input value={name}
                                                                           onChange={e => setName(e.target.value)}
                                                                           placeholder="Vaše ime"/></label><label>Email<input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                required/></label><label>Lozinka<input type="password" value={password}
                                                       onChange={e => setPassword(e.target.value)}
                                                       required/></label><label>Potvrdi lozinku<input type="password"
                                                                                                      value={confirm}
                                                                                                      onChange={e => setConfirm(e.target.value)}
                                                                                                      required/></label>
                <button className="primary-button" disabled={busy}>{busy ? 'Kreiranje...' : 'Registruj se'}</button>
            </form>
            <p>Već imate nalog? <Link to="/login">Prijavite se</Link></p></div>
    </div>
}
