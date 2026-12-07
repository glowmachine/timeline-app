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
    sort_order: number,
}

export type Post = {
    id: string,
    timeline_id: string,
    date_created: string,
    date: string,
    title: string,
    body: string,
    link?: string
    sort_order?: number,
}