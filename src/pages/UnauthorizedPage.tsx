import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export const UnauthorizedPage = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen text-center">
            <h1 className="text-4xl font-bold">403</h1>
            <h2 className="text-2xl font-semibold mt-2">Access Denied</h2>
            <p className="mt-4 text-muted-foreground">
                You do not have the necessary permissions to view this page.
            </p>
            <Button asChild className="mt-6">
                <Link to="/">Go to Homepage</Link>
            </Button>
        </div>
    );
};
