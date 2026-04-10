import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

function VitalsChart({ data, title = "Vitals History" }) {
    // Format dates for display
    const chartData = data?.map(item => ({
        ...item,
        formattedDate: format(parseISO(item.date), 'MMM dd'),
        temp: parseFloat(item.temperature),
    })).sort((a, b) => new Date(a.date) - new Date(b.date));

    return (
        <Card className="w-full border-none shadow-sm">
            <CardHeader className="px-6 border-b border-neutral-50 mb-6">
                <CardTitle className="text-base font-bold text-neutral-800">{title}</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6">
                <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={chartData}
                            margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
                            <XAxis
                                dataKey="formattedDate"
                                tick={{ fontSize: 11, fontWeight: 600, fill: '#94a3b8' }}
                                tickLine={false}
                                axisLine={false}
                                dy={15}
                            />
                            <YAxis
                                tick={{ fontSize: 11, fontWeight: 600, fill: '#94a3b8' }}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '16px',
                                    border: 'none',
                                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
                                    padding: '12px 16px',
                                    fontWeight: 600
                                }}
                            />
                            <Legend
                                verticalAlign="top"
                                align="right"
                                iconType="circle"
                                height={50}
                                wrapperStyle={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}
                            />
                            <Line
                                type="monotone"
                                dataKey="systolic"
                                name="Systolic"
                                stroke="#0ea5e9"
                                strokeWidth={4}
                                dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#0ea5e9' }}
                                activeDot={{ r: 6, strokeWidth: 0 }}
                                animationDuration={1500}
                            />
                            <Line
                                type="monotone"
                                dataKey="diastolic"
                                name="Diastolic"
                                stroke="#38bdf8"
                                strokeWidth={4}
                                dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#38bdf8' }}
                                activeDot={{ r: 6, strokeWidth: 0 }}
                                animationDuration={1500}
                                animationBegin={300}
                            />
                            <Line
                                type="monotone"
                                dataKey="heartRate"
                                name="BPM"
                                stroke="#f43f5e"
                                strokeWidth={4}
                                dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#f43f5e' }}
                                activeDot={{ r: 6, strokeWidth: 0 }}
                                animationDuration={1500}
                                animationBegin={600}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}

export default VitalsChart;
