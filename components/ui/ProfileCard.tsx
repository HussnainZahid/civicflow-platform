"use client";

import { User, Mail, Phone, MapPin, CreditCard, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { Badge } from "./badge";
import { mockUsers } from "@/data/mockData";

interface ProfileCardProps {
  userId?: string;
}

export function ProfileCard({ userId = "U001" }: ProfileCardProps) {
  const user = mockUsers.find((u) => u.id === userId) || mockUsers[0];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <CardTitle>{user.name}</CardTitle>
            <Badge variant="default" className="mt-1">
              {user.role.replace(/_/g, " ")}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3 text-sm">
          <Mail className="w-4 h-4 text-gray-400" />
          <span className="text-gray-700 dark:text-gray-300">{user.email}</span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Phone className="w-4 h-4 text-gray-400" />
          <span className="text-gray-700 dark:text-gray-300">{user.phone}</span>
        </div>
        {user.cnic && (
          <div className="flex items-center gap-3 text-sm">
            <CreditCard className="w-4 h-4 text-gray-400" />
            <span className="text-gray-700 dark:text-gray-300">{user.cnic}</span>
          </div>
        )}
        {user.address && (
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-gray-700 dark:text-gray-300">{user.address}</span>
          </div>
        )}
        {user.assignedArea && (
          <div className="flex items-center gap-3 text-sm">
            <Building2 className="w-4 h-4 text-gray-400" />
            <span className="text-gray-700 dark:text-gray-300">{user.assignedArea}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}