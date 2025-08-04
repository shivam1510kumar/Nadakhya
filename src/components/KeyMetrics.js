    // src/components/KeyMetrics.js
    import { useState } from 'react';
import { FaChartLine, FaCreditCard, FaUsers, FaWallet } from 'react-icons/fa';
import './KeyMetrics.css';

    const metrics = [
    {
        title: 'Users',
        value: '2,390',
        icon: <FaUsers />,
        color: '#4caf50',
        details: [
        'New Users Today: 53',
        'Total Registered: 2,390',
        'Active: 1,780',
        'Pending Verifications: 112'
        ]
    },
    {
        title: 'Credit Score Avg',
        value: '752',
        icon: <FaChartLine />,
        color: '#2196f3',
        details: [
        'Highest Score: 820',
        'Lowest Score: 503',
        'Monthly Average: 752',
        'Improvements this week: +12'
        ]
    },
    {
        title: 'Active Loans',
        value: '98',
        icon: <FaWallet />,
        color: '#ff9800',
        details: [
        'Active Personal Loans: 43',
        'Home Loans: 25',
        'Vehicle Loans: 12',
        'New This Month: 18'
        ]
    },
    {
        title: 'CIBIL Checks',
        value: '1,420',
        icon: <FaCreditCard />,
        color: '#9c27b0',
        details: [
        'Checks Today: 52',
        'Monthly Total: 1,420',
        'Success Rate: 98%',
        'Failures: 6'
        ]
    }
    ];

    const KeyMetrics = () => {
    const [expandedIndex, setExpandedIndex] = useState(null);

    const toggleDetails = (index) => {
        setExpandedIndex(prev => (prev === index ? null : index));
    };

    return (
        <div className="metrics-container">
        {metrics.map((metric, idx) => (
            <div key={idx} className="metric-wrapper">
            <div className="metric-card" onClick={() => toggleDetails(idx)}>
                <div className="metric-icon" style={{ backgroundColor: metric.color }}>
                {metric.icon}
                </div>
                <div className="metric-info">
                <h4>{metric.title}</h4>
                <p>{metric.value}</p>
                </div>
            </div>

            {expandedIndex === idx && (
                <div className="metric-dropdown">
                <ul>
                    {metric.details.map((line, i) => (
                    <li key={i}>{line}</li>
                    ))}
                </ul>
                </div>
            )}
            </div>
        ))}
        </div>
    );
    };

    export default KeyMetrics;
