"use client"

import * as React from "react"
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Field, FieldLabel } from "@/components/ui/field"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

export function DatePicker() {
    const [date, setDate] = React.useState<Date | undefined>(new Date);
    const [open, setOpen] = React.useState(false);

    return (
        <Field>
            <FieldLabel htmlFor="date-picker-simple">Date</FieldLabel>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger render={<Button variant="outline" id="date-picker-simple" className="justify-start font-normal">{date ? format(date, "PPP") : <span>Pick a date</span>}</Button>} />
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(selection) => {
                            setDate(selection);
                            setOpen(false);
                        }}
                        defaultMonth={date}
                    />
                </PopoverContent>
            </Popover>

            <input name='date' type='hidden'
                value={date ? format(date, "yyyy-MM-dd") : ''}
            />
        </Field>
    )
}
