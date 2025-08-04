        // // src/components/CibilCheck.js
        // import axios from 'axios';
        // import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
        // import jsPDF from 'jspdf';
        // import { useEffect, useState } from 'react';
        // import { db } from '../firebase';
        // import './CibilCheck.css';

        // const CibilCheck = () => {
        // const [form, setForm] = useState({
        //     firstName: '',
        //     lastName: '',
        //     dob: '',
        //     addressLine1: '',
        //     state: '',
        //     postal: '',
        //     phoneNumber: '',
        //     aadhaarNumber: '',
        //     panCard: '',
        //     voterId: '',
        //     relation: '',
        // });

        // const [history, setHistory] = useState([]);
        // const [loading, setLoading] = useState(false);
        // const user = JSON.parse(localStorage.getItem('user'));

        // useEffect(() => {
        //     const localHistory = JSON.parse(localStorage.getItem('cibilHistory')) || [];
        //     setHistory(localHistory);
        // }, []);

        // const handleChange = (e) => {
        //     setForm({ ...form, [e.target.name]: e.target.value });
        // };

        // const handleSubmit = async (e) => {
        //     e.preventDefault();
        //     if (!user) return alert('Please login first.');

        //     setLoading(true);
        //     try {
        //     const res = await axios.post('http://213.210.37.235:3000/api/cibilshashiram', form);

        //     const resultData = {
        //         ...form,
        //         userId: user.uid,
        //         email: user.email,
        //         result: res.data,
        //         timestamp: serverTimestamp(),
        //     };

        //     await addDoc(collection(db, 'cibilHistory'), resultData);
        //     const updatedHistory = [resultData, ...history];
        //     localStorage.setItem('cibilHistory', JSON.stringify(updatedHistory));
        //     setHistory(updatedHistory);

        //     alert('✅ CIBIL Check Successful!');
        //     setForm({
        //         firstName: '',
        //         lastName: '',
        //         dob: '',
        //         addressLine1: '',
        //         state: '',
        //         postal: '',
        //         phoneNumber: '',
        //         aadhaarNumber: '',
        //         panCard: '',
        //         voterId: '',
        //         relation: '',
        //     });
        //     } catch (err) {
        //     console.error(err);
        //     alert('❌ Failed to check CIBIL.');
        //     } finally {
        //     setLoading(false);
        //     }
        // };

        // const downloadPDF = (item) => {
        //     const doc = new jsPDF();
        //     doc.setFontSize(16);
        //     doc.setTextColor(40);

        //     // Company Header
        //     doc.text('📄 CIBIL CHECK REPORT', 20, 20);
        //     doc.setFontSize(12);
        //     doc.text('Company: CreditInsight Pvt. Ltd.', 20, 30);
        //     doc.text('Email: support@creditinsight.com', 20, 36);
        //     doc.text('Contact: +91 9876543210', 20, 42);
        //     doc.line(20, 45, 190, 45); // horizontal line

        //     // User Data
        //     let y = 55;
        //     Object.keys(item).forEach((key) => {
        //     if (typeof item[key] !== 'object' && key !== 'result') {
        //         const label = key.replace(/([A-Z])/g, ' $1');
        //         doc.text(`${label}: ${item[key]}`, 20, y);
        //         y += 8;
        //     }
        //     });

        //     doc.save(`${item.firstName}_CIBIL_Report.pdf`);
        // };

        // const deleteEntry = (index) => {
        //     const updated = [...history];
        //     updated.splice(index, 1);
        //     setHistory(updated);
        //     localStorage.setItem('cibilHistory', JSON.stringify(updated));
        // };

        // const clearHistory = () => {
        //     setHistory([]);
        //     localStorage.removeItem('cibilHistory');
        // };

        // return (
        //     <div className="cibil-container">
        //     <div className="form-section">
        //         <h2>🔍 Check Your CIBIL Score</h2>
        //         <form onSubmit={handleSubmit} className="cibil-form">
        //         {Object.entries(form).map(([field, value]) => (
        //             <input
        //             key={field}
        //             name={field}
        //             type={field === 'dob' ? 'date' : 'text'}
        //             placeholder={field.replace(/([A-Z])/g, ' $1')}
        //             value={value}
        //             onChange={handleChange}
        //             required
        //             />
        //         ))}
        //         <button type="submit" disabled={loading}>
        //             {loading ? 'Checking...' : 'Check Now'}
        //         </button>
        //         </form>
        //     </div>

        //     <div className="history-section">
        //         <h3>📁 Your CIBIL Check History</h3>
        //         {history.length === 0 ? (
        //         <p>No previous entries found.</p>
        //         ) : (
        //         <ul>
        //             {history.map((item, index) => (
        //             <li key={index}>
        //                 <div className="history-info">
        //                 <strong>{item.firstName} {item.lastName}</strong> — PAN: {item.panCard}
        //                 </div>
        //                 <div className="history-actions">
        //                 <button onClick={() => downloadPDF(item)}>📄 Download</button>
        //                 <button onClick={() => deleteEntry(index)}>🗑️ Delete</button>
        //                 </div>
        //             </li>
        //             ))}
        //         </ul>
        //         )}
        //         {history.length > 0 && (
        //         <button className="clear-history" onClick={clearHistory}>🧹 Clear All</button>
        //         )}
        //     </div>
        //     </div>
        // );
        // };

        // export default CibilCheck;

        // src/components/CibilCheck.js
    import axios from 'axios';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import jsPDF from 'jspdf';
