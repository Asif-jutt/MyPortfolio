import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-4 bg-bg-primary text-text-primary">
      <h1 className="text-8xl font-extrabold text-accent-cyan mb-4 font-mono">404</h1>
      <h2 className="text-2xl sm:text-3xl font-bold mb-3">Page Not Found</h2>
      <p className="text-text-secondary max-w-md mb-8">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/">
        <Button variant="primary" size="lg" icon={<Home className="w-5 h-5" />}>
          Back to Portfolio
        </Button>
      </Link>
    </div>
  );
};
