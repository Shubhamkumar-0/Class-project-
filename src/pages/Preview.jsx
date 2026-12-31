import { useState, createElement } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Video, FileText, ClipboardList, Calendar, Megaphone, Network, Code, Sigma, PanelsTopLeft, GraduationCap, ArrowRightLeft, LogOut, Menu, Bell } from 'lucide-react';
import './preview.css';

const menu = {
  overview: ['Overview', LayoutDashboard],
  classes: ['My classes', BookOpen],
  live: ['Live classroom', Video],
  materials: ['Study materials', FileText],
  assignments: ['Assignments', ClipboardList],
  attendance: ['Attendance', Calendar],
  announcements: ['Announcements', Megaphone],
};
const courses = ['Computer Networks','Database Management','Discrete Mathematics','Web Development'];
const symbols = [Network,Code,Sigma,PanelsTopLeft];
const lessons = [
  ['Introduction and key concepts','Review the core vocabulary and identify the problems this subject helps you solve. Write down two everyday examples.'],
  ['Core principles','Compare the examples from the introduction. Which rules apply to both?'],
  ['Applied examples','Draw a diagram of one example and describe how the parts interact.'],
  ['Practice and recap','Summarize your findings and prepare two questions for your next class.'],
];
const resources = ['OSI model — lecture notes','SQL joins — practice guide','Graph theory — revision sheet'];
const initialTasks = [
  ['Network topology worksheet',courses[0],'Today, 5:00 PM'],
  ['SQL joins practice',courses[1],'Jan 5, 5:00 PM'],
  ['Graph theory problems',courses[2],'Jan 6, 5:00 PM'],
];

