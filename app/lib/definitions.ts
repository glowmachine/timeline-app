export type User = {
    id: string,
    date_created: string,
    email: string,
    password: string,
    username: string,
}

export type Timeline = {
    id: string,
    user_id: string,
    date_created: string,
    title: string,
    description: string,
}

export type Post = {
    id: string,
    timeline_id: string,
    date_created: string,
    date: Date,
    title: string,
    body: string,
    link?: string
    sort_order?: number,
}