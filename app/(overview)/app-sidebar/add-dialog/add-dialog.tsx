'use client';

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AddFormState, createPost } from "@/app/lib/actions";
import { useTimelines } from "../timelines-context";
import { DatePicker } from "./date-picker";
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { PlusSquareIcon } from "lucide-react";

export default function AddDialog() {
    const [open, setOpen] = useState(false);

    return (
        <Dialog onOpenChange={setOpen} open={open}>
            <DialogTrigger render={
                <SidebarMenuButton>
                    <PlusSquareIcon />Add
                </SidebarMenuButton>
            }>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Note</DialogTitle>
                </DialogHeader>
                <AddForm closeDialog={() => setOpen(false)} />
            </DialogContent>
        </Dialog>
    );
}

function AddForm({ closeDialog }: { closeDialog: () => void }) {
    const timelines = useTimelines();
    const selectItems = timelines.map(timeline => ({
        label: timeline.title,
        value: timeline.id,
    }));

    const initialState: AddFormState = {
        data: {
            timeline_id: '',
            date: '',
            title: '',
            body: '',
            link: '',
        },
        errors: {}
    };
    const [state, formAction, isPending] = useActionState(
        async (prevState: AddFormState, formData: FormData) => {
            const result = await createPost(prevState, formData);
            if (!result.errors) {
                closeDialog();
            }
            return result;
        }, initialState
    );

    return (
        <form action={formAction} noValidate>
            <FieldSet>
                <FieldGroup>
                    <Field>
                        <div className='flex items-center gap-2'>
                            <FieldLabel htmlFor="timeline">Timeline</FieldLabel>
                            <FieldError
                                errors={
                                    state.errors?.timeline_id?.map(message => ({ message }))
                                } />
                        </div>
                        <Select name="timeline_id" items={selectItems}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {selectItems.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Field>
                    <DatePicker />
                    <Field>
                        <div className='flex items-center gap-2'>
                            <FieldLabel htmlFor="title">Title</FieldLabel>
                            <FieldError
                                errors={
                                    state.errors?.title?.map(message => ({ message }))
                                } />
                        </div>
                        <Input
                            id="title"
                            name="title"
                            autoComplete="off"
                            key={state.data.title}
                            defaultValue={state.data.title}
                        />
                    </Field>
                    <Field>
                        <div className='flex items-center gap-2'>
                            <FieldLabel htmlFor="body">Body</FieldLabel>
                            <FieldError errors={
                                state.errors?.body?.map(message => ({ message }))
                            } />
                        </div>
                        <Input
                            id="body"
                            name="body"
                            autoComplete="off"
                            key={state.data.body}
                            defaultValue={state.data.body}
                        />
                    </Field>
                    <Field>
                        <div className='flex items-center gap-2'>
                            <FieldLabel htmlFor="link">Link</FieldLabel>
                            <FieldError errors={
                                state.errors?.link?.map(message => ({ message }))
                            } />
                        </div>
                        <Input
                            id="link"
                            name="link"
                            autoComplete="off"
                            key={state.data.link}
                            defaultValue={state.data.link}
                        />
                    </Field>
                    <Field orientation="horizontal" className="justify-end">
                        <Button type="submit" disabled={isPending}>{isPending ? 'Adding...' : 'Add'}</Button>
                        <DialogClose render={
                            <Button type="button" variant="outline">Cancel</Button>
                        } />
                    </Field>
                </FieldGroup>
            </FieldSet>
        </form>
    );
}