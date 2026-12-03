import { useState } from 'react';

const SEED_PROJECTS = [
  { id: 'prj_chai', name: 'Chai & Co. Café', status: 'Live', starred: true, domain: 'chaiandco.neptor.link', lastEdited: '2 hours ago', category: 'Restaurant site', thumb: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80' },
  { id: 'prj_dental', name: 'Dr. Mehta Dental', status: 'Live', starred: true, domain: 'drmehtadental.neptor.link', lastEdited: '5 hours ago', category: 'Clinic', thumb: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80' },
  { id: 'prj_aarav', name: 'Aarav Studio', status: 'Draft', starred: false, domain: '', lastEdited: '1 day ago', category: 'Portfolio', thumb: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80' },
  { id: 'prj_fit', name: 'FitPulse Studio', status: 'Live', starred: false, domain: 'fitpulse.neptor.link', lastEdited: '2 days ago', category: 'Landing page', thumb: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80' },
  { id: 'prj_veda', name: 'Veda Organics', status: 'Draft', starred: false, domain: '', lastEdited: '4 days ago', category: 'Store', thumb: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80' },
  { id: 'prj_pixel', name: 'PixelCraft Agency', status: 'Building', starred: true, domain: '', lastEdited: 'Just now', category: 'Landing page', thumb: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80' }
];

export function useProjectStore() {
  const [projects, setProjects] = useState(SEED_PROJECTS);

  const createProject = (name) => {
    const item = {
      id: `prj_${Date.now()}`,
      name: name.slice(0, 36) || 'Untitled Project',
      status: 'Building',
      starred: false,
      domain: '',
      lastEdited: 'Just now',
      category: 'Landing page',
      thumb: SEED_PROJECTS[0].thumb
    };
    setProjects((prev) => [item, ...prev]);
    return item;
  };

  const toggleStar = (id) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, starred: !p.starred } : p)));
  };

  const deleteProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return { projects, createProject, toggleStar, deleteProject };
}
