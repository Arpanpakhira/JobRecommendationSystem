import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
} from "recharts";

export default function ConfidenceChart({
    data,
}) {
    const chartData = data.map(
        (item) => ({
            role: item.role,
            confidence: Number(
                (item.confidence * 100).toFixed(1)
            ),
        })
    );

    return (
        <div className="bg-white dark:bg-slate-900 border rounded-3xl p-6 h-[450px]">
            <h2 className="text-xl font-semibold mb-6">
                Role Confidence
            </h2>

            <ResponsiveContainer
                width="100%"
                height="90%"
            >
                <BarChart data={chartData}>
                    <XAxis dataKey="role" />
                    <YAxis />
                    <Tooltip />

                    <Bar
                        dataKey="confidence"
                        radius={[10, 10, 0, 0]}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}