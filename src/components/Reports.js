    // src/components/Reports.js
    import { useState } from 'react';
import { FaDownload, FaPrint, FaSearch } from 'react-icons/fa';
import './Reports.css';

    const dummyReports = Array.from({ length: 50 }, (_, i) => ({
    id: `RPT${String(i + 1).padStart(3, '0')}`,
    user: ['Shivam Singh', 'Amit Raj', 'Neha Yadav', 'Rohit Sinha', 'Priya Sharma'][i % 5],
    email: ['shivam@example.com', 'amit@example.com', 'neha@example.com', 'rohit@example.com', 'priya@example.com'][i % 5],
    cibilScore: Math.floor(650 + Math.random() * 150),
    date: `2025-07-${(i % 30 + 1).toString().padStart(2, '0')}`,
    type: ['CIBIL Check', 'Loan Report', 'Credit Summary', 'Overdue Report'][i % 4],
    status: ['Completed', 'Pending', 'In Progress', 'Rejected'][i % 4]
    }));

    const Reports = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredReports, setFilteredReports] = useState(dummyReports);

    const handleSearch = (e) => {
        const value = e.target.value.toLowerCase();
        setSearchTerm(value);
        const filtered = dummyReports.filter(report =>
        report.user.toLowerCase().includes(value) ||
        report.email.toLowerCase().includes(value) ||
        report.id.toLowerCase().includes(value)
        );
        setFilteredReports(filtered);
    };

    const exportCSV = () => {
        const csvRows = [
        ['ID', 'User', 'Email', 'CIBIL Score', 'Date', 'Type', 'Status'],
        ...filteredReports.map(r => [
            r.id, r.user, r.email, r.cibilScore, r.date, r.type, r.status
        ])
        ];
        const csvContent = csvRows.map(row => row.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'reports.csv';
        link.click();
    };

    const printReport = (report) => {
        const newWindow = window.open('', '', 'width=800,height=600');
        newWindow.document.write(`
        <html>
        <head>
            <title>Print Report - ${report.id}</title>
            <style>
            body {
                font-family: 'Segoe UI', sans-serif;
                padding: 40px;
                color: #333;
            }
            .header {
                display: flex;
                align-items: center;
                border-bottom: 2px solid #ccc;
                padding-bottom: 10px;
                margin-bottom: 30px;
            }
            .logo {
                width: 60px;
                margin-right: 20px;
            }
            .company-name {
                font-size: 22px;
                font-weight: bold;
                color: #222;
            }
            .section {
                margin-bottom: 20px;
            }
            .section h3 {
                margin-bottom: 10px;
                color: #444;
            }
            .details p {
                margin: 5px 0;
                font-size: 16px;
            }
            .footer {
                margin-top: 40px;
                font-size: 14px;
                color: #777;
                border-top: 1px solid #ddd;
                padding-top: 10px;
            }
            </style>
        </head>
        <body>
            <div class="header">
            <img src="https://i.imgur.com/jQj1I8t.png" class="logo" />
            <div class="company-name"><h1>TECH VISION</h1><P>WORLD CLASS SOFTWARE SOLUTION<P/></div>
            </div>

            <div class="section">
            <h3>Report ID: ${report.id}</h3>
            </div>

            <div class="section details">
            <p><strong>User:</strong> ${report.user}</p>
            <p><strong>Email:</strong> ${report.email}</p>
            <p><strong>CIBIL Score:</strong> ${report.cibilScore}</p>
            <p><strong>Date:</strong> ${report.date}</p>
            <p><strong>Type:</strong> ${report.type}</p>
            <p><strong>Status:</strong> ${report.status}</p>
            </div>

            <div class="footer">
            Printed on ${new Date().toLocaleString()}
            <p>Note:- this is valid only for report check none other than other purpose.</p>
            </div>
        </body>
        </html>
        `);
        newWindow.document.close();
        newWindow.focus();
        newWindow.print();
    };

    return (
        <div className="reports-container">
        <div className="reports-header">
            <h2>📄 Reports Overview</h2>
            <div className="report-actions">
            <div className="search-bar">
                <FaSearch className="search-icon" />
                <input
                type="text"
                placeholder="Search by User, Email, or ID"
                value={searchTerm}
                onChange={handleSearch}
                />
            </div>
            <button className="export-btn" onClick={exportCSV}>
                <FaDownload /> Export CSV
            </button>
            </div>
        </div>

        <div className="reports-table">
            <table>
            <thead>
                <tr>
                <th>Report ID</th>
                <th>User</th>
                <th>Email</th>
                <th>CIBIL Score</th>
                <th>Date</th>
                <th>Type</th>
                <th>Status</th>
                <th>Print</th>
                </tr>
            </thead>
            <tbody>
                {filteredReports.map((report, idx) => (
                <tr key={idx}>
                    <td>{report.id}</td>
                    <td>{report.user}</td>
                    <td>{report.email}</td>
                    <td>{report.cibilScore}</td>
                    <td>{report.date}</td>
                    <td>{report.type}</td>
                    <td className={`status-${report.status.toLowerCase().replace(/\s/g, '-')}`}>
                    {report.status}
                    </td>
                    <td>
                    <button className="print-btn" onClick={() => printReport(report)}>
                        <FaPrint />
                    </button>
                    </td>
                </tr>
                ))}
                {filteredReports.length === 0 && (
                <tr>
                    <td colSpan="8" style={{ textAlign: 'center', padding: '1rem', color: '#999' }}>
                    No reports found.
                    </td>
                </tr>
                )}
            </tbody>
            </table>
        </div>
        </div>
    );
    };

    export default Reports;
