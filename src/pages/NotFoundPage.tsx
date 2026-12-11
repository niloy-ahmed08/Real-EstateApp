import { Button, Container } from '../components/common';

export function NotFoundPage() {
  return (
    <Container className="py-24">
      <div className="mx-auto max-w-lg rounded-xl border border-[#E2E8E5] bg-white p-10 text-center">
        <p className="text-xs font-medium text-[#174C3C]">404</p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-[#17211D]">
          Page Not Found
        </h1>
        <p className="mt-2 text-sm text-[#52605A]">
          The page you are looking for does not exist or has been relocated.
        </p>
        <div className="mt-6">
          <Button to="/" variant="primary">
            Back to Home
          </Button>
        </div>
      </div>
    </Container>
  );
}