import { useEffect, useState } from 'react';
import { db } from '../firebase';
import './CibilCheck.css';

    const CibilCheck = () => {
    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        dob: '',
        addressLine1: '',
        state: '',
        postal: '',
        phoneNumber: '',
        aadhaarNumber: '',
        panCard: '',
        voterId: '',
        relation: '',
    });

    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const localHistory = JSON.parse(localStorage.getItem('cibilHistory')) || [];
        setHistory(localHistory);
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) return alert('Please login first.');

        setLoading(true);
        try {
        const res = await axios.post('http://213.210.37.235:3000/api/cibilshashiram', form);
        const resultData = {
            ...form,
            userId: user.uid,
            email: user.email,
            result: res.data,
            timestamp: serverTimestamp(),
        };

        await addDoc(collection(db, 'cibilHistory'), resultData);

        const updatedHistory = [resultData, ...history];
        localStorage.setItem('cibilHistory', JSON.stringify(updatedHistory));
        setHistory(updatedHistory);
        setResult(res.data);

        alert('CIBIL Check Successful');
        setForm({
            firstName: '',
            lastName: '',
            dob: '',
            addressLine1: '',
            state: '',
            postal: '',
            phoneNumber: '',
            aadhaarNumber: '',
            panCard: '',
            voterId: '',
            relation: '',
        });
        } catch (err) {
        console.error(err);
        alert('Failed to check CIBIL');
        } finally {
        setLoading(false);
        }
    };

    const downloadPDF = (item) => {
        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text('Company Name: FinTrust Solutions', 20, 20);
        doc.text('Address: 1234 Fin Street, Mumbai, MH', 20, 30);
        doc.text('Contact: support@fintrust.in', 20, 40);
        doc.text('--------------------------------------------', 20, 50);
        doc.text('CIBIL Check Report', 20, 60);
        let y = 70;
        Object.keys(item).forEach((key) => {
        if (typeof item[key] !== 'object') {
            doc.text(`${key}: ${item[key]}`, 20, y);
            y += 10;
        }
        });
        doc.save(`${item.firstName}_CIBIL_Report.pdf`);
    };

    const deleteEntry = (index) => {
        const updated = [...history];
        updated.splice(index, 1);
        setHistory(updated);
        localStorage.setItem('cibilHistory', JSON.stringify(updated));
    };

    const clearHistory = () => {
        setHistory([]);
        localStorage.removeItem('cibilHistory');
    };

    return (
        <div className="cibil-container">
        <div className="form-section">
            <h2>CIBIL Check</h2>
            <form onSubmit={handleSubmit} className="cibil-form">
            {Object.keys(form).map((field) => (
                <input
                key={field}
                name={field}
                type={field === 'dob' ? 'date' : 'text'}
                placeholder={field.replace(/([A-Z])/g, ' $1')}
                value={form[field]}
                onChange={handleChange}
                required
                />
            ))}
            <button type="submit" disabled={loading}>
                {loading ? 'Checking...' : 'Check Now'}
            </button>
            </form>

            {result && (
            <div className="result-section">
                <h3>Loan Summary</h3>
                <p><strong>Simulated CIBIL Score:</strong> {result.score || '750'} (Good)</p>
                <p><strong>Total Loans Taken:</strong> {result.totalLoans || '3'}</p>
                <p><strong>Active Loans:</strong> {result.activeLoans || '2'}</p>
                <p><strong>Repayment Status:</strong> {result.status || 'On Track'}</p>
                <p><strong>Next Due:</strong> {result.nextDue || '15-Aug-2025'}</p>

                <h4>Loan History</h4>
                <table className="loan-table">
                <thead>
                    <tr>
                    <th>Lender</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Start</th>
                    <th>End</th>
                    </tr>
                </thead>
                <tbody>
                    {(result.loans || [
                    { lender: 'HDFC Bank', amount: '₹2,00,000', status: 'Paid', start: '2022-01', end: '2023-01' },
                    { lender: 'Bajaj Finance', amount: '₹1,00,000', status: 'Ongoing', start: '2023-02', end: '2025-02' },
                    { lender: 'ICICI', amount: '₹1,50,000', status: 'Ongoing', start: '2024-03', end: '2026-03' },
                    ]).map((loan, i) => (
                    <tr key={i}>
                        <td>{loan.lender}</td>
                        <td>{loan.amount}</td>
                        <td>{loan.status}</td>
                        <td>{loan.start}</td>
                        <td>{loan.end}</td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
            )}
        </div>

        <div className="history-section">
            <h3>History</h3>
            {history.length === 0 ? (
            <p>No previous entries found.</p>
            ) : (
            <ul>
                {history.map((item, index) => (
                <li key={index} className="history-item">
                    <div className="history-info">
                    <strong>{item.firstName} {item.lastName}</strong> — {item.panCard}
                    </div>
                    <div className="history-actions">
                    <button onClick={() => downloadPDF(item)}>Download</button>
                    <button onClick={() => deleteEntry(index)}>Delete</button>
                    </div>
                </li>
                ))}
            </ul>
            )}
            {history.length > 0 && (
            <button className="clear-history" onClick={clearHistory}>Clear All</button>
            )}
        </div>
        </div>
    );
    };

    export default CibilCheck;

