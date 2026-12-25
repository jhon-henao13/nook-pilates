const MILESTONES = [
  { count: 25, badge: 'Constancia 25', title: '25 clases en Nook' },
  { count: 50, badge: 'Ritmo 50', title: '50 clases en Nook' },
  { count: 100, badge: 'Rincón 100', title: '100 clases en Nook' },
];

export function buildAttendanceWallPosts(member, modality, existingPosts) {
  const nextCount = (member.completedClasses || 0) + 1;
  const created = [];

  if (nextCount === 1) {
    created.push({
      id: `auto_first_${member.id}_${Date.now()}`,
      type: 'milestone',
      memberId: member.id,
      badge: 'Primera clase',
      timeAgo: 'Automático · Hoy',
      text: `¡Bienvenida/o al rincón, ${member.shortName}! Hoy completó su primera clase de ${modality}.`,
      hugs: 1,
      huggedByMe: false,
    });
  }

  const hit = MILESTONES.find((m) => m.count === nextCount);
  const alreadyPosted = hit && existingPosts.some((p) => p.memberId === member.id && p.milestoneCount === hit.count);

  if (hit && !alreadyPosted) {
    created.push({
      id: `auto_m${hit.count}_${member.id}_${Date.now()}`,
      type: 'milestone',
      milestoneCount: hit.count,
      memberId: member.id,
      badge: hit.badge,
      timeAgo: 'Automático · Hoy',
      text: `Nook celebra a ${member.name}: alcanzó ${hit.title} con calma, técnica y constancia.`,
      hugs: 1,
      huggedByMe: false,
    });
  }

  return { nextCount, created };
}