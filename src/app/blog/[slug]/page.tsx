import fs from "fs";
import path from "path";
import matter from "gray-matter";

interface Props {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  const dir = path.join(process.cwd(), "data", "blog");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
  return files.map((file) => ({ slug: file.replace(/\.md$/, "") }));
}

export async function generateMetadata({ params }: Props) {
  const filePath = path.join(process.cwd(), "data", "blog", `${params.slug}.md`);
  const fileContent = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf-8") : "";
  const { data } = matter(fileContent);
  return {
    title: data.title || "",
    description: data.description || "",
  };
}

export default function BlogPostPage({ params }: Props) {
  // simple static rendering - in real use, use generateStaticParams or fetch
  const filePath = path.join(process.cwd(), "data", "blog", `${params.slug}.md`);
  const fileContent = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf-8") : "";
  const { data, content } = matter(fileContent);

  return (
    <article className="prose lg:prose-xl mx-auto py-16">
      <h1>{data.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </article>
  );
}
