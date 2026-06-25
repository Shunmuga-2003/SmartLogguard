import { useEffect } from 'react'
import { Client } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import { useDispatch } from 'react-redux'
import { addAlert } from '../store/alertSlice'

const useWebSocket = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
      reconnectDelay: 5000,
      onConnect: () => {
        console.log('WebSocket connected!')
        client.subscribe('/topic/alerts', (message) => {
          const alert = JSON.parse(message.body)
          dispatch(addAlert(alert))
        })
      },
      onDisconnect: () => {
        console.log('WebSocket disconnected')
      },
    })

    client.activate()

    return () => {
      client.deactivate()
    }
  }, [dispatch])
}

export default useWebSocket