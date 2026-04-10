import { Card, CardContent } from './ui/card';
import { cn } from '@/lib/utils';

function StatCard({ label, value, icon: Icon, trend, trendValue, className }) {
    const isUp = trend === 'up';
    const isNeutral = !trend;

    return (
        <Card className={cn("overflow-hidden group", className)}>
            <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className={cn(
                        "p-3 rounded-2xl transition-all duration-300 group-hover:scale-110 shadow-sm",
                        isUp ? "bg-primary-50 text-primary-500" : isNeutral ? "bg-neutral-50 text-neutral-400" : "bg-red-50 text-red-500"
                    )}>
                        <Icon className="w-6 h-6" />
                    </div>
                    {trend && (
                        <div className={cn(
                            "flex items-center gap-1 text-[11px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter",
                            isUp ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                        )}>
                            <span>{isUp ? '↑' : '↓'}</span>
                            <span>{trendValue}</span>
                        </div>
                    )}
                </div>

                <div>
                    <h3 className="text-[11px] font-black text-neutral-400 uppercase tracking-widest leading-none mb-1.5">{label}</h3>
                    <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-neutral-900 tracking-tighter">{value}</span>
                        <span className="text-[11px] font-bold text-neutral-400">Normal</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export default StatCard;
