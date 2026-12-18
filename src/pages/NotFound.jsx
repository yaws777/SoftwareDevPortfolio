import { Link } from 'react-router-dom'
import useTitle from '../hooks/useTitle.js'
import { container, primaryButton } from '../components/ui.jsx'

export default function NotFound() {
  useTitle('Page not found')
  return (
    <div className={`${container} py-32 text-center`}>
      <h1 className="font-display text-3xl font-black text-heading">This is not the page you are looking for</h1>
      <Link to="/" className={`${primaryButton} mt-8`}>
        Back to the portfolio
      </Link>
    </div>
  )
}
