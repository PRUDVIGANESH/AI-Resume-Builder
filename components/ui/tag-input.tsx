import React, { useState, KeyboardEvent } from 'react'
import { X } from 'lucide-react'

interface TagInputProps {
    placeholder?: string
    tags: string[]
    onTagsChange: (tags: string[]) => void
    maxTags?: number
    className?: string
}

export function TagInput({ placeholder, tags, onTagsChange, maxTags, className }: TagInputProps) {
    const [input, setInput] = useState('')

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            addTag()
        } else if (e.key === 'Backspace' && !input && tags.length > 0) {
            removeTag(tags.length - 1)
        }
    }

    const addTag = () => {
        const trimmed = input.trim()
        if (trimmed && !tags.includes(trimmed)) {
            if (maxTags && tags.length >= maxTags) return
            onTagsChange([...tags, trimmed])
            setInput('')
        }
    }

    const removeTag = (index: number) => {
        onTagsChange(tags.filter((_, i) => i !== index))
    }

    return (
        <div className={`flex flex-wrap gap-2 p-2 bg-secondary border border-border rounded-md focus-within:ring-2 focus-within:ring-primary/20 ${className}`}>
            {tags.map((tag, index) => (
                <span key={index} className="bg-background border border-border px-2 py-1 rounded text-sm flex items-center gap-1 animate-in fade-in zoom-in-95 duration-200">
                    {tag}
                    <button onClick={() => removeTag(index)} className="text-muted-foreground hover:text-destructive">
                        <X className="w-3 h-3" />
                    </button>
                </span>
            ))}
            <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={addTag}
                placeholder={tags.length === 0 ? placeholder : ''}
                className="flex-1 bg-transparent border-none outline-none min-w-[120px] text-sm py-1"
            />
        </div>
    )
}
