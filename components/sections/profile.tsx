'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BookOpen, Boxes, BrainCircuit, Code2, GraduationCap, Heart, Lightbulb, Milestone, Target, UserRound } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { portfolio } from '@/config/portfolio'
import { journey } from '@/data/timeline'
import { skillGroups, skills } from '@/data/skills'
import { SectionHeading } from '@/components/ui/primitives'
import { Filters } from '@/components/ui/filters'
import { SafeImage } from '@/components/ui/media'

const aboutIcons = [UserRound, Boxes, BookOpen, Target, Heart]
const skillIcons = [Code2, BrainCircuit, Boxes, Lightbulb, Code2]

export function About() {
  const reduced = useReducedMotion()
  return <section id="about" className="section shell">
    <SectionHeading label="Background" title="About Me" icon={<UserRound size={16} aria-hidden />} />
    <div className="about-grid">
      <article className="education-card">
        {portfolio.portrait && <SafeImage src={portfolio.portrait} alt={`Portrait of ${portfolio.name}`} width={420} height={420} sizes="(max-width: 700px) 90vw, 340px" />}
        <GraduationCap aria-hidden size={29} />
        <h3>{portfolio.education.degree}</h3>
        <p>{portfolio.education.college}</p>
        <p className="eyebrow">Expected graduation / {portfolio.education.graduation}</p>
        {portfolio.education.coursework.length > 0 && <ul className="tags">{portfolio.education.coursework.map(course => <li key={course}>{course}</li>)}</ul>}
      </article>
      {portfolio.about.map((card, index) => {
        const Icon = aboutIcons[index] ?? Lightbulb
        return <m.article className="panel about-card" key={card.title} initial={false} whileHover={reduced ? undefined : { y: -2 }}><Icon aria-hidden size={19} /><h3>{card.title}</h3><p>{card.text}</p></m.article>
      })}
    </div>
  </section>
}

export function Skills() {
  const [category, setCategory] = useState('All')
  const shown = category === 'All' ? skillGroups : skillGroups.filter(group => group.name === category)
  return <section className="section shell" id="skills">
    <SectionHeading label="Technical toolkit" title="Skills" icon={<Code2 size={16} aria-hidden />} description="Technologies used in documented projects and topics I plan to develop." />
    <Filters items={['All', ...skillGroups.map(group => group.name)]} selected={category} onSelect={setCategory} label="Filter skills by category" />
    <div className="skill-grid">{shown.map(group => {
      const Icon = skillIcons[skillGroups.indexOf(group)]
      return <article className="panel skill-card" key={group.name}><h3><Icon size={20} aria-hidden />{group.name}</h3>
        <ul>{skills.filter(skill => skill.category === group.name).map(skill => <li key={skill.name}><span>{skill.source ? <Link href={skill.source}>{skill.name}</Link> : skill.name}</span><span className="skill-status" title={skill.source ? skill.status : 'Proposed learning inventory'}>{skill.source ? skill.status : 'Proposed'}</span></li>)}</ul>
      </article>
    })}</div>
  </section>
}

export function Journey() {
  const reduced = useReducedMotion()
  return <section id="journey" className="section shell">
    <SectionHeading label="Education and milestones" title="My Journey" icon={<Milestone size={16} aria-hidden />} />
    <ol className="timeline">{journey.map((item, index) => <m.li key={item.title} initial={reduced ? false : { y: 8 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ delay: Math.min(index, 3) * 0.06 }}><span className="timeline-node" aria-hidden /><p className="eyebrow">{item.phase}{item.date ? ` / ${item.date}` : ''}</p><h3>{item.link ? <Link href={item.link}>{item.title}</Link> : item.title}</h3><p>{item.detail}</p></m.li>)}</ol>
  </section>
}
