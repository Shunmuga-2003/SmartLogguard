import {useSelector} from "react-redux";
import {useEffect,useState,useRef} from "react";
const AnomalyAlertPanel=()=>{
    const alerts=useSelector(state=>state.alerts.alerts)
    const [newAlertId,setNewAlertId]=useState(null)
    useEffect(() => {
    if (alerts.length > 0) {
      setNewAlertId(alerts[0].id)
      setTimeout(() => setNewAlertId(null), 800)
    }
  }, [alerts.length])

 return (
    <div className="flex flex-col h-full"
         style={{ backgroundColor: '#1A1D27', borderRadius: '8px', padding: '16px' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span style={{ color: '#EF4444' }}>⚠</span>
          <span className="font-medium text-white" style={{ fontFamily: 'Roboto' }}>
            Live Anomaly Alerts
          </span>
        </div>
        <span className="text-xs text-white px-2 py-0.5 rounded-full"
              style={{ backgroundColor: '#EF4444' }}>
          {alerts.length}
        </span>
      </div>

      {/* Alert list */}
      <div className="overflow-y-auto flex-1" style={{ maxHeight: '420px' }}>
        {alerts.length === 0 ? (
          <div className="text-center mt-8" style={{ color: '#94A3B8', fontFamily: 'Roboto' }}>
            No anomalies detected
          </div>
        ) : (
          alerts.map((alert, index) => (
            <div key={index}
                 className={`mb-3 p-3 rounded ${newAlertId === alert.id ? 'flash-alert' : ''}`}
                 style={{ backgroundColor: '#0F1117', border: '1px solid #1E293B' }}>

              {/* Alert header */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span style={{ color: '#94A3B8', fontSize: '12px' }}>⚡</span>
                  <span className="font-medium text-white"
                        style={{ fontFamily: 'Roboto', fontSize: '13px' }}>
                    {alert.serviceName}
                  </span>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded text-white font-medium`}
                      style={{
                        backgroundColor: alert.severity === 'HIGH' ? '#EF4444' : '#F59E0B',
                        fontFamily: 'Roboto'
                      }}>
                  {alert.severity}
                </span>
              </div>

              {/* Score bar */}
              <div className="mb-2">
                <div className="flex justify-between mb-1">
                  <span style={{ color: '#94A3B8', fontSize: '11px', fontFamily: 'Roboto' }}>
                    Anomaly Score
                  </span>
                  <span style={{
                    color: alert.severity === 'HIGH' ? '#EF4444' : '#F59E0B',
                    fontSize: '12px',
                    fontFamily: 'Roboto Mono',
                    fontWeight: '500'
                  }}>
                    {alert.anomalyScore?.toFixed(3)}
                  </span>
                </div>
                <div className="w-full rounded-full h-1.5" style={{ backgroundColor: '#1E293B' }}>
                  <div className="h-1.5 rounded-full"
                       style={{
                         width: `${(alert.anomalyScore || 0) * 100}%`,
                         backgroundColor: alert.severity === 'HIGH' ? '#EF4444' : '#F59E0B'
                       }}>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p style={{ color: '#94A3B8', fontSize: '11px', fontFamily: 'Roboto' }}>
                {alert.description}
              </p>

              {/* Timestamp */}
              <p className="mt-1" style={{ color: '#475569', fontSize: '10px', fontFamily: 'Roboto Mono' }}>
                {alert.detectedAt
                  ? new Date(alert.detectedAt).toLocaleString()
                  : ''}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default AnomalyAlertPanel