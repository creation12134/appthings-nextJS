import Link from "next/link";

const Breadcrumbs = ({ paths }) => {
    return (
      <nav aria-label="Breadcrumb">
        <ol className="breadcrumb">
          {paths.map((path, index) => (
            <li key={index} className="breadcrumb-item">
              {index === paths.length - 1 ? (
                <span>{path.title}</span>
              ) : (
                <Link href={path.url}>{path.title}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    );
  };
  
  export default Breadcrumbs;