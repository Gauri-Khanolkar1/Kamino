import { useState } from 'react'
import LandingScreen from './screens/LandingScreen'
import SignUpScreen from './screens/SignUpScreen'
import AddressScreen from './screens/AddressScreen'
import EmergencyContactScreen from './screens/EmergencyContactScreen'
import ContextScreen from './screens/ContextScreen'
import RouteInputScreen from './screens/RouteInputScreen'
import RouteResultsScreen from './screens/RouteResultsScreen'
import RouteDetailScreen from './screens/RouteDetailScreen'

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [user, setUser] = useState({ name: '', email: '', home: '', work: '', emergency: null })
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

        {screen === 'landing' && (
          <LandingScreen onNext={() => navigate('signup')} />
        )}

        {screen === 'signup' && (
          <SignUpScreen
            onNext={({ name, email }) => {
              setUser((u) => ({ ...u, name, email }))
              navigate('addresses')
            }}
          />
        )}

        {screen === 'addresses' && (
          <AddressScreen
            userName={user.name}
            onNext={({ home, work }) => {
              setUser((u) => ({ ...u, home, work }))
              navigate('emergency')
            }}
            onSkip={() => navigate('emergency')}
          />
        )}

        {screen === 'emergency' && (
          <EmergencyContactScreen
            onNext={(emergency) => {
              setUser((u) => ({ ...u, emergency }))
              navigate('context')
            }}
            onSkip={() => navigate('context')}
          />
        )}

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
