import fs from 'fs';
import path from 'path';
import Link from 'next/link';
// import Nav from "../components/Nav";
import styles from './post.module.css';


export const metadata = {
  title: "Latest Posts - ANMods",
  description: "Find in-depth reviews of various Android apps and games, helpful guides for optimizing your Android device, troubleshoot issues, and discover new app functionalities."
}

function parseFrontmatter(fileContent) {
  let frontmatterRegex = /---\s*([\s\S]*?)\s*---/;
  let match = frontmatterRegex.exec(fileContent);
  let frontMatterBlock = match[1];
  let content = fileContent.replace(frontmatterRegex, '').trim();
  let frontMatterLines = frontMatterBlock.trim().split('\n');
  let metadata = {};

  frontMatterLines.forEach((line) => {
    let [key, ...valueArr] = line.split(': ');
    let value = valueArr.join(': ').trim();
    value = value.replace(/^['"](.*)['"]$/, '$1'); // Remove quotes
    metadata[key.trim()] = value;
  });

  return { metadata: metadata, content: content };
}

function getMDXFiles(dir) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx');
}

function readMDXFile(filePath) {
  let rawContent = fs.readFileSync(filePath, 'utf-8');
  return parseFrontmatter(rawContent);
}

function getMDXData(dir) {
  let mdxFiles = getMDXFiles(dir);
  return mdxFiles.map((file) => {
    let { metadata, content } = readMDXFile(path.join(dir, file));
    let slug = path.basename(file, path.extname(file));
    return {
      metadata,
      slug,
      content,
    };
  });
}

export function getBlogPosts() {
  return getMDXData(path.join(process.cwd(), "mdx"));
}

export default function BlogPage() {
  let allBlogs = getBlogPosts();

  return (
    <main className="main">
            {/*<Nav />*/}
            <div>
                <div className="SectionContent">
                    <div style={{maxWidth: "42rem", margin: "auto"}}>
                        <div className="sub-page post-theme-dark">
                          <section>
                            <h1>
                              Posts - Latest
                            </h1>
                            {allBlogs
                              .sort((a, b) => {
                                if (
                                  new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)
                                ) {
                                  return -1;
                                }
                                return 1;
                              })
                              .map((post) => (
                                <Link
                                  key={post.slug}
                                  href={`/posts/${post.slug}`}
                                >
                                  <div  className={styles.container}>
                                    <picture className={styles.picture}>
                                    <img src={`${post.metadata.image}`} alt={`${post.metadata.title}`} className={styles.img} />
                                    </picture>
                                    <p>
                                      {post.metadata.title}
                                    </p>
                                  </div>
                                </Link>
                              ))}
                          </section>
                        </div>
                    </div>
                </div>
            </div>
        </main>
  );
}