import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarCheck, Check, ClipboardList, GraduationCap, Video } from 'lucide-react';
import './landing.css';

const features = [
  [<Video key="live" />, 'Live learning'],
  [<BookOpen key="books" />, 'Course resources'],
  [<ClipboardList key="tasks" />, 'Timely feedback'],
  [<CalendarCheck key="calendar" />, 'Attendance & progress'],
];

export default function Index() {
  return <div className="landing">
    <nav>
      <b className="brand"><GraduationCap />Remote Classroom</b>
      <div className="hidden lg:flex gap-7">
        <a href="#learning">How it works</a>
        <Link to="/preview/student">For students</Link>
        <Link to="/preview/teacher">For teachers</Link>
      </div>
      <div className="flex gap-3">
        <Link className="action" to="/login">Sign in</Link>
        <Link className="action dark" to="/register">Explore classroom <ArrowRight /></Link>
      </div>
    </nav>
    <main>
      <section className="intro">
        <div>
          <small>● &nbsp; LEARNING WITHOUT DISTANCE</small>
          <h1>Big possibilities.<br/>Every <span>classroom.</span></h1>
          <p>Bring great teaching, accessible learning materials and a connected college experience to every student — wherever they learn.</p>
          <div className="flex flex-wrap gap-3">
            <Link className="action lime" to="/preview/student">Enter student workspace <ArrowRight /></Link>
            <Link className="action" to="/preview/teacher">I’m a teacher</Link>
          </div>
          <div className="mt-6 flex gap-2 text-xs items-center"><Check size={16}/>Explore the interactive prototype with sample data.</div>
        </div>
        <figure>
          <div><Video/><span><b>Learning, together.</b><br/>Live classes and flexible study.</span></div>
          <strong>A classroom is more than<br/>four walls.</strong>
        </figure>
      </section>
      <div className="benefits">{features.map(([icon,label]) => <div key={label}>{icon}{label}</div>)}</div>
      <section id="learning">
        <div className="flex flex-wrap gap-4 justify-between items-end mb-7">
          <h2>A better rhythm<br/>for the learning day.</h2>
          <p>From the next lecture to the last assignment, everything students and teachers need is organized in one place.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            ['Pick up where you left off.', 'Find your next lesson, course materials and due dates in one place.', 'student', 'Explore student workspace'],
            ['Teach with clarity.', 'Plan classes, share resources and review submissions in one focused workspace.', 'teacher', 'Explore teacher workspace'],
            ['Stay on track.', 'See upcoming classes and deadlines, attendance and study progress.', 'student/attendance', 'View learning progress'],
          ].map(([title,copy,path,label],i) => <Link key={title} to={'/preview/'+path}>
            {features[i+1][0]}<h3>{title}</h3><p>{copy}</p><b>{label} <ArrowRight/></b>
          </Link>)}
        </div>
      </section>
      <section className="join"><div><h2>Make your next class count.</h2>One place to teach, learn and grow.</div>
        <Link className="action lime" to="/register">Get started <ArrowRight/></Link>
      </section>
    </main>
    <footer><b className="brand"><GraduationCap/>Remote Classroom</b>Connected education for rural colleges.</footer>
  </div>;
}
