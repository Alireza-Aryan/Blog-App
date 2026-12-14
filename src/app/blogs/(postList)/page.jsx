import React, { Suspense } from "react";
import PostList from "../_components/PostList";
import Spiner from "@/ui/Spiner";

function BlogePage() {
  return (
    <div>
      <Suspense fallback={<Spiner />}>
        <PostList />
      </Suspense>
    </div>
  );
}

export default BlogePage;
