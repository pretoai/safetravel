
import { Users as UsersIcon } from 'lucide-react';

interface UsersProps extends React.ComponentProps<'div'> {
  className?: string;
}

export function Users({ className, ...props }: UsersProps) {
  return <UsersIcon className={className} {...props} />;
}
