import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function AuthLayout({ children, variant }) {
  const [workspace,setWorkspace] = useState('student');
  return <main className="auth-page">
    <section className="auth-brand">
      <Link className="brand" to="/"><GraduationCap/>Remote Classroom</Link>
      <h1>Learning brings us<br/>closer.</h1>
      <small>Remote Classroom · Interactive design preview</small>
    </section>
    <section className="auth-form">
      <Link to="/">← Back to home</Link>
      {children}
      {variant === 'login' && <label className="block mt-5">Preview workspace
        <select className="block w-full bg-white border rounded-md p-3 mt-2" value={workspace} onChange={e=>setWorkspace(e.target.value)}>
          <option value="student">Student</option><option value="teacher">Teacher</option>
        </select>
      </label>}
      <p className="mt-4">No credentials? <Link to={'/preview/'+workspace}>Skip to the demo</Link></p>
    </section>
  </main>;
}
