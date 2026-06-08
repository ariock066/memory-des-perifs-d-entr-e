import * as Icons from 'lucide-react';

interface DeviceIconProps {
  name: string;
  className?: string;
  id?: string;
}

export default function DeviceIcon({ name, className, id }: DeviceIconProps) {
  const IconComponent = (Icons as any)[name];
  
  if (!IconComponent) {
    // Fallbacks if some icon is missing
    if (name === 'Scan') {
      return <Icons.Maximize className={className} id={id} />;
    }
    return <Icons.HelpCircle className={className} id={id} />;
  }
  
  return <IconComponent className={className} id={id} />;
}
