import { useSelector } from 'react-redux'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts'

const AnomalyChart = () => {
  const alerts = useSelector(state => state.alerts.alerts)

  const chartData = [...alerts]
    .reverse()
    .slice(-20)
    .map(alert => ({
      time: alert.detectedAt
        ? new Date(alert.detectedAt).toLocaleTimeString('en-GB', {
            hour: '2-digit', minute: '2-digit', second: '2-digit'
          })
        : '',
      score: alert.anomalyScore,
      severity: alert.severity,
    }))

  return (
    <div className="p-4" style={{ backgroundColor: '#1A1D27', borderRadius: '8px' }}>
      <h3 className="text-white font-medium mb-4"
          style={{ fontFamily: 'Roboto', fontSize: '14px' }}>
        Anomaly Score Timeline
      </h3>

      {chartData.length === 0 ? (
        <div className="text-center py-8" style={{ color: '#94A3B8', fontFamily: 'Roboto' }}>
          No anomaly data yet
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
            <XAxis dataKey="time" stroke="#475569"
                   tick={{ fontSize: 10, fontFamily: 'Roboto Mono', fill: '#94A3B8' }} />
            <YAxis domain={[0, 1]} stroke="#475569"
                   tick={{ fontSize: 10, fontFamily: 'Roboto Mono', fill: '#94A3B8' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0F1117',
                border: '1px solid #1E293B',
                borderRadius: '6px',
                fontFamily: 'Roboto',
                fontSize: '12px',
                color: '#F1F5F9'
              }}
            />
            <ReferenceLine y={0.7} stroke="#F59E0B"
                           strokeDasharray="4 4" label={{ value: 'Threshold', fill: '#F59E0B', fontSize: 10 }} />
            <Line type="monotone" dataKey="score"
                  stroke="#EF4444" strokeWidth={2}
                  dot={{ fill: '#EF4444', r: 3 }}
                  activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

export default AnomalyChart