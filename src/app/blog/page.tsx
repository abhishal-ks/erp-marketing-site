// @ts-ignore
import Link from "next/link";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export const metadata = {
  title: "Blog - YourERP",
  description: "Latest news and articles about YourERP",
};

export default function BlogListPage() {
  const dir = path.join(process.cwd(), "data", "blog");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const content = fs.readFileSync(path.join(dir, file), "utf-8");
    const { data } = matter(content);
    return { 
      slug, 
      title: data.title,
      date: data.date || new Date().toLocaleDateString(),
      excerpt: data.excerpt || "Read more about this topic.",
      category: data.category || "Updates"
    };
  });

  return (
    <section className="py-24 sm:py-32 bg-gradient-to-b from-white via-primary-50/30 to-white dark:from-gray-900 dark:via-gray-900/50 dark:to-gray-900">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-semibold rounded-full mb-4 backdrop-blur-sm">
            Latest Updates
          </span>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Blog & Resources
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-light">
            Stay updated with the latest news, tips, and insights from the YourERP team
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 dark:text-gray-400 text-lg">No posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: any) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group h-full"
              >
                <div className="h-full bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300 hover:shadow-xl overflow-hidden relative">
                  {/* Gradient background on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs font-semibold rounded-full">
                        {post.category}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">{post.date}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary-600 group-hover:to-accent-600 group-hover:bg-clip-text transition-all flex-grow">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-400 font-light mb-6 flex-grow">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center text-primary-600 dark:text-primary-400 font-semibold opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-6 transition-all duration-300">
                      Read more →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
