import { link } from "fs";
import PostCard from "../components/PostCard";
import { PostResponse } from "../lib/posts";
import Link from "next/link";

async function fetchPost(){
    const BASE_API= process.env.NEXT_PUBLIC_API_URL;
    //fetch data is a build in function that returns function as a promise(pending fullfilled or rejected)
    const data = await fetch(`${BASE_API}posts`)
    //convert data from 'a promise' to 'json' so we can use it for rendering
    const posts:PostResponse[] = await data.json();

    return posts;
}

export default async function DashbordPage() {

    const posts = await fetchPost();

    return(
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1">
            {
                posts.map((post) => (
                    <>
                        <Link href={`/dashbord/blog/${post.id}`}>
                            <PostCard 
                                key={post.id}
                                userId={post.userId}
                                id={post.id}
                                title={post.title}
                                body={post.body}
                            />
                        </Link>
                    </>
                ))
            }
            
        </div>
        
    )
}