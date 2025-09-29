import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowRight, Users } from "lucide-react";
import type { Group, User } from "@/lib/types";

type GroupListProps = {
  groups: Group[];
  currentUserId: string;
  getUserById: (id: string) => User | undefined;
};

export default function GroupList({ groups, currentUserId, getUserById }: GroupListProps) {
  return (
    <section className="space-y-4">
      <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground">
        <Users className="text-primary" />
        Your Groups
      </h2>
      {groups.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {groups.map((group) => {
            const members = group.members.map(getUserById).filter(Boolean) as User[];
            return (
              <Link href={`/groups/${group.id}`} key={group.id} className="block">
                <Card className="h-full transition-all hover:shadow-md hover:-translate-y-1">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{group.name}</span>
                      <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex -space-x-2 overflow-hidden">
                      {members.map((member) => (
                        <Avatar key={member.id} className="h-8 w-8 border-2 border-background">
                          <AvatarImage src={member.avatarUrl} alt={member.name} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground">You are not part of any groups yet.</p>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
