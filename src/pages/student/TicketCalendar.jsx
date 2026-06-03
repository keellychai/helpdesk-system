import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import Breadcrumbs from '../../components/ui/Breadcrumbs'
import Card, { CardBody, CardTitle } from '../../components/ui/Card'
import { calendarEvents } from '../../data/mockData'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export default function TicketCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 4, 1))

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const days = []
  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let i = 1; i <= daysInMonth; i++) days.push(i)

  const getEvents = (day) => {
    if (!day) return []
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return calendarEvents.filter((e) => e.date === dateStr)
  }

  const typeColors = {
    followup: 'bg-blue-500',
    deadline: 'bg-red-500',
    review: 'bg-amber-500',
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Calendar' }]} />
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-display">Ticket Calendar</h1>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardBody>
            <div className="flex items-center justify-between mb-6">
              <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white font-display">
                {MONTHS[month]} {year}
              </h2>
              <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS.map((d) => (
                <div key={d} className="text-center text-xs font-medium text-slate-400 py-2">{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {days.map((day, i) => {
                const events = getEvents(day)
                const isToday = day === 30 && month === 4
                return (
                  <motion.div
                    key={i}
                    whileHover={day ? { scale: 1.05 } : undefined}
                    className={`min-h-[80px] p-1.5 rounded-xl border transition-colors ${
                      day
                        ? 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer'
                        : 'border-transparent'
                    } ${isToday ? 'bg-primary-50 dark:bg-primary-950/30 border-primary-200 dark:border-primary-800' : ''}`}
                  >
                    {day && (
                      <>
                        <span className={`text-sm font-medium ${isToday ? 'text-primary-800 dark:text-primary-300' : 'text-slate-700 dark:text-slate-300'}`}>
                          {day}
                        </span>
                        <div className="mt-1 space-y-0.5">
                          {events.map((e) => (
                            <div key={e.id} className={`h-1.5 rounded-full ${typeColors[e.type]}`} title={e.title} />
                          ))}
                        </div>
                      </>
                    )}
                  </motion.div>
                )
              })}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <CardTitle className="mb-4">Upcoming Events</CardTitle>
            <div className="space-y-3">
              {calendarEvents.map((event) => (
                <div key={event.id} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className={`h-2 w-2 rounded-full mt-2 ${typeColors[event.type]}`} />
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{event.title}</p>
                    <p className="text-xs text-slate-400">{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
