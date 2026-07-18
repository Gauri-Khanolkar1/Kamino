import { useState } from 'react'
import ContextScreen from './screens/ContextScreen'
import RouteInputScreen from './screens/RouteInputScreen'
import RouteResultsScreen from './screens/RouteResultsScreen'
import RouteDetailScreen from './screens/RouteDetailScreen'

export default function App() {
  const [screen, setScreen] = useState('context')
  const [preferences, setPreferences] = useState({
    mode: 'mixed',
    urgency: 'flexible',
    group: 'solo',
    accessibility: 'standard',
  })
  const [routeInput, setRouteInput] = useState({
    from: '',
    to: '',
    timing: 'now',
    arriveByTime: '',
  })
  const [selectedRoute, setSelectedRoute] = useState(null)

  const navigate = (s) => setScreen(s)

  return (
    <div className="min-h-screen bg-[#0F0F14] flex justify-center">
      <div className="w-full max-w-[390px] min-h-screen relative overflow-hidden">
        {screen === 'context' && (
          <ContextScreen
            preferences={preferences}
            setPreferences={setPreferences}
            onNext={() => navigate('input')}
          />
        )}
        {screen === 'input' && (
          <RouteInputScreen
            routeInput={routeInput}
            setRouteInput={setRouteInput}
            onBack={() => navigate('context')}
            onSearch={() => navigate('results')}
          />
        )}
        {screen === 'results' && (
          <RouteResultsScreen
            preferences={preferences}
            routeInput={routeInput}
            onBack={() => navigate('input')}
            onSelectRoute={(route) => {
              setSelectedRoute(route)
              navigate('detail')
            }}
          />
        )}
        {screen === 'detail' && (
          <RouteDetailScreen
            route={selectedRoute}
            onBack={() => navigate('results')}
          />
        )}
      </div>
    </div>
  )
}
