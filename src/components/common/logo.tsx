import { Link } from '@tanstack/react-router'
import { cn } from '@/lib/utils'

export function Logo({ className, linkTo = '/' }: { className?: string; linkTo?: string }) {
  return (
    <Link to={linkTo} className={cn('flex items-center gap-1 font-bold text-xl', className)}>
      <span className="bg-primary-600 text-white px-1.5 py-0.5 rounded-md text-sm">CV</span>
      <span className="text-gray-900">.de</span>
    </Link>
  )
}
