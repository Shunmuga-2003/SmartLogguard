import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setLogs, addLog } from '../store/logSlice'
import { setAlerts } from '../store/alertSlice'
import axiosInstance from '../api/axiosInstance'
import useWebSocket from '../hooks/useWebSocket'
import LiveLogStream from '../components/LiveLogStream'
import AnomalyAlertPanel from '../components/AnomalyAlertPanel'
import AnomalyChart from '../components/AnomalyChart'

const StatCard = ({ title, value, subtitle, icon, color }) => (
  <div className="p-4 rounded-lg" style={{ backgroundColor: '#1A1D27' }}>
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs tracking-widest"
            style={{ color: '#94A3B8', fontFamily: 'Roboto' }}>
        {title}
      </span>
      <span style={{ color }}>{icon}</span>
    </div>
    <div className="text-3xl font-bold text-white mb-1"
         style={{ fontFamily: 'Roboto' }}>
      {value}
    </div>
    <div className="text-xs" style={{ color: '#94A3B8', fontFamily: 'Roboto' }}>
      {subtitle}
    </div>
  </div>
)

const Dashboard = () => {
  const dispatch = useDispatch()
  const totalLogs = useSelector(state => state.logs.totalLogs)
  const alerts = useSelector(state => state.alerts.alerts)
  const highSeverityCount = useSelector(state => state.alerts.highSeverityCount)

  useWebSocket()

  useEffect(() => {
    // Fetch recent logs
    axiosInstance.get('/api/logs/recent')
      .then(res => dispatch(setLogs(res.data)))
      .catch(err => console.error('Failed to fetch logs:', err))

    // Fetch recent alerts
    axiosInstance.get('/api/alerts/recent')
      .then(res => dispatch(setAlerts(res.data)))
      .catch(err => console.error('Failed to fetch alerts:', err))

    // Poll logs every 3 seconds
    const interval = setInterval(() => {
      axiosInstance.get('/api/logs/recent')
        .then(res => {
          if (res.data.length > 0) {
            dispatch(addLog(res.data[0]))
          }
        })
        .catch(err => console.error(err))
    }, 3000)

    return () => clearInterval(interval)
  }, [dispatch])

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0F1117' }}>

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-3 border-b"
           style={{ backgroundColor: '#1A1D27', borderColor: '#1E293B' }}>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold"
                style={{ fontFamily: 'Roboto', color: '#6366F1' }}>
            SmartLog
          </span>
          <span className="text-lg font-bold text-white" style={{ fontFamily: 'Roboto' }}>
            Guard
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 blink"></div>
          <span className="text-sm font-medium"
                style={{ color: '#22C55E', fontFamily: 'Roboto' }}>
            LIVE
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span style={{ color: '#94A3B8' }}>🔔</span>
          <div className="flex items-center gap-1 px-3 py-1 rounded-full"
               style={{ backgroundColor: '#EF4444' }}>
            <span style={{ color: '#EF4444', fontSize: '12px' }}>⚠</span>
            <span className="text-white text-sm font-medium" style={{ fontFamily: 'Roboto' }}>
              {alerts.length} alerts
            </span>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <div className="p-6">

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard
            title="TOTAL LOGS"
            value={totalLogs.toLocaleString()}
            subtitle="Ingested this session"
            icon="📊"
            color="#6366F1"
          />
          <StatCard
            title="ANOMALIES"
            value={alerts.length}
            subtitle="Detected by ML engine"
            icon="⚠"
            color="#EF4444"
          />
          <StatCard
            title="HIGH SEVERITY"
            value={highSeverityCount}
            subtitle="Require immediate review"
            icon="🛡"
            color="#F59E0B"
          />
          <StatCard
            title="ACTIVE SERVICES"
            value={4}
            subtitle="Monitored endpoints"
            icon="⬛"
            color="#22C55E"
          />
        </div>

        {/* Log Stream + Alert Panel */}
        <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: '60% 40%' }}>
          <LiveLogStream />
          <AnomalyAlertPanel />
        </div>

        {/* Chart */}
        <AnomalyChart />
      </div>
    </div>
  )
}

export default Dashboard