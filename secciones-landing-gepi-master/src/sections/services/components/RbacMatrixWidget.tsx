import { useState } from 'react';
import type {
  RbacMatrixSeed,
  RbacRoleId,
} from '../../../data/problemServices';

export interface RbacMatrixWidgetProps {
  readonly data: RbacMatrixSeed;
}

type RolePermissionMap = Record<RbacRoleId, Record<string, boolean>>;

function buildInitialPermissions(data: RbacMatrixSeed): RolePermissionMap {
  const map: RolePermissionMap = {
    direccion: {},
    taller: {},
    admin: {},
  };

  for (const role of data.roles) {
    const items = data.permissionsByRole[role.id];
    const roleState: Record<string, boolean> = {};
    for (const item of items) {
      roleState[item.id] = item.initialEnabled;
    }
    map[role.id] = roleState;
  }

  return map;
}

export function RbacMatrixWidget({ data }: RbacMatrixWidgetProps) {
  const [activeRole, setActiveRole] = useState<RbacRoleId>(data.roles[0].id);
  const [permissions, setPermissions] = useState<RolePermissionMap>(() =>
    buildInitialPermissions(data),
  );
  const [auditText, setAuditText] = useState<string>(data.initialAuditText);

  const activeItems = data.permissionsByRole[activeRole];

  const handleTogglePermission = (permissionId: string) => {
    setPermissions((previous) => ({
      ...previous,
      [activeRole]: {
        ...previous[activeRole],
        [permissionId]: !previous[activeRole][permissionId],
      },
    }));

    const now = new Date().toLocaleTimeString('es-AR', { hour12: false });
    setAuditText(`Auditado ${now} · Permiso actualizado en rol "${activeRole}"`);
  };

  return (
    <div className="min-w-0 overflow-hidden rounded-md border border-hairline-dark bg-carbon-elevated forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-hairline-dark px-4 py-3 forced-colors:border-[CanvasText]">
        <span className="min-w-0 break-words font-mono text-xs font-semibold text-ink-on-dark">
          {data.title}
        </span>

        <div
          role="group"
          aria-label={data.roleTabsAriaLabel}
          className="flex flex-wrap gap-1 font-mono text-[11px]"
        >
          {data.roles.map((role) => {
            const isSelected = role.id === activeRole;
            return (
              <button
                key={role.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveRole(role.id)}
                className={[
                  'rounded-xs px-2 py-0.5 transition-colors duration-fast ease-mechanical',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent-dark',
                  isSelected
                    ? 'bg-accent-dark font-semibold text-carbon forced-colors:border forced-colors:border-[Highlight] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]'
                    : 'border border-hairline-dark text-ink-on-dark-muted pointer-fine:hover:text-ink-on-dark forced-colors:border-[ButtonBorder] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]',
                ].join(' ')}
              >
                {role.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="divide-y divide-hairline-dark p-4 forced-colors:divide-[CanvasText]">
        {activeItems.map((item) => {
          const isEnabled = Boolean(permissions[activeRole][item.id]);
          const statusLabel = isEnabled
            ? data.allowedBadgeLabel
            : data.blockedBadgeLabel;

          return (
            <div
              key={item.id}
              className="flex min-w-0 flex-wrap items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
            >
              <span className="min-w-0 flex-1 break-words text-xs text-ink-on-dark">
                {item.label}
              </span>
              <button
                type="button"
                aria-pressed={isEnabled}
                aria-label={`${item.label}: ${statusLabel}`}
                onClick={() => handleTogglePermission(item.id)}
                className={[
                  'shrink-0 rounded-xs border px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors duration-fast ease-mechanical',
                  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-accent-dark',
                  isEnabled
                    ? 'border-accent-dark bg-accent-dark/15 text-accent-dark forced-colors:border-[Highlight] forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]'
                    : 'border-hairline-dark bg-carbon text-ink-on-dark-muted forced-colors:border-[ButtonBorder] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText]',
                ].join(' ')}
              >
                {statusLabel}
              </button>
            </div>
          );
        })}
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="border-t border-hairline-dark bg-carbon px-4 py-2.5 font-mono text-[11px] text-ink-on-dark-muted forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]"
      >
        {auditText}
      </div>
    </div>
  );
}
