import FetchData from "@/components/FetchData";
import Link from "next/link";
async function CategoryList() {
  const FetchURL = "/category/list";
  const { categories } = await FetchData(FetchURL, "get");

  return (
    <div>
      <ul className="space-y-4">
        <Link href={`/blogs/`}>همه</Link>
        {categories.map((category) => {
          return (
            <li key={category._id}>
              <Link href={`/blogs/category/${category.slug}`}>
                {category.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default CategoryList;
