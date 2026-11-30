// Update this file before publishing. Leave unknown fields blank to hide their links.
export const profile = {
  firstName: 'Thaw',
  lastName: 'Zin Oo',
  role: 'DEVELOPER',
  location: 'Bangkok, Thailand',
  email: 'thawzinoo0070@gmail.com',
  phone: '+66961193372', // also used for WhatsApp
  instagram: 'https://www.instagram.com/thawzinoo__?knvt=Njkxd2JjNzV5aXN1&utm_source=qr',
  instagramQr: 'instagram-qr.jpg',
  github: '', // full https://github.com/... URL
  linkedin: '', // full https://www.linkedin.com/in/... URL
  photo: 'profile.jpg',
  resume: '', // put your PDF in public/ and enter 'resume.pdf'
  intro: 'I enjoy building thoughtful, responsive digital experiences for the web and mobile, turning ideas into interfaces that are simple to use.',
  about: 'I’m developing my skills in frontend and mobile development, with a focus on React, React Native and practical projects. I enjoy breaking down problems, experimenting with interfaces, and learning how to turn an idea into a working application.',
};

export const skills = [
  { title: 'Frontend', description: 'Responsive interfaces, reusable components, state and interaction.', tools: ['React', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Mobile', description: 'Cross-platform app development and mobile-first user experiences.', tools: ['React Native', 'Expo', 'TypeScript', 'Expo Router'] },
  { title: 'Tools & workflow', description: 'Design, version control and learning backend integration.', tools: ['Git', 'GitHub', 'Figma', 'Supabase'] },
];

export const projects = [
  { id: 'geargo', number: '01', name: 'GearGo', category: 'Mobile application · Academic project', description: 'An Android-first sports and outdoor equipment rental app concept, designed around browsing gear, rental bookings and a simple admin experience.', stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'], status: 'Academic project', url: '', artwork: 'gear', detail: 'The project scope includes authentication, an equipment catalogue, rental booking and history, and admin management. The visual here is a concept illustration, not an actual app screenshot.' },
  { id: 'react-labs', number: '02', name: 'React UI Lab', category: 'Frontend · Learning project', description: 'A collection of React practice exercises exploring reusable components, dynamic lists, controlled forms and state management.', stack: ['React', 'JavaScript', 'CSS'], status: 'Learning project', url: '', artwork: 'web', detail: 'A learning showcase covering props, useState, rendering lists with stable keys and handling controlled inputs. The illustration is a stylized representation of the concepts.' },
  { id: 'mobile-labs', number: '03', name: 'Mobile UI Lab', category: 'Mobile · Learning project', description: 'React Native practice interfaces for contact lists, product catalogues and grouped messages, exploring mobile layouts and list rendering.', stack: ['React Native', 'Expo', 'FlatList', 'SectionList'], status: 'Learning project', url: '', artwork: 'mobile', detail: 'Practice exercises exploring scrollable interfaces, two-column catalogues, grouped content and efficient list rendering. The illustration is a concept, not an actual screenshot.' },
];
