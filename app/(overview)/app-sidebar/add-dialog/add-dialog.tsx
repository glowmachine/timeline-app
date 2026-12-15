'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createPost } from "@/app/lib/actions";
import { useTimelines } from "../timelines-context";
import { DatePicker } from "./date-picker";
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { PlusSquareIcon } from "lucide-react";

export default function AddFormDialog() {
    const [open, setOpen] = useState(false);

    const timelines = useTimelines();
    const selectItems = timelines.map(timeline => ({
        label: timeline.title,
        value: timeline.id,
    }));

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger render={
                <SidebarMenuButton>
                    <PlusSquareIcon />
                    <span>Add</span>
                </SidebarMenuButton>
            }>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Note</DialogTitle>
                </DialogHeader>
                <form action={createPost}>
                    <FieldSet>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="timeline">Timeline</FieldLabel>
                                {/* <FieldDescription>Select a timeline.</FieldDescription> */}
                                <Select name="timeline" items={selectItems}>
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
                            {/* <DatePicker setDateField={setDateField} /> */}
                            <DatePicker />
                            <Field>
                                <FieldLabel htmlFor="title">Title</FieldLabel>
                                {/* <FieldDescription>Give the event a name.</FieldDescription> */}
                                <Input id="title" name="title" autoComplete="off" />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="body">Body</FieldLabel>
                                {/* <FieldDescription>Give the event a description.</FieldDescription> */}
                                <Input id="body" name="body" autoComplete="off" />
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="link">Link</FieldLabel>
                                {/* <FieldDescription>Give the event a source.</FieldDescription> */}
                                <Input id="link" name="link" autoComplete="off" />
                            </Field>
                            <Field orientation="horizontal">
                                <DialogClose render={
                                    <Button type="submit">Add</Button>
                                } />
                                <DialogClose render={
                                    <Button type="button" variant="outline">Cancel</Button>
                                } />
                            </Field>
                        </FieldGroup>
                    </FieldSet>
                </form>
            </DialogContent>
        </Dialog>
    );
}