'use client'

import { motion } from 'framer-motion'
import type { IconType } from 'react-icons'
import {
  SiC,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiSpringboot,
  SiHibernate,
  SiReact,
  SiBootstrap,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiGithub,
  SiDocker,
  SiKubernetes,
  SiJenkins,
  SiApachemaven,
  SiGradle,
  SiSwagger,
  SiPostman,
  SiSonarqubeforide,
  SiJunit5,
  SiApachejmeter,
  SiJira,
  SiApache,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { Code2, Layers, Server, Database, Wrench } from 'lucide-react'
import { SKILL_GROUPS } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './reveal'

const ICON_MAP: Record<string, IconType> = {
  'Core Java': FaJava,
  C: SiC,
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  'Spring Boot': SiSpringboot,
  Hibernate: SiHibernate,
  ReactJS: SiReact,
  Bootstrap: SiBootstrap,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Git: SiGit,
  GitHub: SiGithub,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Jenkins: SiJenkins,
  Maven: SiApachemaven,
  Gradle: SiGradle,
  Swagger: SiSwagger,
  Postman: SiPostman,
  SonarQube: SiSonarqubeforide,
  JUnit: SiJunit5,
  JMeter: SiApachejmeter,
  JIRA: SiJira,
  'Apache Tomcat': SiApache,
}

const GROUP_ICONS = [Code2, Layers, Server, Database, Wrench]

export function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          title="Skills & Stack"
          subtitle="Technologies and tools I use to build, test, and ship reliable software."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, gi) => {
            const GroupIcon = GROUP_ICONS[gi % GROUP_ICONS.length]
            const wide = group.title === 'Tools'
            return (
              <Reveal
                key={group.title}
                delay={gi * 0.08}
                className={wide ? 'md:col-span-2 lg:col-span-3' : ''}
              >
                <div className="glass group h-full rounded-2xl p-6 transition-all hover:-translate-y-1 hover:border-secondary/40">
                  <h3 className="mb-5 flex items-center gap-2 font-heading text-lg font-semibold">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 text-secondary">
                      <GroupIcon className="h-5 w-5" />
                    </span>
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill, si) => {
                      const Icon = ICON_MAP[skill]
                      return (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.85 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: si * 0.03 }}
                          whileHover={{ y: -3 }}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card/60 px-3 py-1.5 text-sm text-foreground/90 transition-colors hover:border-secondary hover:text-secondary"
                        >
                          {Icon ? (
                            <Icon className="h-4 w-4 text-secondary" />
                          ) : (
                            <Code2 className="h-4 w-4 text-primary" />
                          )}
                          {skill}
                        </motion.span>
                      )
                    })}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
