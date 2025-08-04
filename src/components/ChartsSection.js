    
    import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis, YAxis
} from 'recharts';
import './ChartsSection.css';

    const lineData = [
    { name: 'Jan', score: 670 },
    { name: 'Feb', score: 690 },
    { name: 'Mar', score: 720 },
    { name: 'Apr', score: 730 },
    { name: 'May', score: 700 },
    { name: 'Jun', score: 750 }
    ];

    const pieData = [
    { name: 'Good', value: 400 },
    { name: 'Average', value: 300 },
    { name: 'Poor', value: 200 }
    ];

    const COLORS = ['#4caf50', '#ff9800', '#f44336'];

    const barData = [
    { name: 'Loan A', amount: 120 },
    { name: 'Loan B', amount: 98 },
    { name: 'Loan C', amount: 150 },
    { name: 'Loan D', amount: 80 }
    ];

    const ChartsSection = () => {
    return (
        <div className="charts-section">
        <h2>Insights & Graphs</h2>
        <div className="charts-grid">
            
            {/* Line Chart */}
            <div className="chart-card">
            <h4>CIBIL Score Trend</h4>
            <ResponsiveContainer width="100%" height={250}>
                <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[600, 800]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#3f51b5" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="chart-card">
            <h4>Score Distribution</h4>
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                <Pie data={pieData} dataKey="value" outerRadius={80} label>
                    {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                </Pie>
                <Tooltip />
                </PieChart>
            </ResponsiveContainer>
            </div>

            {/* Bar Chart */}
            <div className="chart-card">
            <h4>Loan Amounts</h4>
            <ResponsiveContainer width="100%" height={250}>
                <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#009688" radius={[5, 5, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
            </div>
            
        </div>
        </div>
    );
    };

    export default ChartsSection;
