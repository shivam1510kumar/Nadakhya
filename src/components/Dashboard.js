import { useState } from 'react';
import './Dashboard.css';

import ChartsSection from './ChartsSection';

import KeyMetrics from './KeyMetrics';
import RecentActivity from './RecentActivity';

    const Dashboard = ({ profile }) => {
    const [showForm, setShowForm] = useState(false);

    const openForm = () => setShowForm(true);
    const closeForm = () => setShowForm(false);

    
    return (
        <div className="dashboard-page">
        <h2 className="dashboard-title">
            Welcome Back, {profile?.name || 'User'} 👋
        </h2>

        {/* KPI Summary */}
        <KeyMetrics />

        {/* Recent Activities or Logs */}
        <RecentActivity />
        

        {/* Chart.js Visualization */}
        <ChartsSection />
        </div>
    );
    };

    export default Dashboard;
