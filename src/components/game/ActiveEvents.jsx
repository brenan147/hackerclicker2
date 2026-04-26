import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { AlertTriangle, TrendingUp, Zap, Gift, TrendingDown, DollarSign } from 'lucide-react';

const EVENT_ICONS = {
  'Bitcoin Halving': <TrendingDown className="w-5 h-5" />,
  'Pump & Dump': <TrendingUp className="w-5 h-5" />,
  'Security Breach': <AlertTriangle className="w-5 h-5" />,
  'Lucky Break': <Gift className="w-5 h-5" />,
  'Market Crash': <TrendingDown className="w-5 h-5" />,
  'Anonymous Donation': <DollarSign className="w-5 h-5" />
};

const EVENT_COLORS = {
  'Bitcoin Halving': 'text-red-400 border-red-500/30',
  'Pump & Dump': 'text-green-400 border-green-500/30',
  'Security Breach': 'text-orange-400 border-orange-500/30',
  'Lucky Break': 'text-yellow-400 border-yellow-500/30',
  'Market Crash': 'text-red-400 border-red-500/30',
  'Anonymous Donation': 'text-blue-400 border-blue-500/30'
};

export default function ActiveEvents({ activeEvents }) {
  if (!activeEvents || activeEvents.length === 0) return null;

  return (
    <div className="border border-border/50 rounded-xl bg-card/50 backdrop-blur p-3 space-y-2">
      <h3 className="font-display text-xs font-bold tracking-wider text-muted-foreground uppercase flex items-center gap-1">
        <Zap className="w-3 h-3" />
        Active Events
      </h3>
      <div className="space-y-2">
        {activeEvents.map((event, index) => {
          const now = Date.now();
          const timeLeft = Math.max(0, event.endTime - now);
          const progressPercent = (timeLeft / (event.duration * 1000)) * 100;

          return (
            <Card key={index} className={`bg-slate-800/50 border-slate-600 ${EVENT_COLORS[event.name] || 'border-slate-500'}`}>
              <CardContent className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {EVENT_ICONS[event.name] || <AlertTriangle className="w-4 h-4" />}
                    <span className="text-sm font-semibold text-white">{event.name}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {Math.ceil(timeLeft / 1000)}s
                  </Badge>
                </div>
                <p className="text-xs text-slate-300 mb-2">{event.desc}</p>
                <Progress value={progressPercent} className="h-1" />
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}