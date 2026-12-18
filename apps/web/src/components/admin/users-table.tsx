'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PixelBadge, PixelButton, PixelStack, useToast } from '@pxlkit/ui-kit';
import {
  banUser,
  unbanUser,
  type AdminUser,
} from '@/lib/auth-api';
import es from '@/messages/es.json';

type UsersCopy = {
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
  const router = useRouter();
  const { toast } = useToast();
  const [users, setUsers] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);

  useEffect(() => {
    setUsers(initial);
  }, [initial]);

  async function toggleBan(user: AdminUser) {
    setPendingId(user.id);
    setError(null);
    try {
      const updated = user.bannedAt
        ? await unbanUser(accessToken, user.id)
        : await banUser(accessToken, user.id);
      setUsers((list) =>
        list.map((row) => (row.id === updated.id ? updated : row)),
      );
      toast.success(es.toast.savedTitle, es.toast.savedMessage);
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : copy.error;
      setError(message);
      toast.error(es.toast.errorTitle, message);
    } finally {
      setPendingId(null);
    }
  }

  if (users.length === 0) {
    return <p className="font-mono text-sm text-retro-muted">{copy.empty}</p>;
  }

  return (
    <PixelStack gap={3} align="stretch" className="w-full">
      {error ? (
        <p className="font-mono text-sm text-retro-red" role="alert">
          {error}
        </p>
      ) : null}
      <div className="rounded-md border border-retro-border">
        <table className="w-full table-fixed border-collapse text-left">
          <colgroup>
            <col className="w-[40%]" />
            <col className="w-[18%]" />
            <col className="w-[18%]" />
            <col className="w-[24%]" />
          </colgroup>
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
              const busy = pendingId === user.id;
              return (
                <tr
                  key={user.id}
                  className="border-b border-retro-border/60 last:border-b-0"
                >
                  <td className="max-w-0 px-3 py-2 align-middle">
                    <p
                      className="truncate font-mono text-sm text-retro-text"
                      title={user.name}
                    >
                      {user.name}
                    </p>
                    <p
                      className="mt-0.5 truncate font-mono text-[11px] text-retro-muted"
                      title={`@${user.username}`}
                    >
                      @{user.username}
                    </p>
                  </td>
                  <td className="px-3 py-2 align-middle">
                    <PixelBadge
                      tone={user.role === 'admin' ? 'gold' : 'neutral'}
                      size="sm"
                    >
                      {user.role === 'admin' ? copy.roleAdmin : copy.roleUser}
                    </PixelBadge>
                  </td>
                  <td className="px-3 py-2 align-middle">
                    <PixelBadge tone={banned ? 'red' : 'cyan'} size="sm">
                      {banned ? copy.statusBanned : copy.statusActive}
                    </PixelBadge>
                  </td>
                  <td className="px-2 py-2 align-middle">
                    <PixelButton
                      type="button"
                      size="sm"
                      tone={banned ? 'green' : 'neutral'}
                      variant="outline"
                      disabled={isSelf || busy}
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
    </PixelStack>
  );
}
