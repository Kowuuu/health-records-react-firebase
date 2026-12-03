import {Link} from 'react-router-dom';
import {useEffect, useState} from 'react';
import {getRecords} from '../lib/records';
import {useAuth} from '../context/AuthContext';
import RecordCard from '../components/RecordCard';

export default function Dashboard() {
    const {user} = useAuth();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        getRecords(user.uid).then(setRecords).catch(console.error).finally(() => setLoading(false));
    }, [user.uid]);
    const meds = records.filter(r => r.type === 'medication').length;
    const vaccines = records.filter(r => r.type === 'vaccination').length;
    const checkups = records.filter(r => r.type === 'checkup').length;
    return <>
        <div className="topbar">
            <div><h1>Dobrodošli, {user.displayName || 'korisniče'}!</h1><p className="muted">Pregled vaših zdravstvenih
                evidencija.</p></div>
            <Link className="primary-button" to="/records/new">+ Nova evidencija</Link></div>
        <div className="stats-grid">
            <div className="stat-card"><span>Ukupno</span><strong>{records.length}</strong></div>
            <div className="stat-card"><span>Pregledi</span><strong>{checkups}</strong></div>
            <div className="stat-card"><span>Vakcinacije</span><strong>{vaccines}</strong></div>
            <div className="stat-card"><span>Lekovi</span><strong>{meds}</strong></div>
        </div>
        <section>
            <div className="section-heading"><h2>Poslednje evidencije</h2><Link to="/records">Prikaži sve →</Link></div>
            {loading ? <p>Učitavanje...</p> : records.length ?
                <div className="record-list">{records.slice(0, 5).map(r => <RecordCard key={r.id} record={r}
                                                                                       onDeleted={id => setRecords(x => x.filter(r => r.id !== id))}/>)}</div> :
                <div className="empty"><h3>Nema evidencija</h3><p>Dodajte prvi pregled, vakcinaciju ili lek.</p><Link
                    className="primary-button" to="/records/new">Dodaj evidenciju</Link></div>}</section>
    </>
}
