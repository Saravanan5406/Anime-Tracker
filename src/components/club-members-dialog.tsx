
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Club } from '@/lib/community-data';
import { getInitials } from '@/lib/utils';

interface ClubMembersDialogProps {
  club: Club;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const INITIAL_MEMBERS_VISIBLE = 3;

export function ClubMembersDialog({ club, isOpen, onOpenChange }: ClubMembersDialogProps) {
  const [visibleMembers, setVisibleMembers] = useState(INITIAL_MEMBERS_VISIBLE);

  const showMoreMembers = () => {
    setVisibleMembers(club.members.length);
  };

  // Reset visible members count when dialog is closed and reopened
  useState(() => {
    if (isOpen) {
      setVisibleMembers(INITIAL_MEMBERS_VISIBLE);
    }
  });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{club.name} Members</DialogTitle>
          <DialogDescription>
            See who is part of the {club.name}.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {club.members.slice(0, visibleMembers).map((member) => (
            <div key={member.uid} className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={member.avatar} alt={member.name} />
                <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
              </Avatar>
              <span className="font-medium">{member.name}</span>
            </div>
          ))}
        </div>
        {club.members.length > visibleMembers && (
          <Button variant="outline" onClick={showMoreMembers}>
            View All {club.members.length} Members
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
