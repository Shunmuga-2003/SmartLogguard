import { useEffect, useRef } from 'react'
import {useDispatch, useSelector} from "react-redux";
const levelColors = {
    INFO:"bg-blue-500",
    WARN:"bg-amber-500",
    ERROR:"bg-red-500",
    DEBUG:"bg-green-500",
}
   const LiveLogStream = () => {
  const logs = useSelector(state => state.logs.logs)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  return (
    <div className="flex flex-col h-full"
         style={{ backgroundColor: '#1A1D27', borderRadius: '8px', padding: '16px' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 blink"></div>
          <span className="font-medium text-white" style={{ fontFamily: 'Roboto' }}>
            Live Log Stream
          </span>
        </div>
        <span className="text-xs" style={{ color: '#94A3B8' }}>
          {logs.length} entries
        </span>
      </div>

      {/* Column Headers */}
      <div className="grid text-xs mb-2 px-1"
           style={{ gridTemplateColumns: '70px 130px 60px 1fr', color: '#94A3B8', fontFamily: 'Roboto Mono' }}>
        <span>TIME</span>
        <span>SERVICE</span>
        <span>LEVEL</span>
        <span>MESSAGE</span>
      </div>

      {/* Log rows */}
      <div className="overflow-y-auto flex-1" style={{ maxHeight: '420px' }}>
        {logs.map((log, index) => (
          <div key={index}
               className="grid items-center py-1 px-1 hover:bg-white hover:bg-opacity-5 rounded"
               style={{ gridTemplateColumns: '70px 130px 60px 1fr', fontFamily: 'Roboto Mono', fontSize: '12px' }}>

            <span style={{ color: '#94A3B8' }}>
              {log.timestamp
                ? new Date(log.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
                : '--:--:--'}
            </span>

            <span style={{ color: '#6366F1' }}>{log.serviceName}</span>

            <span>
              <span className={`${levelColors[log.logLevel] || 'bg-gray-500'} text-white text-xs px-1 py-0.5 rounded`}
                    style={{ fontSize: '10px' }}>
                {log.logLevel}
              </span>
            </span>

            <span style={{ color: '#CBD5E1' }} className="truncate">{log.message}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}

export default LiveLogStream