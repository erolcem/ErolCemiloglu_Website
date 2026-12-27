import Link from 'next/link'
import { createPublicClient } from '@/lib/supabase'

export const revalidate = 60

export default async function SkillsBento() {
  const supabase = createPublicClient()

  const { data: skills, error } = await supabase
    .from('skills')
    .select('*')
    .eq('is_public', true)
    .order('id', { ascending: true })

  // Throwing keeps the last good copy of the page online; rendering would
  // replace it with an empty one.
  if (error) throw new Error(`Could not read skills: ${error.message}`)

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-24">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          Skills &amp; Tools
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[180px] gap-4">
          {(skills ?? []).map((skill) => (
            <div
              key={skill.id}
              className={`
                group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 transition-all duration-500
                hover:border-purple-500/50 hover:bg-neutral-800 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]
                ${skill.is_wide ? 'md:col-span-2' : 'md:col-span-1'}
              `}
            >
              {skill.image_path && (
                <img
                  src={skill.image_path}
                  className="absolute -right-1 -bottom-8 w-64 h-64 object-contain opacity-80 grayscale group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-500"
                />
              )}

              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-purple-400 mb-2 block tracking-wider uppercase">{skill.category}</span>
                  <h3 className="text-3xl font-bold text-gray-100 group-hover:text-white transition-colors">{skill.title}</h3>
                </div>

                {skill.link && (
                  <Link
                    href={skill.link}
                    target="_blank"
                    className="self-start inline-flex items-center text-xs font-bold text-neutral-500 uppercase tracking-widest group-hover:text-purple-400 transition-colors mt-4"
                  >
                    Evidence
                    <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
