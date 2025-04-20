
import React from 'react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Avatar } from '@/components/ui/avatar';

export default function TopContributors() {
  return (
    <Card className="mt-6">
      <CardHeader>
        <h2 className="text-2xl font-bold">Top Safety Contributors</h2>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {[
            { name: "Sarah K.", reputation: 850, tips: 32, badge: "Gold" },
            { name: "Mike R.", reputation: 620, tips: 25, badge: "Silver" },
            { name: "Elena T.", reputation: 480, tips: 18, badge: "Bronze" }
          ].map((contributor, index) => (
            <div key={index} className="flex items-center gap-4 p-3 bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors">
              <Avatar className="h-12 w-12 border-2 border-primary" />
              <div className="flex-1">
                <h3 className="font-medium flex items-center gap-2">
                  {contributor.name}
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    contributor.badge === "Gold" ? "bg-yellow-100 text-yellow-800" :
                    contributor.badge === "Silver" ? "bg-gray-100 text-gray-800" :
                    "bg-orange-100 text-orange-800"
                  }`}>
                    {contributor.badge}
                  </span>
                </h3>
                <p className="text-sm text-muted-foreground">{contributor.reputation} reputation • {contributor.tips} safety tips</p>
              </div>
            </div>
          ))}
          <Button variant="outline" className="w-full mt-2">View All Contributors</Button>
        </div>
      </CardContent>
    </Card>
  );
}
