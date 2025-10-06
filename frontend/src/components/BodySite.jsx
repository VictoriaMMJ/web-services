import Blog from './Blog.jsx';
import Sidebar from './SideBar.jsx';
import { PERSONAGE_DATA } from '../api/mock_folder.js';
import { USER_DATA } from '../api/mock_folder.js';
export default function BodySite() {

  const p = PERSONAGE_DATA.find((p) => p.id == 1);
  const u = USER_DATA.find((u) => u.id == 1);
  // tijdelijk 1 specifieke personage/user meegeven

  return (
    <main className='grid grid-cols-2'>
      <section>
        <Blog personage={p} user={u} />
      </section>

      <aside className='w-full lg:w-1/3 right'>
        <Sidebar userid={u.id} />
      </aside>
    </main>
  );
}