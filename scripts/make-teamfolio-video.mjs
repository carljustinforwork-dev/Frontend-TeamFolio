import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import ffmpegPath from 'ffmpeg-static';

const exec = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const framesDir = path.join(root, 'video-frames');
const outDir = path.join(root, 'public', 'video');
await fs.rm(framesDir, { recursive: true, force: true });
await fs.mkdir(framesDir, { recursive: true });
await fs.mkdir(outDir, { recursive: true });

const W = 1920, H = 1080;
const navy = '#111827', blue = '#2563EB', mint = '#DDF7EE', ink = '#0F172A', soft = '#F6F8FB', coral = '#FF7A59';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const text = (s, x, y, size, fill=ink, weight=500, anchor='start') => `<text x="${x}" y="${y}" fill="${fill}" font-family="Arial, sans-serif" font-size="${size}px" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`;
const pill = (label,x,y,w,fill=blue) => `<rect x="${x}" y="${y}" width="${w}" height="44" rx="22" fill="${fill}"/><text x="${x+w/2}" y="${y+29}" fill="white" font-family="Arial, sans-serif" font-size="18px" font-weight="700" text-anchor="middle">${esc(label)}</text>`;
const card = (x,y,w,h,fill='#fff',stroke='#E5EAF2') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const chrome = (title, subtitle) => `<rect width="${W}" height="${H}" fill="${soft}"/><rect x="70" y="55" width="1780" height="970" rx="28" fill="white" stroke="#E5EAF2" stroke-width="2"/><rect x="70" y="55" width="1780" height="86" rx="28" fill="${navy}"/><circle cx="110" cy="98" r="13" fill="${coral}"/><circle cx="148" cy="98" r="13" fill="#FACC15"/><circle cx="186" cy="98" r="13" fill="#4ADE80"/>${text('TEAMFOLIO',245,108,28,'white',800)}${text(title,115,205,52,ink,800)}${text(subtitle,115,250,24,'#64748B',500)}`;
const scene = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`;

const scenes = [
  {dur:18, file:'01-welcome.svg', svg:scene(`<rect width="${W}" height="${H}" fill="${navy}"/><circle cx="1570" cy="190" r="310" fill="${blue}" opacity=".25"/><circle cx="1680" cy="900" r="440" fill="${coral}" opacity=".12"/>${text('TEAMFOLIO',150,155,30,'#93C5FD',800)}${text('Make teamwork visible.',150,350,88,'white',800)}${text('A simple workspace for academic projects —',150,470,34,'#CBD5E1',500)}${text('from first idea to final report.',150,520,34,'#CBD5E1',500)}${pill('WATCH THE 2-MINUTE TOUR',150,620,340,blue)}${card(1150,310,510,370,'#1F2937','#334155')}${text('One shared place',1410,390,28,'white',700,'middle')}${text('Plan  ·  Submit  ·  Review',1410,485,34,'#93C5FD',700,'middle')}${text('Keep every contribution moving.',1410,555,24,'#CBD5E1',500,'middle')}`)},
  {dur:24, file:'02-start.svg', svg:scene(`${chrome('Start with the right setup','Create an account, choose your role, and join the workspace.')}${card(115,310,520,490,mint,'#BFEBDD')}${text('01',165,385,22,blue,800)}${text('Choose your role',165,445,38,ink,800)}${text('Student, leader, or professor.',165,500,24,'#475569',500)}${pill('SELECT ROLE',165,590,185,blue)}${card(700,310,520,490,'#EFF6FF','#BFDBFE')}${text('02',750,385,22,blue,800)}${text('Join a project',750,445,38,ink,800)}${text('Use an invite code or link.',750,500,24,'#475569',500)}${pill('JOIN PROJECT',750,590,200,coral)}${card(1285,310,500,490,'#FFF7ED','#FED7AA')}${text('03',1335,385,22,blue,800)}${text('Complete your profile',1335,445,38,ink,800)}${text('Add the context your team needs.',1335,500,24,'#475569',500)}${pill('CONTINUE',1335,590,170,blue)}`)},
  {dur:28, file:'03-plan.svg', svg:scene(`${chrome('Plan the work','Turn a big assignment into visible milestones.')}${card(115,310,1660,590,'#FBFDFF')}${text('Sustainable Cities',165,390,34,ink,800)}${text('Team workspace  ·  4 members',165,432,20,'#64748B',500)}${pill('NEW MILESTONE',1460,355,250,blue)}${card(165,500,450,270,mint,'#BFEBDD')}${text('Research & framing',205,570,28,ink,700)}${text('Due in 5 days',205,615,20,'#475569',500)}${pill('IN PROGRESS',205,670,170,blue)}${card(680,500,450,270,'#EFF6FF','#BFDBFE')}${text('Prototype review',720,570,28,ink,700)}${text('Due in 12 days',720,615,20,'#475569',500)}${pill('UP NEXT',720,670,140,coral)}${card(1195,500,450,270,'#FFF7ED','#FED7AA')}${text('Final presentation',1235,570,28,ink,700)}${text('Due in 21 days',1235,615,20,'#475569',500)}${pill('PLANNED',1235,670,130,'#64748B')}`)},
  {dur:30, file:'04-submit.svg', svg:scene(`${chrome('Submit with context','Upload work, add links, and keep drafts safe until they are ready.')}${card(115,315,780,560,'#FBFDFF')}${text('Research & framing',170,390,34,ink,800)}${text('Milestone 01  ·  Team submission',170,435,20,'#64748B',500)}${card(170,505,670,120,'#EFF6FF','#BFDBFE')}${text('Drop files here or browse',505,565,27,blue,700,'middle')}${text('PDF, DOCX, PPTX up to 25 MB',505,605,18,'#64748B',500,'middle')}${pill('SAVE DRAFT',170,700,175,'#64748B')}${pill('SUBMIT FOR REVIEW',385,700,260,blue)}${card(965,315,810,560,mint,'#BFEBDD')}${text('A clear handoff',1020,390,34,ink,800)}${text('Every submission carries its status,',1020,455,24,'#475569',500)}${text('owner, timestamp, and next action.',1020,492,24,'#475569',500)}${text('01',1030,610,54,blue,800)}${text('Draft',1135,600,26,ink,700)}${text('02',1295,610,54,blue,800)}${text('Review',1400,600,26,ink,700)}${text('03',1570,610,54,blue,800)}${text('Done',1675,600,26,ink,700)}`)},
  {dur:28, file:'05-review.svg', svg:scene(`${chrome('Review without guesswork','Leaders can approve, request changes, and keep feedback attached to the work.')}${card(115,315,1660,590,'#FBFDFF')}${text('Review queue',165,390,34,ink,800)}${text('3 submissions waiting',165,430,20,'#64748B',500)}${card(165,485,960,100,'white','#E5EAF2')}${pill('NEEDS REVIEW',205,515,185,coral)}${text('Research & framing',425,550,28,ink,700)}${text('Submitted by Alex · 2h ago',425,585,19,'#64748B',500)}${card(165,615,960,100,'white','#E5EAF2')}${pill('APPROVED',205,645,150,'#16A34A')}${text('Interview synthesis',390,680,28,ink,700)}${text('Submitted by Maya · yesterday',390,715,19,'#64748B',500)}${card(1190,485,450,230,mint,'#BFEBDD')}${text('Feedback stays',1415,555,28,ink,800,'middle')}${text('with the milestone.',1415,600,28,blue,800,'middle')}${pill('OPEN REVIEW',1315,645,205,blue)}`)},
  {dur:24, file:'06-report.svg', svg:scene(`${chrome('See the whole contribution story','Professors get a clear picture of progress, ownership, and outcomes.')}${card(115,315,1660,590,'#FBFDFF')}${text('Contribution dashboard',165,390,34,ink,800)}${text('Sustainable Cities  ·  Spring 2026',165,430,20,'#64748B',500)}${card(165,500,420,250,mint,'#BFEBDD')}${text('86%',375,600,72,blue,800,'middle')}${text('project progress',375,655,22,ink,700,'middle')}${card(640,500,420,250,'#EFF6FF','#BFDBFE')}${text('24',850,600,72,coral,800,'middle')}${text('contributions logged',850,655,22,ink,700,'middle')}${card(1115,500,530,250,'#FFF7ED','#FED7AA')}${text('Final report ready',1380,590,32,ink,800,'middle')}${text('Export CSV  ·  Print to PDF',1380,645,22,'#475569',500,'middle')}${pill('VIEW REPORT',1290,680,180,blue)}`)},
  {dur:18, file:'07-close.svg', svg:scene(`<rect width="${W}" height="${H}" fill="${mint}"/><circle cx="1700" cy="180" r="240" fill="${blue}" opacity=".12"/>${text('TEAMFOLIO',150,165,30,blue,800)}${text('From scattered tasks',150,355,70,ink,800)}${text('to a shared story of progress.',150,445,70,blue,800)}${text('Plan clearly. Contribute visibly. Finish together.',150,560,30,'#475569',500)}${pill('START YOUR TEAMFOLIO',150,680,310,blue)}${text('teamfolio · a better way to work together',150,865,22,'#64748B',500)}`)}
];

for (const [i, s] of scenes.entries()) {
  const svgPath = path.join(framesDir, s.file);
  const pngPath = path.join(framesDir, s.file.replace('.svg','.png'));
  await fs.writeFile(svgPath, s.svg, 'utf8');
  await sharp(Buffer.from(s.svg)).png().toFile(pngPath);
}

const concat = scenes.map(s => `file '${path.join(framesDir, s.file.replace('.svg','.png')).replaceAll('\\','/')}'\nduration ${s.dur}`).join('\n') + `\nfile '${path.join(framesDir, scenes.at(-1).file.replace('.svg','.png')).replaceAll('\\','/')}'`;
await fs.writeFile(path.join(framesDir,'concat.txt'), concat, 'utf8');
const tempMp4 = 'C:\\Windows\\Temp\\teamfolio-explainer.mp4';
const mp4Path = path.join(outDir,'teamfolio-explainer.mp4');
await exec(ffmpegPath, ['-y','-f','concat','-safe','0','-i',path.join(framesDir,'concat.txt'),'-t','180','-vf','scale=1280:720,format=yuv420p','-r','24','-c:v','libx264','-preset','ultrafast','-crf','23','-movflags','+faststart',tempMp4], {timeout: 240000});
await fs.copyFile(tempMp4, mp4Path);
console.log(mp4Path);
