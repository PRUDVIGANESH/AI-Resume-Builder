'use client'

import { useState, useEffect } from 'react'

const STORAGE_KEY = 'rb_progress_v1'

export interface RBState {
    currentStep: number // 1-8
    maxStepUnlocked: number // 1-8 (or 9 for completion)
    artifacts: Record<number, string> // step number -> artifact content
    completed: boolean
}

const INITIAL_STATE: RBState = {
    currentStep: 1,
    maxStepUnlocked: 1,
    artifacts: {},
    completed: false
}

export function useRbProgress() {
    const [state, setState] = useState<RBState>(INITIAL_STATE)
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
            try {
                setState(JSON.parse(stored))
            } catch (e) {
                console.error('Failed to parse rb_progress', e)
            }
        }
        setIsLoaded(true)
    }, [])

    const saveState = (newState: RBState) => {
        setState(newState)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newState))
    }

    const markStepComplete = (step: number, artifact: string) => {
        const newState = { ...state }
        newState.artifacts[step] = artifact
        if (step >= newState.maxStepUnlocked && step < 8) {
            newState.maxStepUnlocked = step + 1
        }
        if (step === 8) {
            newState.completed = true
        }
        saveState(newState)
    }

    const canAccessStep = (step: number) => {
        return step <= state.maxStepUnlocked
    }

    return {
        state,
        isLoaded,
        markStepComplete,
        canAccessStep
    }
}
