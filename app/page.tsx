async function getPosts() {
  const res = await fetch(
    "https://juancogroup.co.ke/tech/wp-json/wp/v2/posts",
    {
      cache: "no-store",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        Tech Blog (Headless)
      </h1>

      {posts.map((post: any) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <h2
            dangerouslySetInnerHTML={{
              __html: post.title.rendered,
            }}
          />

          <div
            dangerouslySetInnerHTML={{
              __html: post.excerpt.rendered,
            }}
          />
        </div>
      ))}
    </main>
  );
}
