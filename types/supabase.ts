export type Author = {
    id: string;
    name: string;
    role: string;
    bio: string;
    avatar: string;
};

export type Category = {
    id: string;
    name: string;
    slug: string;
    color: string;
};

export type Post = {
    id: string;
    created_at: string;
    slug: string;
    title: string;
    description: string;
    image: string;
    date: string;
    read_time: string;
    content: string;
    author: Author;
    category: Category;
};
