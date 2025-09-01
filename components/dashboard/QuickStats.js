import React from 'react';
import { Card, CardContent } from "@/components/ui/card";

export default function QuickStats({ title, value, icon: Icon, bgColor, textColor, bgLight }) {
  return (
    <Card className="relative overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className={`absolute top-0 right-0 w-32 h-32 ${bgColor} rounded-full opacity-10 transform translate-x-8 -translate-y-8`} />
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
            <p className="text-3xl font-bold text-slate-900">{value}</p>
          </div>
          <div className={`p-3 rounded-xl ${bgLight}`}>
            <Icon className={`w-6 h-6 ${textColor}`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}