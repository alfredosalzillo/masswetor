import Link from "next/link";

interface PageHeaderProps {
  title: string;
  description: string;
  backHref?: string;
}

export default function PageHeader({ title, description, backHref = "/" }: PageHeaderProps) {
  return (
    <header className="page-intro">
      <Link className="back-link" href={backHref}>
        Back to home
      </Link>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
