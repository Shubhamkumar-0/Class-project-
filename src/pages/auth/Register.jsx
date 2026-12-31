import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from './AuthLayout';
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ArrowRight, Mail, Lock, User, Loader2, BookOpen, Users } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('student');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);

    try {
      const user = await register(name, email, password, role);
      navigate(user.role === 'teacher' ? '/teacher/dashboard' : '/student/dashboard');
    } catch (err) {
      const { status, data } = err.response ?? {};
      if (status === 400 || status === 409) {
        setError(data?.message || 'Check your registration details and try again.');
      } else if (!status || (status === 500 && !data)) {
        setError('Cannot reach the registration server. Check your connection and try again.');
      } else {
        setError('Registration is temporarily unavailable. Please try again later.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout variant="register">
      <CardHeader className="space-y-2 p-0 pb-6">
        <CardTitle className="text-2xl sm:text-3xl font-bold font-display">Create an account</CardTitle>
        <CardDescription>Join our remote learning community</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-4 p-0 sm:grid-cols-2">
          {error && (
            <div className="col-span-full p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
                required
                minLength={6}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="col-span-full space-y-2">
            <Label>I am a</Label>
            <RadioGroup
              value={role}
              onValueChange={(value) => setRole(value)}
              className="grid grid-cols-2 gap-2 sm:gap-4"
            >
              <label
                htmlFor="student"
                className={`flex items-center justify-center gap-1.5 sm:gap-3 p-2 rounded-lg border text-sm cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 ${role === 'student'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                  }`}
              >
                <RadioGroupItem value="student" id="student" className="sr-only" />
                <div className={`flex size-7 sm:size-8 items-center justify-center rounded-lg ${role === 'student' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}>
                  <BookOpen className="size-4" />
                </div>
                <span className="font-medium">Student</span>
              </label>
              <label
                htmlFor="teacher"
                className={`flex items-center justify-center gap-1.5 sm:gap-3 p-2 rounded-lg border text-sm cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 ${role === 'teacher'
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                  }`}
              >
                <RadioGroupItem value="teacher" id="teacher" className="sr-only" />
                <div className={`flex size-7 sm:size-8 items-center justify-center rounded-lg ${role === 'teacher' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}>
                  <Users className="size-4" />
                </div>
                <span className="font-medium">Teacher</span>
              </label>
            </RadioGroup>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-5 p-0 pt-6">
          <Button type="submit" className="h-12 w-full text-[15px] font-semibold" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating account...
              </>
            ) : (
              <>Create account <ArrowRight aria-hidden="true" /></>
            )}
          </Button>
          <p className="text-sm text-center text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </form>
    </AuthLayout>
  );
}
