const filmTitles = {
  "veer-samman": "Veer Samman",
  "tatya": "Modh (Tatya)",
};

export async function generateMetadata({ params }) {
  const { id } = await params;
  const filmName = filmTitles[id] || "Animated Film";
  return {
    title: filmName,
    description: `Watch and explore ${filmName}, an original animated project by Coldrts Animation Studio.`,
  };
}

export default function FilmLayout({ children }) {
  return <>{children}</>;
}
