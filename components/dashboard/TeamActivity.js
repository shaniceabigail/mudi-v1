import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Users, ArrowRight, Music, Mail, Phone } from "lucide-react";

const roleColors = {
  vocalist: "bg-pink-100 text-pink-800",
  pianist: "bg-blue-100 text-blue-800",
  guitarist: "bg-green-100 text-green-800",
  bassist: "bg-purple-100 text-purple-800",
  drummer: "bg-red-100 text-red-800",
  violinist: "bg-amber-100 text-amber-800",
  sound_tech: "bg-gray-100 text-gray-800",
  worship_leader: "bg-indigo-100 text-indigo-800"
};

export default function TeamActivity({ teamMembers, isLoading }) {
  if (isLoading) {
    return (
      <Card className="shadow-lg border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Team Members
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {Array(4).fill(0).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-full" />
              <div className="flex-1">
                <Skeleton className="h-4 w-24 mb-1" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-none">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Users className="w-5 h-5 text-blue-600" />
            Team Members
          </CardTitle>
          <Link to={createPageUrl("Team")}>
            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
              View All
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        {teamMembers.length === 0 ? (
          <div className="text-center py-6">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 mb-4 text-sm">No team members added yet</p>
            <Link to={createPageUrl("Team")}>
              <Button size="sm" className="bg-blue-900 hover:bg-blue-800">
                Add Team Members
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {teamMembers.slice(0, 5).map((member) => (
              <div key={member.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors duration-200">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                  <span className="text-blue-700 font-semibold text-sm">
                    {member.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-900 truncate text-sm">{member.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className={roleColors[member.role] + " text-xs"}>
                      {member.role.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-1">
                  {member.email && (
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Mail className="w-3 h-3 text-slate-400" />
                    </Button>
                  )}
                  {member.phone && (
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Phone className="w-3 h-3 text-slate-400" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
            
            {teamMembers.length > 5 && (
              <div className="text-center pt-2">
                <Link to={createPageUrl("Team")}>
                  <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700">
                    View {teamMembers.length - 5} more members
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}