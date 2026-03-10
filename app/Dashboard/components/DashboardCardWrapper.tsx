type DashboardCardProps = {
  children: React.ReactNode;
  className?: string;
};

const DashboardCard = ({ children, className }: DashboardCardProps) => {
  return (
    <div className={`bg-white border rounded-xl p-4 shadow-sm ${className}`}>
      {children}
    </div>
  );
};

export default DashboardCard;