export default function Preview() {
  const {role, section='overview', item} = useParams();
  const teacher = role === 'teacher';
  const base = '/preview/'+role+'/';
  const navigate = useNavigate();
  const [search,setSearch] = useState('');
  const [filter,setFilter] = useState('All');
  const [classes,setClasses] = useState(courses);
  const [tasks,setTasks] = useState(initialTasks);
  const [done,setDone] = useState([]);
  const [modal,setModal] = useState('');
  const [open,setOpen] = useState(false);
  const [index,lesson] = (item || '0').split('-').map(Number);
  const current = classes[index] || classes[0];
  const page = Object.hasOwn(menu,section) ? section : 'overview';
  const title = teacher && page==='classes' ? 'Manage classes' : menu[page][0];
  const overview = page==='overview';
  const progress = i => {
    const start = [56,40,75,32][i] || 0;
    const completed = done.filter(x=>x.startsWith(i+'-')).length;
    return Math.round(start + (100-start)*completed/lessons.length);
  };
  const match = name => name.toLowerCase().includes(search.toLowerCase());
  const create = modal==='Create assignment' || modal==='New class';
  function submit(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get('title').trim();
    if (!name) return;
    if (modal==='New class') setClasses([...classes,name]);
    else setTasks([[name,data.get('course'),data.get('date')],...tasks]);
    setModal('');
    setFilter('All');
    setSearch('');
    navigate(base+(modal==='New class'?'classes':'assignments'));
  }
  const banner = <div className="course-banner">
    <div><small>{overview ? teacher?'NEXT LIVE CLASS':'CONTINUE LEARNING':'CS 301'}</small>
      <h2>{current}</h2><p>Prof. A. Sharma · 4 lessons</p>
      <Link className="go" to={base+(teacher?'live':'classes/'+index+'-0')}>{teacher?'Start session':'Resume lesson'} →</Link>
    </div><Network/>
  </div>;
  const cards = <div className="course-grid">
    {classes.map((name,i)=>{
      const CourseIcon = symbols[i%4];
      if (overview ? i>2 : !match(name) || (filter!=='All' && (filter==='Completed')!==(progress(i)===100))) return null;
      return <Link key={i} to={base+'classes/'+i}>
        <div className="cover">{createElement(CourseIcon)}</div>
        <div className="p-4"><small>CS {301+i}</small><h3>{name}</h3>Prof. A. Sharma
          <progress max="100" value={progress(i)}/>{lessons.length} lessons · {progress(i)}%
        </div>
      </Link>;
    })}
    {!overview && <p className="empty">No classes match this view.</p>}
  </div>;
  function table(headers,rows) {
    return <div className="box overflow-auto"><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
  }
  const materials = table(['Resource','Class','Added',''], resources.map((r,i)=>[r,courses[i],'Dec '+(27-i),<button key={r} onClick={()=>setModal(r)}>View ↗</button>]));
  const assignments = table(['Assignment','Class','Deadline','Status',''],tasks.map(([name,c,d],i)=>[name,c,d,<mark key={i}>{i?'Upcoming':'Due today'}</mark>,<button key={name} onClick={()=>setModal(name)}>{teacher?'Review':'Open'}</button>]));
  const outline = <div className="box"><h3>{lesson===undefined?'Course content':'Lesson outline'}</h3>
    {lessons.map(([name],i)=><Link className="line" key={name} to={base+'classes/'+index+'-'+i}>{done.includes(index+'-'+i)?'✓':'▷'} Module {i+1} · {name} ›</Link>)}</div>;
  return <div className="preview">
    <aside className={open?'shown':''}>
      <Link className="brand" to="/"><GraduationCap/>Remote Classroom</Link>
      <Link className="switch" to={teacher?'/preview/student':'/preview/teacher'}>{teacher?'Teacher':'Student'} workspace <ArrowRightLeft/></Link>
      <small>WORKSPACE</small>
      {Object.entries(menu).map(([key,[label,Icon]])=><Link key={key} onClick={()=>{setOpen(false);setSearch('');setFilter('All')}} className={key===page?'selected':''} to={base+key}>{createElement(Icon)}{teacher&&key==='classes'?'Manage classes':label}</Link>)}
      <Link className="mt-auto" to="/"><LogOut/>Back to website</Link><small>Prototype · Sample data</small>
    </aside>
    <div className="min-w-0">
      <header><button className="md:hidden" onClick={()=>setOpen(!open)} aria-label="Menu"><Menu/></button>
        <b>{title}</b><input aria-label="Search classes" placeholder="Search classes…" value={search} onChange={e=>{setSearch(e.target.value);setFilter('All');if(page!=='classes'||item) navigate(base+'classes')}}/>
        <Link aria-label="Announcements" to={base+'announcements'}><Bell/></Link><Link className="avatar" to="/login">{teacher?'AS':'SK'}</Link>
      </header>
      <main>
        <div className="row">
          <h1>{overview?'Good afternoon, '+(teacher?'Professor.':'Shubham.'):item?current:title}</h1>
          {teacher && (overview || page==='classes'||page==='assignments') && <button className="go" onClick={()=>setModal(page==='assignments'?'Create assignment':'New class')}>+ {page==='assignments'?'Create assignment':'New class'}</button>}
          {item && <Link to={base+'classes'+(lesson===undefined?'':'/'+index)}>Back to {lesson===undefined?'classes':'class'}</Link>}
        </div>
        {overview && <>
          <p>Here’s what’s happening in your {teacher?'classes':'learning'} today.</p>
          {teacher && <div className="numbers">{['Total classes','Students enrolled','Submissions to review'].map((n,i)=><div key={n} className="box">{n}<h2>{[classes.length,96,12][i]}</h2></div>)}</div>}
          <div className="columns"><section>{banner}
            <div className="row"><h3>{teacher?'Your teaching activity':'Your classes'}</h3><Link to={base+'classes'}>All classes →</Link></div>
            {teacher?table(['Class','Students','Action'],classes.map((c,i)=>[c,[32,20,25,19][i]||0,<Link key={i} to={base+'classes/'+i}>Open ›</Link>])):cards}
            <h3 className="my-4">{teacher?'Submission queue':'Latest resources'}</h3>{teacher?assignments:materials}
          </section>
          <section>
            <div className="box"><div className="row"><h3>Class schedule</h3>Dec 29 – Jan 4</div>
              <div className="week">{['M','T','W','T','F','S','S'].map((d,i)=><span key={i}>{d}<br/>{[29,30,31,1,2,3,4][i]}</span>)}</div>
              {courses.slice(0,2).map((c,i)=><Link key={c} className="line" to={base+'live'}>{i?'2:00 PM':'10:00 AM'} · {c}</Link>)}
              <Link to={base+'live'}>View live classroom →</Link>
            </div>
            <div className="box"><h3>{teacher?'Quick actions':'Coming due'}</h3>
              {teacher?<><button className="line" onClick={()=>setModal('Create assignment')}>Create assignment</button><Link className="line" to={base+'materials'}>Study materials</Link></>:tasks.slice(0,3).map(([name],i)=><Link className="line" key={i} to={base+'assignments'}>{name} ›</Link>)}
            </div>
            <Link className="box flex items-center gap-4" to={base+'attendance'}><b className="circle">92%</b>Attendance · View record →</Link>
          </section></div>
        </>}
        {page==='classes' && !item && <>
          <p>{teacher?'Organize your classes and learning resources.':'Resume your enrolled classes and continue learning.'}</p>
          <div className="flex gap-2 my-5">{['All','In progress','Completed'].map(f=><button className={filter===f?'go':''} key={f} onClick={()=>setFilter(f)}>{f}</button>)}</div>{cards}
        </>}
        {page==='classes' && item && lesson===undefined && <>{banner}<div className="columns">{outline}<div className="box"><h3>Your learning resources</h3>
          <Link className="line" to={base+'materials'}>Study materials ›</Link><Link className="line" to={base+'assignments'}>Assignments ›</Link></div></div></>}
        {page==='classes' && lessons[lesson] && <div className="columns"><div className="box">
          <article className="cover"><small>SAMPLE LESSON {lesson+1}</small><h2>{lessons[lesson][0]}</h2>{lessons[lesson][1]}</article>
          <div className="row"><Link to={base+'classes/'+index+(lesson?'-'+(lesson-1):'')}>Previous</Link>
            <button className="go" onClick={()=>{if(!done.includes(item)) setDone([...done,item]);navigate(base+'classes/'+index+(lesson<3?'-'+(lesson+1):''))}}>Mark complete ✓</button></div>
        </div>{outline}</div>}
        {page==='live' && <><h3 className="my-5">Upcoming sessions</h3>{table(['Class','Time','Status',''],courses.slice(0,2).map((c,i)=>[c,i?'Today, 2:00 PM':'Today, 10:00 AM','Scheduled',<button key={i} className="go" onClick={()=>setModal(c)}>Join classroom</button>]))}</>}
        {page==='materials' && materials}
        {page==='assignments' && assignments}
        {page==='attendance' && <><div className="numbers">{['Overall attendance','Classes attended','Classes missed'].map((n,i)=><div key={n} className="box">{n}<h2>{['92%',23,2][i]}</h2></div>)}</div>
          {table(['Class','Attended','Total','Status'],courses.map((c,i)=>[c,[7,6,5,5][i],[8,6,6,5][i],'On track']))}</>}
        {page==='announcements' && <div className="box"><h3>January class timetable</h3>The updated timetable will be discussed in the next class.<hr className="my-6"/><h3>Assignment submission reminder</h3>Please submit your work before the listed deadline.</div>}
      </main>
    </div>
    {modal && <div className="overlay" onClick={()=>setModal('')}><form role="dialog" aria-label={modal} className="box" onClick={e=>e.stopPropagation()} onSubmit={submit}>
      <h3>{modal}</h3>
      {create?<><label>Title<input name="title" required/></label>
        {modal==='Create assignment' && <><label>Class<select name="course">{classes.map(c=><option key={c}>{c}</option>)}</select></label><label>Due date<input name="date" type="date" required/></label></>}
      </>:<p>{tasks.find(t=>t[0]===modal)?.slice(1).join(' · ')}<br/>This is a sample preview. <Link to="/login">Sign in to access your classroom.</Link></p>}
      <div className="row"><button type="button" onClick={()=>setModal('')}>{create?'Cancel':'Close'}</button>{create&&<button className="go">{modal}</button>}</div>
    </form></div>}
  </div>;
}
