// Generate consistent colors for avatar based on first letter
export function getAvatarColor(letter: string): string {
  const colors = [
    'bg-red-500',
    'bg-orange-500', 
    'bg-amber-500',
    'bg-yellow-500',
    'bg-lime-500',
    'bg-green-500',
    'bg-emerald-500',
    'bg-teal-500',
    'bg-cyan-500',
    'bg-sky-500',
    'bg-blue-500',
    'bg-indigo-500',
    'bg-violet-500',
    'bg-purple-500',
    'bg-fuchsia-500',
    'bg-pink-500',
    'bg-rose-500',
    'bg-gray-500',
    'bg-slate-500',
    'bg-zinc-500',
    'bg-neutral-500',
    'bg-stone-500',
    'bg-red-600',
    'bg-orange-600',
    'bg-amber-600',
    'bg-yellow-600'
  ];
  
  // Use char code to get consistent color for same letter
  const charCode = letter.toUpperCase().charCodeAt(0);
  const index = charCode % colors.length;
  
  return colors[index];
}