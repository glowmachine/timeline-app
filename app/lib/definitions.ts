export type User = {
    id: string,
    date_created: string,
    email: string,
    username: string,
    password_hash: string,
    display_name: string,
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
    title: string,
    body: string,
    timestamptz: string,
    link?: string
    sort_order: number,
}