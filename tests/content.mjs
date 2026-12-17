import test from 'node:test'
import assert from 'node:assert/strict'
import {projects,core,tools,groups,jobs} from '../src/data.ts'
test('all diagram and filter entries have a logo and a valid HTTPS target',()=>{
for(const name of [...core,...Object.values(groups).flat(),...projects.flatMap(p=>p.flow)]){
const [icon,site,usage]=tools[name]
assert(icon && usage)
assert.equal(new URL('https://'+site).protocol,'https:')
}})
test('unique case study routes and repository slugs',()=>{
for(const key of ['id','repo'])assert.equal(new Set(projects.map(p=>p[key])).size,projects.length)
assert(jobs.at(-1).role.includes('Intern'))
})
