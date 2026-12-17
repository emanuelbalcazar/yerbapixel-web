'use client';

import { useState } from 'react';
import { PixelBadge, PixelButton, PixelStack } from '@pxlkit/ui-kit';
import {
  banUser,
  unbanUser,
  type AdminUser,
} from '@/lib/auth-api';

type UsersCopy = {
  usersTitle: string;
  usersSubtitle: string;
  colUser: string;
  colRole: string;
  roleAdmin: string;
  roleUser: string;
  colStatus: string;
  colActions: string;
  statusActive: string;
  statusBanned: string;
  ban: string;
  unban: string;
  empty: string;
  error: string;
};

type UsersTableProps = {
  copy: UsersCopy;
  initial: AdminUser[];
  accessToken: string;
  currentUserId: string;
};

export function UsersTable({
  copy,
  initial,
  accessToken,
  currentUserId,
}: UsersTableProps) {
  const [users, setUsers] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);

  async function toggleBan(user: AdminUser) {
    setPendingId(user.id);
    setError(null);
    try {
      const updated = user.bannedAt
        ? await unbanUser(accessToken, user.id)
        : await banUser(accessToken, user.id);
      setUsers((list) => list.map((row) => (row.id === updated.id ? updated : row)));
    } catch (err) {
      setError(err instanceof Error ? err.message : copy.error);
    } finally {
      setPendingId(null);
    }
  }

  return (
    <PixelStack gap={4} align="stretch" className="w-full">
      <div>
        <h1 className="font-pixel text-lg text-retro-text">{copy.usersTitle}</h1>
        <p className="mt-1 font-mono text-sm text-retro-muted">{copy.usersSubtitle}</p>
      </div>

      {users.length === 0 ? (
        <p className="font-mono text-sm text-retro-muted">{copy.empty}</p>
      ) : (
        <div className="overflow-x-auto rounded-md border border-retro-border">
          <table className="w-full min-w-[32rem] border-collapse text-left">
            <thead className="border-b border-retro-border bg-retro-surface">
              <tr className="font-mono text-xs uppercase tracking-wide text-retro-muted">
                <th className="px-3 py-2 font-normal">{copy.colUser}</th>
                <th className="px-3 py-2 font-normal">{copy.colRole}</th>
                <th className="px-3 py-2 font-normal">{copy.colStatus}</th>
                <th className="px-3 py-2 font-normal">{copy.colActions}</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const banned = Boolean(user.bannedAt);
                const isSelf = user.id === currentUserId;
                return (
                  <tr
                    key={user.id}
                    className="border-b border-retro-border/60 last:border-0"
                  >
                    <td className="px-3 py-3">
                      <div className="font-mono text-sm text-retro-text">
                        {user.name}
                      </div>
                      <div className="font-mono text-xs text-retro-muted">
                        @{user.username}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <PixelBadge tone="gold" size="sm">
                        {user.role === 'admin' ? copy.roleAdmin : copy.roleUser}
                      </PixelBadge>
                    </td>
                    <td className="px-3 py-3">
                      <PixelBadge tone={banned ? 'red' : 'cyan'} size="sm">
                        {banned ? copy.statusBanned : copy.statusActive}
                      </PixelBadge>
                    </td>
                    <td className="px-3 py-3">
                      <PixelButton
                        type="button"
                        size="sm"
                        tone={banned ? 'green' : 'neutral'}
                        variant="outline"
                        disabled={isSelf || pendingId === user.id}
                        onClick={() => void toggleBan(user)}
                      >
                        {banned ? copy.unban : copy.ban}
                      </PixelButton>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {error ? (
        <p className="font-mono text-sm text-retro-red" role="alert">
          {error}
        </p>
      ) : null}
    </PixelStack>
  );
}
