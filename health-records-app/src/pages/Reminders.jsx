import {useEffect, useState} from 'react';
import {toast} from 'react-toastify';

const KEY = 'health-reminders';

function read() {
    try {
        return JSON.parse(localStorage.getItem(KEY) || '[]')
    } catch {
        return []
    }
}

export default function Reminders() {
    const [items, setItems] = useState(read);
    const [title, setTitle] = useState('');
    const [datetime, setDatetime] = useState('');

    function add(e) {
        e.preventDefault();
        if (!title || !datetime) return;
        const next = [...items, {id: crypto.randomUUID(), title, datetime, notified: false}];
        setItems(next);
        localStorage.setItem(KEY, JSON.stringify(next));
        setTitle('');
        setDatetime('');
        toast.success('Podsetnik je dodat.');
    }

    function remove(id) {
        const next = items.filter(x => x.id !== id);
        setItems(next);
        localStorage.setItem(KEY, JSON.stringify(next));
    }

    useEffect(() => {
        const timer = setInterval(() => {
            const now = Date.now();
            setItems(prev => {
                let changed = false;
                const next = prev.map(item => {
                    if (!item.notified && new Date(item.datetime).getTime() <= now) {
                        changed = true;
                        toast.info(`Podsetnik: ${item.title}`);
                        return {...item, notified: true}
                    }
                    return item
                });
                if (changed) localStorage.setItem(KEY, JSON.stringify(next));
                return next
            });
        }, 30000);
        return () => clearInterval(timer)
    }, []);
    return <>
        <div className="topbar">
            <div><h1>Podsetnici</h1><p className="muted">Podsetnici se čuvaju u ovom browseru.</p></div>
        </div>
        <form className="form-card reminder-form" onSubmit={add}><label>Naziv<input value={title}
                                                                                    onChange={e => setTitle(e.target.value)}
                                                                                    placeholder="npr. Popiti lek"
                                                                                    required/></label><label>Datum i
            vreme<input type="datetime-local" value={datetime} onChange={e => setDatetime(e.target.value)}
                        required/></label>
            <button className="primary-button">Dodaj podsetnik</button>
        </form>
        <div className="reminder-list">{items.sort((a, b) => new Date(a.datetime) - new Date(b.datetime)).map(item =>
            <div className={`reminder ${item.notified ? 'done' : ''}`} key={item.id}>
                <div><strong>{item.title}</strong><p
                    className="muted">{new Date(item.datetime).toLocaleString('sr-RS')}</p></div>
                <button className="danger-button" onClick={() => remove(item.id)}>Obriši</button>
            </div>)}</div>
    </>
}
