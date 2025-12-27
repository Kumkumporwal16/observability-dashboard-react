import { useEffect, useState } from 'react'
import MetricCard from '../components/MetricCard'
import StatusTable from '../components/StatusTable'

function Dashboard() {
  const [metrics, setMetrics] = useState(null)
  const [services, setServices] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          'https://api.open-meteo.com/v1/forecast?latitude=22.72&longitude=75.86&current_weather=true'
        )
        const data = await res.json()

        // SAFETY CHECK (THIS FIXES WHITE SCREEN)
        if (!data.current_weather) return

        const temp = data.current_weather.temperature
        const wind = data.current_weather.windspeed

        setMetrics({
          cpu: Math.round(temp),
          memory: Math.round(temp * 2),
          network: Math.round(wind * 10)
        })

        setServices([
          { name: 'Weather API', status: 'Online' },
          { name: 'Data Processor', status: 'Online' }
        ])
      } catch (error) {
        console.error('API error:', error)
      }
    }

    fetchData()
  }, [])

  // IMPORTANT: prevents blank screen
  if (!metrics) {
    return <h3 style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</h3>
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Observability Dashboard</h2>

      <div className="row">
        <div className="col-md-4">
          <MetricCard title="CPU Usage" value={metrics.cpu} unit="%" />
        </div>
        <div className="col-md-4">
          <MetricCard title="Memory Usage" value={metrics.memory} unit="%" />
        </div>
        <div className="col-md-4">
          <MetricCard title="Network Traffic" value={metrics.network} unit="Mbps" />
        </div>
      </div>

      <StatusTable services={services} />
    </div>
  )
}

export default Dashboard
