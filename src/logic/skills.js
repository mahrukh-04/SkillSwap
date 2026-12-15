export const CATEGORIES = ['Technology', 'Design', 'Business', 'Languages', 'Creative Arts', 'Lifestyle', 'Academics', 'Other']
export const PREDEFINED_SKILLS = [
  ['JavaScript','Technology'],['Python','Technology'],['Web Development','Technology'],['C++','Technology'],['Data Analysis','Technology'],['UI/UX Design','Design'],['Graphic Design','Design'],['Figma','Design'],['Video Editing','Creative Arts'],['Photography','Creative Arts'],['Content Writing','Creative Arts'],['Digital Marketing','Business'],['Public Speaking','Business'],['Project Management','Business'],['English','Languages'],['Urdu','Languages'],['Arabic','Languages'],['Spanish','Languages'],['Cooking','Lifestyle'],['Baking','Lifestyle'],['Mathematics','Academics'],['Physics','Academics']
].map(([name, category]) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g,'-'), name, category, isCustom: false }))
export const normalize = value => String(value || '').trim().toLocaleLowerCase()
export const intersection = (a = [], b = []) => a.filter(x => b.some(y => normalize(y.name) === normalize(x.name)))
export function findMatches(current, users, profiles) {
  const mine = profiles.find(p => p.userId === current.id) || { offeredSkills: [], desiredSkills: [] }
  return users.filter(user => user.id !== current.id).map(user => {
    const theirs = profiles.find(p => p.userId === user.id) || { offeredSkills: [], desiredSkills: [] }
    const theyOffer = intersection(mine.desiredSkills, theirs.offeredSkills)
    const youOffer = intersection(mine.offeredSkills, theirs.desiredSkills)
    if (!theyOffer.length && !youOffer.length) return null
    const reciprocal = theyOffer.length > 0 && youOffer.length > 0
    return { user, profile: theirs, type: reciprocal ? 'Reciprocal' : 'Flexible', theyOffer, youOffer, explanation: reciprocal ? `${user.name} can teach ${theyOffer.map(s=>s.name).join(', ')} and wants to learn ${youOffer.map(s=>s.name).join(', ')} from you.` : theyOffer.length ? `${user.name} can teach you ${theyOffer.map(s=>s.name).join(', ')}. The reverse skill direction is not currently matched.` : `You can teach ${youOffer.map(s=>s.name).join(', ')} to ${user.name}. The reverse skill direction is not currently matched.` }
  }).filter(Boolean).sort((a,b) => Number(b.type === 'Reciprocal') - Number(a.type === 'Reciprocal'))
}
