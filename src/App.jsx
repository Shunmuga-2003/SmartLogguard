import Dashboard from './pages/Dashboard'
import { Provider } from 'react-redux'
// CORRECT
import { store } from './store/store'

function App() {
  return (
    <Provider store={store}>
      <Dashboard />
    </Provider>
  )
}

export default App